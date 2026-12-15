import { listingOnHold } from '../src/lib/associateTag'
/**
 * Adazo Worker: static SPA + quiz API + SEO edge layer + R2 media.
 *
 * - Canonical redirects: http:// and www.adazo.com → https://adazo.com (301)
 * - Raw-HTML SEO: per-route title/description/canonical/og + JSON-LD injected
 *   into the SPA shell. Crawler-visible <article id="aeo-main"> (H1 + judgment
 *   + FAQ) is inserted before #root on product and buyer-guide routes.
 *   Route table: worker/generated/routeMeta.json, emitted by
 *   scripts/generate-sitemap.mjs from src/lib/seoData.ts (same source the
 *   React app hydrates from). og:image stays sitewide.
 *   Offer data lives in KV and is fetched separately by the product page.
 * - Real 404 status for unknown routes (SPA shell + noindex)
 * - Cache-Control: immutable for Vite-hashed /assets/*, 7d for unhashed media
 * - HSTS and baseline security headers on every response
 * - Quiz intake: origin allowlist (not *), 32KB JSON cap, `website` honeypot,
 *   8/minute in-memory rate limit per IP (optional RATE_LIMITER binding)
 * - CRM: GoHighLevel contact upsert (secrets GHL_PIT, GHL_LOCATION_ID).
 *   GHL_LOCATION_ID stays a secret, not a committed var. Missing credentials
 *   fail closed — no false success and no internal error text to the client.
 * - Email: Cloudflare Email Sending binding (`EMAIL`) from hello@adazo.com.
 *   Welcome mail appends a signed /api/unsubscribe link (HMAC key is GHL_PIT).
 *   Domain onboarded: `npx wrangler email sending enable adazo.com`
 * - R2 (`MEDIA` → adazo-media): public GET /media/*, HMAC PUT for Imagine ZDR
 *   (POST /api/media/upload-url → upload_url for image_to_video)
 */

import { buildWelcomeEmail } from './welcomeEmail'
import { measure, type Events } from './measurement'
import { configured, refresh, lookup, type OfferEnv } from './offers'
import routeMetaJson from './generated/routeMeta.json'
import { renderShell, type RouteMeta } from './renderShell'
import {
  corsHeaders,
  jsonResponse,
  originAllowed,
  rateLimited,
  readJsonBody,
  secureResponse,
} from './requestSecurity'
import type { RateLimiterBinding } from './requestSecurity'
import {
  handleMediaPut,
  handleUploadUrl,
  serveMedia,
} from './media'
import {
  addUnsubscribeFooter,
  createUnsubscribeLink,
  handleUnsubscribe,
} from './unsubscribe'

export type { RouteMeta }
export { renderShell }

/** Secrets not always present in generated Env until re-run wrangler types after secret put */
type WorkerEnv = Env & OfferEnv & {
  REFERRALS?: { writeDataPoint(data: { indexes: string[]; blobs: string[] }): void }
  EVENTS?: Events
  GHL_PIT?: string
  GHL_LOCATION_ID?: string
  MEDIA_UPLOAD_SECRET?: string
  /** Optional. In-memory limit is used when this binding is absent. */
  RATE_LIMITER?: RateLimiterBinding
}

type RouteMetaFile = {
  generatedAt: string
  ogImage: string
  globalJsonLd: Record<string, unknown>[]
  routes: Record<string, RouteMeta>
}

const routeMeta = routeMetaJson as unknown as RouteMetaFile

const SITE = 'https://adazo.com'
const CANONICAL_HOST = 'adazo.com'

type QuizPayload = {
  email?: string
  firstName?: string
  lastName?: string
  personaId?: string
  personaLabel?: string
  interests?: string[]
  answers?: Record<string, string>
  marketingOptIn?: boolean
  /** Honeypot. Humans never send it; non-empty values are dropped quietly. */
  website?: string
}

function json(data: unknown, status = 200, request?: Request) {
  return jsonResponse(SITE, request ?? new Request(SITE), data, status)
}

function isEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
}

function sanitizeTag(s: string) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9:_-]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48)
}

