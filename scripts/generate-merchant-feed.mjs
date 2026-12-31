#!/usr/bin/env node
/**
 * Generate public/merchant-feed.xml (RSS 2.0 + g: namespace) for
 * Pinterest Product Catalogs, Bing Shopping, and Google Merchant Center Free Listings.
 */
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SITE = 'https://adazo.com'

function xmlEsc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

const { products } = await import(pathToFileURL(join(ROOT, 'src/data/products.ts')).href)
let bsr = []
try {
  const mod = await import(pathToFileURL(join(ROOT, 'src/data/products.bsr.generated.ts')).href)
  bsr = mod.bsrProducts || mod.default || []
} catch {}

const seen = new Set()
const all = [...products, ...bsr].filter((p) => {
  if (!p?.slug || seen.has(p.slug)) return false
  seen.add(p.slug)
  return Boolean(p.name && (p.images?.[0] || p.image))
})

const items = all
  .map((p) => {
    const img = p.images?.[0] || p.image || ''
    const imgUrl = img.startsWith('http') ? img : `${SITE}${img.startsWith('/') ? '' : '/'}${img}`
    const price = Number(p.priceHint) > 0 ? `${Number(p.priceHint).toFixed(2)} USD` : '29.99 USD'
    return `    <item>
      <g:id>${xmlEsc(p.id || p.slug)}</g:id>
      <title>${xmlEsc(p.name)}</title>
      <description>${xmlEsc(p.description || p.tagline || p.name)}</description>
      <link>${SITE}/product/${xmlEsc(p.slug)}</link>
      <g:image_link>${xmlEsc(imgUrl)}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:condition>new</g:condition>
      <g:price>${xmlEsc(price)}</g:price>
      <g:brand>${xmlEsc(p.brand || 'Adazo')}</g:brand>
      <g:product_type>${xmlEsc(p.collection || p.category || 'Health & Beauty')}</g:product_type>
    </item>`
  })
  .join('\n')

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Adazo — Curated Health, Beauty &amp; Accessories Catalog</title>
    <link>${SITE}/</link>
    <description>Curated women's health, skincare, hair, fragrance, and luxury accessories catalog for shopping &amp; discovery feeds.</description>
${items}
  </channel>
</rss>
`

writeFileSync(join(ROOT, 'public/merchant-feed.xml'), xml, 'utf8')
console.log(`adazo: wrote public/merchant-feed.xml (${all.length} products)`)
