import assert from 'node:assert/strict'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { build } from 'esbuild'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

async function loadBundle(entry) {
  const bundled = await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
    logLevel: 'silent',
  })
  return import(`data:text/javascript,${encodeURIComponent(bundled.outputFiles[0].text)}`)
}

const worker = await loadBundle('worker/index.ts')
const unsubscribe = await loadBundle('worker/unsubscribe.ts')

const QUIZ = 'https://adazo.com/api/quiz'

function quizRequest(body, { origin, ip, headers } = {}) {
  const encoded = typeof body === 'string' ? body : JSON.stringify(body)
  return new Request(QUIZ, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(origin ? { Origin: origin } : {}),
      ...(ip ? { 'cf-connecting-ip': ip } : {}),
      ...headers,
    },
    body: encoded,
  })
}

async function postQuiz(body, opts) {
  return worker.default.fetch(quizRequest(body, opts), {})
}

test('quiz rejects a foreign Origin and does not use wildcard CORS', async () => {
  const denied = await postQuiz(
    { email: 'ada@example.com', marketingOptIn: true },
    { origin: 'https://evil.example', ip: '203.0.113.10' },
  )
  assert.equal(denied.status, 403)
  const deniedBody = await denied.json()
  assert.deepEqual(deniedBody, { ok: false, error: 'Forbidden' })
  assert.equal(denied.headers.get('Access-Control-Allow-Origin'), null)
  assert.equal(denied.headers.get('X-Content-Type-Options'), 'nosniff')

  const preflight = await worker.default.fetch(
    new Request(QUIZ, {
      method: 'OPTIONS',
      headers: {
        Origin: 'https://adazo.com',
        'Access-Control-Request-Method': 'POST',
      },
    }),
    {},
  )
  assert.equal(preflight.status, 204)
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), 'https://adazo.com')
  assert.notEqual(preflight.headers.get('Access-Control-Allow-Origin'), '*')

  const local = await postQuiz(
    { email: 'ada@example.com' },
    { origin: 'http://localhost:5173', ip: '203.0.113.15' },
  )
  assert.notEqual(local.status, 403)
  const csp = local.headers.get('Content-Security-Policy') || ''
  assert.match(csp, /fonts\.googleapis\.com/)
  assert.doesNotMatch(csp, /script-src 'self' 'unsafe-inline' https:/)
})

test('quiz rejects an oversized JSON body', async () => {
  const oversized = await postQuiz('{"email":"ada@example.com","pad":"' + 'a'.repeat(33_000) + '"}', {
    origin: 'https://adazo.com',
    ip: '203.0.113.11',
  })
  assert.equal(oversized.status, 413)
  assert.deepEqual(await oversized.json(), { ok: false, error: 'Request too large.' })
})

test('quiz honeypot field website returns a quiet non-stored success', async () => {
  const res = await postQuiz(
    { email: 'ada@example.com', website: 'https://spam.example', marketingOptIn: true },
    { origin: 'https://adazo.com', ip: '203.0.113.12' },
  )
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { ok: true, stored: false })
})

test('quiz rate limit is 8 requests per minute per IP', async () => {
  const ip = '203.0.113.13'
  const statuses = []
  for (let i = 0; i < 8; i += 1) {
    const res = await postQuiz(
      { email: 'ada@example.com', website: 'bot' },
      { origin: 'https://adazo.com', ip },
    )
    statuses.push(res.status)
    await res.arrayBuffer()
  }
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 200, 200, 200])

  const blocked = await postQuiz(
    { email: 'ada@example.com', website: 'bot' },
    { origin: 'https://adazo.com', ip },
  )
  assert.equal(blocked.status, 429)
  assert.deepEqual(await blocked.json(), {
    ok: false,
    error: 'Too many submissions. Please try again later.',
  })

  const otherIp = await postQuiz(
    { email: 'ada@example.com', website: 'bot' },
    { origin: 'https://adazo.com', ip: '203.0.113.14' },
  )
  assert.equal(otherIp.status, 200)
})

test('quiz fails closed when GHL credentials are missing', async () => {
  const res = await postQuiz(
    { email: 'ada@example.com', marketingOptIn: true },
    { origin: 'https://adazo.com', ip: '203.0.113.16' },
  )
  assert.equal(res.status, 503)
  const body = await res.json()
  assert.equal(body.ok, false)
  assert.equal(body.stored, undefined)
  assert.equal(JSON.stringify(body).includes('GHL'), false)
  assert.doesNotMatch(body.error, /secret|configured|location/i)
})

test('welcome footer carries the signed unsubscribe link', () => {
  const url = 'https://adazo.com/api/unsubscribe?token=abc.def'
  const parts = unsubscribe.addUnsubscribeFooter(
    {
      html: '<p>If this was not you, use the unsubscribe link in this email.</p>',
      text: 'You received this because you opted in.\n',
    },
    url,
  )
  assert.match(parts.html, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.match(parts.text, /Unsubscribe: https:\/\/adazo\.com\/api\/unsubscribe\?token=abc\.def/)
})