async function ghlUpsertContact(
  env: WorkerEnv,
  body: QuizPayload,
): Promise<{ contactId: string; isNew: boolean }> {
  const email = String(body.email || '')
    .trim()
    .toLowerCase()
  if (!isEmail(email)) throw new Error('Valid email required')

  if (!env.GHL_PIT || !env.GHL_LOCATION_ID) {
    throw new Error('Quiz backend is not configured (missing GHL secrets).')
  }

  const interests = Array.isArray(body.interests)
    ? body.interests.map(sanitizeTag).filter(Boolean).slice(0, 12)
    : []
  const personaId = body.personaId ? sanitizeTag(body.personaId) : ''
  const tags = [
    'quiz:beauty-vibe',
    'source:adazo-quiz',
    ...(personaId ? [`persona:${personaId}`] : []),
    ...interests.map((i) =>
      i.startsWith('interest:') ? i : `interest:${i}`,
    ),
  ]

  const firstName = String(body.firstName || '').trim().slice(0, 80) || undefined
  const lastName = String(body.lastName || '').trim().slice(0, 80) || undefined

  const payload: Record<string, unknown> = {
    locationId: env.GHL_LOCATION_ID,
    email,
    source: 'adazo-quiz',
    tags,
    country: 'US',
  }
  if (firstName) payload.firstName = firstName
  if (lastName) payload.lastName = lastName
  if (body.marketingOptIn === false) {
    payload.dnd = true
    payload.dndSettings = {
      Email: { status: 'active', message: 'Opted out at quiz submit', code: '' },
    }
  }

  const res = await fetch('https://services.leadconnectorhq.com/contacts/upsert', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.GHL_PIT}`,
      Version: '2021-07-28',
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data = (await res.json()) as {
    new?: boolean
    contact?: { id?: string }
    message?: string
    error?: string
  }

  if (!res.ok || !data.contact?.id) {
    throw new Error(data.message || data.error || `GHL upsert failed (${res.status})`)
  }

  return { contactId: data.contact.id, isNew: Boolean(data.new) }
}

/**
 * Welcome email via Cloudflare Email Sending.
 * Transactional only (user completed vibe check + opted in).
 */
async function sendWelcomeEmailCf(
  env: WorkerEnv,
  toEmail: string,
  body: QuizPayload,
  unsubscribeUrl: string | null,
) {
  const built = buildWelcomeEmail({
    firstName: body.firstName,
    personaId: body.personaId,
    personaLabel: body.personaLabel,
    interests: body.interests,
  })
  const parts = unsubscribeUrl ? addUnsubscribeFooter(built, unsubscribeUrl) : built

  if (!env.EMAIL) {
    throw new Error('Cloudflare Email Sending is not bound (EMAIL).')
  }

  const fromEmail = env.EMAIL_FROM || 'hello@adazo.com'
  const fromName = env.EMAIL_FROM_NAME || 'Adazo'
  const replyTo = env.EMAIL_REPLY_TO || fromEmail

  const result = await env.EMAIL.send({
    to: toEmail,
    from: { email: fromEmail, name: fromName },
    replyTo: { email: replyTo, name: fromName },
    subject: parts.subject,
    html: parts.html,
    text: parts.text,
    headers: {
      // Signed one-click link when minting succeeded; otherwise the existing quiz landing.
      'List-Unsubscribe': unsubscribeUrl
        ? `<${unsubscribeUrl}>`
        : '<https://adazo.com/quiz>',
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    },
  })

  return {
    ok: true,
    provider: 'cloudflare' as const,
    personaId: parts.profile.id,
    result,
  }
}

/**
 * Fallback: GHL Conversations email if Cloudflare send fails.
 * Soft-fails if location email is not configured.
 */
async function sendWelcomeEmailGhl(
  env: WorkerEnv,
  contactId: string,
  body: QuizPayload,
  unsubscribeUrl: string | null,
) {
  if (!env.GHL_PIT) {
    return { ok: false, provider: 'ghl' as const, status: 0, personaId: body.personaId }
  }

  const built = buildWelcomeEmail({
    firstName: body.firstName,
    personaId: body.personaId,
    personaLabel: body.personaLabel,
    interests: body.interests,
  })
  const parts = unsubscribeUrl ? addUnsubscribeFooter(built, unsubscribeUrl) : built

  const res = await fetch(
    'https://services.leadconnectorhq.com/conversations/messages',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GHL_PIT}`,
        Version: '2021-07-28',
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        type: 'Email',
        contactId,
        subject: parts.subject,
        html: parts.html,
        message: parts.text,
        emailFrom: undefined,
      }),
    },
  )

  return {
    ok: res.ok,
    provider: 'ghl' as const,
    status: res.status,
    personaId: parts.profile.id,
  }
}

