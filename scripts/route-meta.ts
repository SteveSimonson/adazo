/**
 * Build-time route table for the Worker (raw-HTML SEO head injection + the
 * known-route list used for 404 handling). Bundled with esbuild and executed
 * by scripts/generate-sitemap.mjs — never shipped to the browser.
 *
 * All copy comes from src/lib/seoData.ts so the Worker cannot drift from what
 * the React app sets after hydration. og:image stays sitewide per scope.
 * Product / buyer-guide routes also carry `crawler` (h1 + judgment + FAQ)
 * for Worker body injection.
 */
import { comparisons } from '../src/data/comparisons'
import { comparisonSeo } from '../src/lib/comparisonSeo'
import { CATEGORY_OPTIONS, products } from '../src/data/catalog'
import { giftGuides } from '../src/data/giftGuides'
import { buyerGuides } from '../src/data/buyerGuides'
import { ABOUT_HTML, PRIVACY_HTML, TERMS_HTML } from '../src/data/legalHtml'
import { getProductEnrichment } from '../src/data/productEnrichments'
import { VIBE_LIST } from '../src/data/vibes'
import {
  DEFAULT_OG_IMAGE,
  organizationJsonLd,
  websiteJsonLd,
} from '../src/lib/seo'
import {
  finalizeRouteMeta,
  AFFILIATE_DISCLOSURE,
  buyerGuideSeo,
  buyerGuidesHubSeo,
  giftGuideSeo,
  giftsHubSeo,
  homeSeo,
  productSeo,
  quizSeo,
  reelsSeo,
  shopSeo,
  vibeSeo,
  watchSeo,
  whySeo,
  type RouteMeta,
} from '../src/lib/seoData'

import { shoppingSeo } from '../src/lib/shoppingSeo'

export type RouteMetaFile = {
  generatedAt: string
  ogImage: string
  globalJsonLd: Record<string, unknown>[]
  routes: Record<string, RouteMeta>
}

export function buildRouteMeta(): RouteMetaFile {
  const routes: Record<string, RouteMeta> = {}

  for (const pair of comparisons) routes['/compare/' + pair.slug] = finalizeRouteMeta(comparisonSeo(pair))
  routes['/compare'] = finalizeRouteMeta(shoppingSeo(false))
  routes['/answers'] = finalizeRouteMeta(shoppingSeo(true))
  routes['/'] = finalizeRouteMeta(homeSeo())
  routes['/shop'] = finalizeRouteMeta(shopSeo({}))
  routes['/shop?limited=1'] = finalizeRouteMeta(shopSeo({ limited: true }))
  for (const c of CATEGORY_OPTIONS) {
    routes[`/shop?cat=${c.id}`] = finalizeRouteMeta(shopSeo({ cat: c.id }))
    routes[`/shop?cat=${c.id}&limited=1`] = finalizeRouteMeta(
      shopSeo({ cat: c.id, limited: true }),
    )
  }
  routes['/quiz'] = finalizeRouteMeta(quizSeo())
  routes['/reels'] = finalizeRouteMeta(reelsSeo())
  routes['/watch'] = finalizeRouteMeta(watchSeo())
  routes['/why'] = finalizeRouteMeta(whySeo())
  routes['/about'] = finalizeRouteMeta({
    title: 'About Adazo — Luxury Beauty & Fashion Edit',
    description:
      'Adazo is a curated Amazon Associates storefront for women’s luxury health, beauty, fine fragrance, gold jewelry, and bags. Discover on Adazo.',
    path: '/about',
    crawler: {
      h1: 'About Adazo',
      paragraphs: [],
      faq: [],
      disclosure: AFFILIATE_DISCLOSURE,
      html: ABOUT_HTML,
    },
  })
  routes['/privacy'] = finalizeRouteMeta({
    title: 'Privacy Policy — How Adazo Protects Data',
    description:
      'Read the Privacy Policy for Adazo, covering anonymous telemetry, email preferences, and third-party checkout terms handled by Amazon.',
    path: '/privacy',
    crawler: {
      h1: 'Privacy Policy',
      paragraphs: [],
      faq: [],
      disclosure: AFFILIATE_DISCLOSURE,
      html: PRIVACY_HTML,
    },
  })
  routes['/terms'] = finalizeRouteMeta({
    title: 'Terms of Use — Adazo Storefront & Content',
    description:
      'Review the Terms of Use for Adazo covering editorial beauty curation, pricing snapshots, and Amazon Associates referral disclosures.',
    path: '/terms',
    crawler: {
      h1: 'Terms of Use',
      paragraphs: [],
      faq: [],
      disclosure: AFFILIATE_DISCLOSURE,
      html: TERMS_HTML,
    },
  })
  routes['/gifts'] = finalizeRouteMeta(giftsHubSeo())
  for (const g of giftGuides) {
    routes[`/gifts/${g.slug}`] = finalizeRouteMeta(giftGuideSeo(g))
  }
  routes['/guides'] = finalizeRouteMeta(buyerGuidesHubSeo())
  for (const g of buyerGuides) {
    routes[`/guides/${g.slug}`] = finalizeRouteMeta(buyerGuideSeo(g))
  }

  for (const vibe of VIBE_LIST) {
    routes[`/vibe/${vibe.id}`] = finalizeRouteMeta(vibeSeo(vibe))
  }

  for (const p of products) {
    if (p.slug.startsWith('fill-')) continue
    routes[`/product/${p.slug}`] = finalizeRouteMeta(
      // Never bake transient Amazon pricing into static SEO assets.
      productSeo({ ...p, price: undefined, availability: undefined, checkedAt: undefined }, getProductEnrichment(p.slug)),
    )
  }

  return {
    generatedAt: new Date().toISOString().slice(0, 10),
    ogImage: DEFAULT_OG_IMAGE,
    globalJsonLd: [organizationJsonLd(), websiteJsonLd()],
    routes,
  }
}
