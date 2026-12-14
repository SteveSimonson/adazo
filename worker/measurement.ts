import { sources, placements } from '../src/lib/traffic.ts'
export interface Events {
  writeDataPoint(point: { indexes: string[]; blobs: string[]; doubles: number[] }): void
}

// No free-form text, full URLs, user identifiers, quiz answers or cookies.
const events = new Set(['page_view', 'view_item', 'amazon_click', 'quiz_start', 'quiz_complete'])
export async function measure(request: Request, routes: object, dataset?: Events) {
  const reply = (status: number) => new Response(null, { status })
  if (request.method !== 'POST') return reply(405)
  if (request.headers.get('Origin') !== new URL(request.url).origin) return reply(403)
  if (request.headers.get('Sec-GPC') === '1' || request.headers.get('DNT') === '1') return reply(204)
  const length = Number(request.headers.get('Content-Length'))
  if (!length || length > 512 || request.headers.has('Content-Encoding')) return reply(413)
  if (request.headers.get('Content-Type') !== 'application/json') return reply(415)
  const data = await request.json().catch(() => null) as Record<string, unknown> | null
  const { event, path, product } = data ?? {}
  if (typeof event !== 'string' || !events.has(event) ||
      typeof path !== 'string' || !path.startsWith('/') || !Object.hasOwn(routes, path) ||
      typeof product !== 'string' || (product && !Object.hasOwn(routes, '/product/' + product))) return reply(400)
  if (!dataset) return reply(503)
  const source = typeof data?.source === 'string' && sources.includes(data.source) ? data.source : 'unknown'
  const placement = event === 'amazon_click' && typeof data?.placement === 'string' &&
    placements.includes(data.placement) ? data.placement : ''
  dataset.writeDataPoint({ indexes: [event], blobs: [event, path, product, source, placement], doubles: [1] })
  return reply(204)
}