async function handleQuiz(request: Request, env: WorkerEnv) {
  if (await rateLimited(SITE, request, env.RATE_LIMITER)) {
    return json(
      { ok: false, error: 'Too many submissions. Please try again later.' },
      429,
      request,
    )
  }

  const parsed = await readJsonBody<unknown>(request)
  if (!parsed.ok) {
    return json(
      {
        ok: false,
        error: parsed.reason === 'too-large' ? 'Request too large.' : 'Invalid JSON body',
      },
      parsed.reason === 'too-large' ? 413 : 400,
      request,
    )
  }
  if (!parsed.value || typeof parsed.value !== 'object' || Array.isArray(parsed.value)) {
    return json({ ok: false, error: 'Invalid request body.' }, 400, request)
  }

  const body = parsed.value as QuizPayload
  if (typeof body.website === 'string' && body.website.trim()) {
    return json({ ok: true, stored: false }, 200, request)
  }

  const recipient = String(body.email || '')
    .trim()
    .toLowerCase()
  if (!isEmail(recipient)) {
    return json({ ok: false, error: 'Valid email required' }, 400, request)
  }

  // Both secrets are required to store a contact. Do not report success without them.
  if (!env.GHL_PIT || !env.GHL_LOCATION_ID) {
    console.error('quiz: missing GHL_PIT or GHL_LOCATION_ID')
    return json({ ok: false, error: 'Submission could not be completed.' }, 503, request)
  }

  try {
    const upsert = await ghlUpsertContact(env, body)
    const contactId = upsert.contactId

    let emailSent = false
    let emailProvider: string | null = null
    let vibeId = body.personaId || null
    let unsubscribeUrl: string | null = null
    if (contactId && env.GHL_PIT) {
      try {
        unsubscribeUrl = await createUnsubscribeLink(SITE, contactId, env.GHL_PIT)
      } catch (tokenError) {
        console.error(
          'unsubscribe token creation failed',
          tokenError instanceof Error ? tokenError.message : 'unknown error',
        )
      }
    }

    // Opt-in defaults on in the quiz. Keep sending when the field is omitted,
    // and still send if the signed link could not be minted (footer is skipped).
    if (body.marketingOptIn !== false) {
      try {
        const cf = await sendWelcomeEmailCf(env, recipient, body, unsubscribeUrl)
        emailSent = true
        emailProvider = 'cloudflare'
        vibeId = cf.personaId
      } catch (cfErr) {
        // Fall back to GHL outbound if CF binding/send fails
        if (contactId) {
          try {
            const ghl = await sendWelcomeEmailGhl(env, contactId, body, unsubscribeUrl)
            emailSent = ghl.ok
            emailProvider = ghl.ok ? 'ghl' : null
            vibeId = ghl.personaId || vibeId
          } catch {
            emailSent = false
          }
        } else {
          console.error(
            'Cloudflare email send failed',
            cfErr instanceof Error ? cfErr.message : cfErr,
          )
        }
      }
    }

    return json(
      { ok: true, stored: Boolean(contactId), emailSent, emailProvider, vibeId },
      200,
      request,
    )
  } catch (e) {
    console.error('quiz submission failed', e instanceof Error ? e.message : 'unknown error')
    return json({ ok: false, error: 'Submission could not be completed.' }, 400, request)
  }
}

/* ------------------------------------------------------------------ */
/* SEO edge layer: route lookup, shell transform, caching              */
/* ------------------------------------------------------------------ */

