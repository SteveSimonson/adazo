// Classify locally. Never send the referring URL, search text or an arbitrary hostname.
export const sources = ['google', 'bing', 'chatgpt', 'perplexity', 'gemini', 'claude', 'copilot', 'other', 'internal', 'unknown']
export const placements = ['mobile_sticky','product_card','buyer_guide','gift_guide','product_offer','product_page_primary','product_page_secondary','product_page_after_enrichment']

export function trafficSource(referrer: string, origin: string) {
  if (!referrer) return 'unknown'
  try {
    const url = new URL(referrer)
    if (url.origin === origin) return 'internal'
    const host = url.hostname.replace(/^www\./, '')
    return new Map([
      ['chatgpt.com','chatgpt'],['chat.openai.com','chatgpt'],['perplexity.ai','perplexity'],
      ['gemini.google.com','gemini'],['claude.ai','claude'],['copilot.microsoft.com','copilot'],
      ['google.com','google'],['bing.com','bing'],
    ]).get(host) ?? 'other'
  } catch { return 'unknown' }
}

export function placement(value: unknown) {
  if (typeof value !== 'string') return ''
  if (value.startsWith('product_card:')) return 'product_card'
  if (value.startsWith('buyer_guide_')) return 'buyer_guide'
  if (value.startsWith('gift_guide_')) return 'gift_guide'
  return placements.includes(value) ? value : ''
}
