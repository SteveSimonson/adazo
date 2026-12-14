import assert from 'node:assert/strict'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { build } from 'esbuild'

import {
  renderCrawlerArticle,
  renderShell,
} from '../worker/renderShell.ts'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const tmpDir = join(ROOT, 'node_modules/.tmp')
mkdirSync(tmpDir, { recursive: true })
const bundlePath = join(tmpDir, 'aeo-crawler-seo.bundle.mjs')

const bundled = await build({
  stdin: {
    contents: `
export { getProduct } from './src/data/catalog.ts'
export { getProductEnrichment } from './src/data/productEnrichments.ts'
export { buyerGuides } from './src/data/buyerGuides.ts'
export { giftGuides } from './src/data/giftGuides.ts'
export {
  AFFILIATE_DISCLOSURE,
  buyerGuideSeo,
  buyerGuidesHubSeo,
  finalizeRouteMeta,
  giftGuideSeo,
  giftsHubSeo,
  productSeo,
} from './src/lib/seoData.ts'
`,
    resolveDir: ROOT,
    sourcefile: 'aeo-crawler-seo-entry.ts',
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  platform: 'node',
  write: false,
  logLevel: 'silent',
  define: {
    'import.meta.env.VITE_AMAZON_ASSOCIATE_TAG': '""',
    'import.meta.env.VITE_GA_MEASUREMENT_ID': '""',
  },
})
writeFileSync(bundlePath, bundled.outputFiles[0].text)
const {
  AFFILIATE_DISCLOSURE,
  buyerGuideSeo,
  buyerGuidesHubSeo,
  buyerGuides,
  finalizeRouteMeta,
  giftGuideSeo,
  giftGuides,
  giftsHubSeo,
  getProduct,
  getProductEnrichment,
  productSeo,
} = await import(`${pathToFileURL(bundlePath).href}?v=${Date.now()}`)

const SLUG = 'cerave-hydrating-facial-cleanser'

const SHELL = `<!doctype html>
<html lang="en">
  <head>
    <meta name="description" content="d" />
    <meta name="robots" content="index,follow" />
    <link rel="canonical" href="https://adazo.com/" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://adazo.com/" />
    <meta property="og:title" content="x" />
    <meta property="og:description" content="d" />
    <meta property="og:image" content="https://adazo.com/brand/social.png" />
    <meta name="twitter:title" content="x" />
    <meta name="twitter:description" content="d" />
    <meta name="twitter:image" content="https://adazo.com/brand/social.png" />
    <title>Adazo</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`

const OG = 'https://adazo.com/brand/social.png'

test('product crawler HTML includes h1 + a real FAQ from enrichment', () => {
  const p = getProduct(SLUG)
  assert.ok(p)
  const enrichment = getProductEnrichment(p.slug)
  assert.ok(enrichment)
  assert.ok(enrichment.faq[0]?.q)
  const meta = finalizeRouteMeta(productSeo(p, enrichment))
  assert.equal(meta.crawler?.h1, p.name)
  assert.ok(meta.crawler?.faq.some((item) => item.q === enrichment.faq[0].q))
  assert.equal(meta.crawler?.disclosure, AFFILIATE_DISCLOSURE)
  const words = meta.crawler.paragraphs.join(' ').split(/\s+/).length
  assert.ok(words >= 80, `expected substantial judgment, got ${words} words`)
  assert.ok(words <= 400, `expected ~400 word cap, got ${words} words`)
  assert.ok(meta.crawler.paragraphs.length >= 2)
  assert.ok(meta.crawler.paragraphs.length <= 6)

  const article = renderCrawlerArticle(meta.crawler)
  assert.match(article, /<article id="aeo-main">/)
  assert.match(article, new RegExp(`<h1>${p.name}</h1>`))
  assert.ok(article.includes(enrichment.faq[0].q))
  assert.match(article, /<h2>FAQ<\/h2>/)
  assert.match(article, /<dl>/)
  assert.match(article, /<h3>/)
})

test('renderShell injects crawler article before #root for a product', () => {
  const p = getProduct(SLUG)
  const enrichment = getProductEnrichment(p.slug)
  const meta = finalizeRouteMeta(productSeo(p, enrichment))
  const html = renderShell(SHELL, meta, OG)

  assert.match(html, /<article id="aeo-main">/)
  assert.match(html, new RegExp(`<h1>${p.name}</h1>`))
  assert.ok(html.includes(enrichment.faq[0].q))
  assert.ok(html.includes(AFFILIATE_DISCLOSURE))
  assert.ok(html.includes("document.documentElement.classList.add('js')"))
  assert.ok(html.includes('html.js #aeo-main'))
  assert.equal(html.includes('display:none'), false)

  const articleAt = html.indexOf('<article id="aeo-main">')
  const rootAt = html.indexOf('<div id="root"')
  assert.ok(articleAt > 0 && rootAt > articleAt)

  const article = html.slice(articleAt, rootAt)
  assert.equal(
    article.includes('adazoweb-20'),
    false,
    'Associate tag must not appear in visible crawler HTML',
  )
  const outside = `${html.slice(0, articleAt)}${html.slice(rootAt)}`
  const productLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .find((data) => data['@type'] === 'Product')
  assert.ok(productLd)
  assert.equal(productLd.offers, undefined)
  const buyHref = `https://www.amazon.com/dp/${p.asin}?tag=adazoweb-20`
  assert.ok(
    html.includes(
      `<div id="root"><p id="aeo-buy"><a href="${buyHref}" rel="noopener noreferrer nofollow sponsored">See it on Amazon</a></p>`,
    ),
  )
  assert.equal(
    outside.split('adazoweb-20').length - 1,
    1,
    'Stale offers keep a single tagged buy link in the first HTML',
  )

  const offered = structuredClone(meta)
  const offeredProduct = offered.jsonLd.find((data) => data['@type'] === 'Product')
  offeredProduct.offers = {
    '@type': 'Offer',
    url: `https://www.amazon.com/dp/${p.asin}?tag=adazoweb-20`,
    priceCurrency: 'USD',
    price: '16.99',
    availability: 'https://schema.org/InStock',
  }
  offered.offerCheckedAt = new Date().toISOString()
  const offeredHtml = renderShell(SHELL, offered, OG)
  const offeredArticleAt = offeredHtml.indexOf('<article id="aeo-main">')
  const offeredRootAt = offeredHtml.indexOf('<div id="root"')
  assert.equal(
    offeredHtml.slice(offeredArticleAt, offeredRootAt).includes('adazoweb-20'),
    false,
    'Associate tag must not appear in visible crawler HTML',
  )
  const offeredOutside = `${offeredHtml.slice(0, offeredArticleAt)}${offeredHtml.slice(offeredRootAt)}`
  assert.match(
    offeredOutside,
    new RegExp(`https://www\\.amazon\\.com/dp/${p.asin}\\?tag=adazoweb-20`),
  )
  assert.match(offeredOutside, /id="aeo-buy"/)
  assert.equal(
    offeredOutside.split('adazoweb-20').length - 1,
    2,
    'Associate tag belongs on the schema.org Offer URL and the static buy link',
  )
})

test('renderShell skips crawler article on routes without crawler meta', () => {
  const meta = finalizeRouteMeta({
    title: 'Untitled',
    description: 'No crawler body',
    path: '/missing-crawler',
  })
  assert.equal(meta.crawler, undefined)
  const html = renderShell(SHELL, meta, OG)
  assert.equal(html.includes('id="aeo-main"'), false)
  assert.equal(html.includes("classList.add('js')"), false)
})

test('buyer guide and hub populate crawler from existing copy', () => {
  const g = buyerGuides[0]
  const guideMeta = finalizeRouteMeta(buyerGuideSeo(g))
  assert.equal(guideMeta.crawler?.h1, g.title)
  assert.ok(
    guideMeta.crawler?.paragraphs.some((p) => p.includes(g.dek.slice(0, 40))),
  )
  assert.ok(guideMeta.crawler?.faq.some((item) => item.q === g.faq[0].q))

  const hub = finalizeRouteMeta(buyerGuidesHubSeo())
  assert.equal(hub.crawler?.h1, 'Beauty and style buying guides')
  assert.ok(hub.crawler?.faq.length >= 1)
  assert.ok(
    hub.crawler?.faq.some((item) => item.q === 'Why does checkout go to Amazon?'),
  )
  assert.ok(hub.crawler?.paragraphs[0])
  const firstName = getProduct(g.productEntries[0].productSlug)?.name
  assert.ok(firstName)
  assert.ok(
    guideMeta.crawler?.paragraphs.some((p) => p.includes(firstName)),
    'buyer guide crawler should name its first pick',
  )
  const body = guideMeta.crawler.paragraphs.join('\n')
  assert.match(body, /two nights a week/i)
  assert.match(body, /Pair it with, not ranked as the answer/)
  assert.equal(body.includes('Niacinamide'), false)
  const lip = buyerGuides.find((guide) => guide.slug === 'lip-treatment-not-sticky')
  assert.ok(lip)
  assert.equal(
    lip.productEntries.some((entry) => entry.productSlug.includes('ysl')),
    false,
  )
  const retinolPicks = g.productEntries.map((entry) => entry.productSlug)
  assert.deepEqual(retinolPicks.slice(0, 2), [
    'cerave-resurfacing-retinol-serum',
    'the-inkey-list-retinol-eye-cream',
  ])
  const hair = buyerGuides.find((guide) => guide.slug === 'hair-oil-no-grease')
  assert.deepEqual(
    hair.productEntries.map((entry) => entry.productSlug),
    ['olaplex-no7-bonding-oil', 'gisou-honey-infused-hair-oil'],
  )
  const lips = buyerGuides.find((guide) => guide.slug === 'lip-treatment-not-sticky')
  assert.equal(lips.productEntries[0].productSlug, 'summer-fridays-lip-butter-balm')
  const winter = buyerGuides.find((guide) => guide.slug === 'winter-body-lotion')
  assert.equal(winter.productEntries[0].productSlug, 'cerave-moisturizing-cream')
  const airwrap = buyerGuides.find((guide) => guide.slug === 'airwrap-vs-one-step')
  assert.deepEqual(
    airwrap.productEntries.map((entry) => entry.productSlug),
    ['dyson-airwrap-multi-styler', 'revlon-one-step-volumizer-plus'],
  )
})

test('gift guides and hub populate crawler from existing copy', () => {
  const g = giftGuides.find((guide) => guide.slug === 'gifts-for-mom')
  assert.ok(g)
  const meta = finalizeRouteMeta(giftGuideSeo(g))
  assert.equal(meta.crawler?.h1, g.title)
  assert.ok(meta.crawler?.paragraphs.some((p) => p.includes(g.dek.slice(0, 24))))
  assert.ok(meta.crawler?.faq.some((item) => item.q === g.faq[0].q))
  const pickName = getProduct(g.productEntries[0].productSlug)?.name
  assert.ok(pickName)
  assert.ok(
    meta.crawler?.paragraphs.some((p) => p.includes(pickName)),
    'gift guide crawler should name its first pick',
  )
  const words = meta.crawler.paragraphs.join(' ').split(/\s+/).length
  assert.ok(words >= 80, `expected a real gift answer, got ${words} words`)
  const article = renderCrawlerArticle(meta.crawler)
  assert.match(article, /<article id="aeo-main">/)
  assert.ok(article.includes(g.title))

  const hub = finalizeRouteMeta(giftsHubSeo())
  assert.equal(hub.crawler?.h1, 'Beauty gift guides')
  assert.ok(hub.crawler?.paragraphs.some((p) => p.includes('gifts for mom') || p.includes('Mom')))

  const christmas = giftGuides.find((guide) => guide.slug === 'christmas-beauty-gifts')
  assert.ok(christmas)
  const christmasMeta = finalizeRouteMeta(giftGuideSeo(christmas))
  const christmasBody = christmasMeta.crawler.paragraphs.join('\n')
  assert.match(christmasBody, /If you buy one/)
  assert.match(christmasBody, /Laneige/)
  assert.equal(
    christmas.productEntries.filter((entry) => entry.priceBand === '50-150' && /perfume|Perfume|softer perfume/i.test(entry.badge || '')).length >= 1,
    true,
  )
})

test('product without enrichment uses tagline and description only', () => {
  const p = getProduct(SLUG)
  const meta = finalizeRouteMeta(productSeo(p, undefined))
  assert.equal(meta.crawler?.h1, p.name)
  assert.equal(meta.crawler?.faq.length, 0)
  assert.ok(meta.crawler?.paragraphs.includes(p.tagline))
  assert.ok(
    meta.crawler?.paragraphs.some((para) =>
      para.includes(p.description.slice(0, 20)),
    ),
  )
})