/**
 * Resolve the route-table entry for a request URL (query-aware for /shop).
 * The route map doubles as the known-route list: null ⇒ unknown route.
 */
function findRouteMeta(url: URL): RouteMeta | null {
  let path = url.pathname
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  const { routes } = routeMeta

  if (path === '/shop') {
    const cat = url.searchParams.get('cat') || ''
    const limited = url.searchParams.get('limited') === '1'
    const q = url.searchParams.get('q') || ''
    if (cat) {
      const key = `/shop?cat=${cat}${limited ? '&limited=1' : ''}`
      if (routes[key]) return routes[key]
    }
    if (limited && routes['/shop?limited=1']) {
      return routes['/shop?limited=1']
    }
    if (q) {
      // Client keeps base /shop title+description, canonicalizes with ?q=
      return {
        ...routes['/shop'],
        canonical: `${SITE}/shop?q=${encodeURIComponent(q)}`,
      }
    }
    return routes['/shop'] ?? null
  }

  return routes[path] ?? null
}

let shellPromise: Promise<string> | null = null

/** SPA shell (dist/index.html) via the assets binding, memoized per isolate. */
function getShell(request: Request, env: WorkerEnv): Promise<string> {
  if (!shellPromise) {
    const origin = new URL(request.url).origin
    // Always an explicit GET: passing the incoming request as init copies its
    // method, and a HEAD subfetch returns an empty body (intermittent 500s on
    // HEAD-first cold isolates).
    shellPromise = env.ASSETS.fetch(new Request(`${origin}/`, { method: 'GET' }))
      .then((res) => res.text())
      .then((text) => {
        // Never memoize a broken shell (deploy in progress, bad fallback…)
        if (!text.includes('</head>')) {
          shellPromise = null
          throw new Error('Assets binding returned an invalid HTML shell')
        }
        return text
      })
      .catch((err) => {
        shellPromise = null
        throw err
      })
  }
  return shellPromise
}

async function serveShell(
  request: Request,
  env: WorkerEnv,
  meta: RouteMeta | null,
  status: number,
): Promise<Response> {
  const headers = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'public, max-age=0, must-revalidate',
  }
  // HEAD: status + headers only — no shell fetch, no transform, no body
  if (request.method === 'HEAD') {
    return new Response(null, { status, headers })
  }
  const html = renderShell(
    await getShell(request, env),
    meta,
    routeMeta.ogImage,
    routeMeta.globalJsonLd || [],
  )
  return new Response(html, { status, headers })
}

/** Long cache for Vite-hashed assets; medium for unhashed public media. */
function withCacheHeaders(res: Response, path: string): Response {
  let cacheControl: string | null = null
  if (path.startsWith('/assets/')) {
    cacheControl = 'public, max-age=31536000, immutable'
  } else if (/^\/(brand|images|products|videos)\//.test(path)) {
    cacheControl = 'public, max-age=604800'
  }
  if (!cacheControl) return res
  const out = new Response(res.body, res)
  out.headers.set('Cache-Control', cacheControl)
  return out
}

async function handleRequest(
  request: Request,
  env: WorkerEnv,
): Promise<Response> {
  const url = new URL(request.url)
  // Count only fixed categories. Do not store URLs, products, IPs or recipients.
  if (url.pathname.startsWith('/api/referral/')) {
    const match = /^\/api\/referral\/(friend|newsletter|social|partner|other)\/(view|copy|share|outbound)$/.exec(url.pathname)
    if (!match || request.method !== 'POST' || url.search ||
        request.headers.get('Origin') !== url.origin || url.origin !== 'https://adazo.com') {
      return new Response(null, { status: 400 })
    }
    // Workers can expose a stream even for an empty POST. Reject actual bytes.
    if (request.body && !(await request.body.getReader().read()).done) {
      return new Response(null, { status: 400 })
    }
    if (request.headers.get('Sec-GPC') !== '1' && request.headers.get('DNT') !== '1') {
      env.REFERRALS?.writeDataPoint({ indexes: ['adazo'], blobs: ['adazo', match[1], match[2]] })
    }
    return new Response(null, { status: 204 })
  }

  const host = url.hostname.toLowerCase()

  // Canonical host + protocol in one 301 hop. Scoped to production hosts so
  // workers.dev previews and wrangler dev keep working.
  if (
    host === `www.${CANONICAL_HOST}` ||
    (host === CANONICAL_HOST && url.protocol === 'http:')
  ) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: `${SITE}${url.pathname}${url.search}`,
      },
    })
  }

  if (url.pathname.startsWith('/api/offer/')) {
    if (request.method !== 'GET') return new Response(null, {status:405})
    const slug = url.pathname.slice('/api/offer/'.length)
    const asin = routeMeta.routes['/product/' + slug]?.jsonLd?.find(b => b['@type'] === 'Product')?.sku
    if (typeof asin === 'string' && listingOnHold(asin)) return Response.json(null, {headers:{'Cache-Control':'no-store'}})
    if (typeof asin !== 'string') return new Response(null, {status:404})
    const offer = await lookup(env, asin)
    return Response.json(offer ?? null, {headers:{'Cache-Control':'no-store'}})
  }

  if (url.pathname === '/api/measure') {
    if (await rateLimited('adazo-events', request, undefined, 90)) {
      return new Response(null, { status: 429 })
    }
    return measure(request, routeMeta.routes, env.EVENTS)
  }

  if (url.pathname === '/api/quiz') {
    if (!originAllowed(SITE, request)) {
      return json({ ok: false, error: 'Forbidden' }, 403, request)
    }
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(SITE, request) })
    }
    if (request.method === 'POST') {
      return handleQuiz(request, env)
    }
    return json({ ok: false, error: 'Method not allowed' }, 405, request)
  }

  if (url.pathname === '/api/unsubscribe') {
    return handleUnsubscribe(request, env, SITE)
  }

  // Imagine ZDR: mint a short-lived PUT URL that lands in R2
  if (url.pathname === '/api/media/upload-url') {
    return handleUploadUrl(request, env)
  }

  // Signed PUT target for image_to_video (and manual uploads)
  if (url.pathname === '/api/media/put') {
    return handleMediaPut(request, env)
  }

  // Public R2 media (videos / stills uploaded via Imagine or CLI)
  if (url.pathname.startsWith('/media/')) {
    const mediaRes = await serveMedia(request, env)
    if (mediaRes) return mediaRes
  }

  // API misses are JSON 404s, never the HTML shell
  if (url.pathname.startsWith('/api/')) {
    return json({ ok: false, error: 'Not found' }, 404, request)
  }

  if (request.method === 'GET' || request.method === 'HEAD') {
    const cleanPath = url.pathname.replace(/\/+$/, '') || '/'
    if (cleanPath === '/pages/returns-and-exchanges') {
      return new Response(null, {
        status: 301,
        headers: { Location: `${SITE}/terms` },
      })
    }

    const meta = findRouteMeta(url)
    if (meta) return serveShell(request, env, meta, 200)

    // Unknown path: extension ⇒ file request → assets; otherwise the SPA
    // shell with a real 404 (client boots and redirects home from there).
    const lastSegment = url.pathname.split('/').pop() || ''
    if (lastSegment.includes('.')) {
      const res = await env.ASSETS.fetch(request)
      // SPA fallback returns index.html for missing files — don't serve
      // HTML under a file URL
      if ((res.headers.get('Content-Type') || '').startsWith('text/html')) {
        return new Response('Not found', { status: 404 })
      }
      return withCacheHeaders(res, url.pathname)
    }
    return serveShell(request, env, null, 404)
  }

  return env.ASSETS.fetch(request)
}

export default {
  async scheduled(_controller: unknown, env: WorkerEnv) {
    if (!configured(env)) {
      console.warn('Amazon refresh paused until Creators credentials and OFFERS are configured')
      return
    }
    const ids = Object.values(routeMeta.routes).flatMap(meta =>
      (meta.jsonLd ?? []).flatMap(b => b['@type'] === 'Product' && typeof b.sku === 'string' && !listingOnHold(b.sku) ? [b.sku] : []))
    console.log('Amazon refresh', await refresh(env, ids))
  },
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const res = await handleRequest(request, env)
    return secureResponse(res)
  },
}
