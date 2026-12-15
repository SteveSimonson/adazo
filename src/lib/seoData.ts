/**
 * Per-route SEO descriptors — single source of truth shared by the React
 * pages (client hydration via <Seo>) and the build-time route-meta generator
 * (scripts/route-meta.ts) that feeds the Worker's raw-HTML head injection.
 * Pure and isomorphic: no DOM access.
 */

import {
 CATEGORY_LABELS,
 CATEGORY_OPTIONS,
 categoryLabel,
 filterProducts,
 getProduct,
 limitedTimeCopy,
 productGalleryThumbs,
 productImageChain,
} from '../data/catalog'
import { LOOKBOOK_SLIDES } from '../data/lookbook'
import { VIBE_LIST } from '../data/vibes'
import { getCategoryHero } from '../data/categoryHeroes'
import { BRAND } from '../data/brand'
import { comparisons } from '../data/comparisons'
import { giftGuides, guidesForProduct } from '../data/giftGuides'
import { buyerGuides, buyerGuidesForProduct } from '../data/buyerGuides'
import type {
 BuyerGuide,
 Category,
 GiftGuide,
 Product,
 ProductEnrichment,
} from '../data/types'
import type { VibeProfile } from '../data/vibes'
import { isQuietPlaceholder } from './productImages'
import {
 DEFAULT_DESCRIPTION,
 DEFAULT_TITLE,
 absoluteUrl,
 breadcrumbJsonLd,
 clipMeta,
 faqPageJsonLd,
 itemListJsonLd,
 pageTitle,
 productJsonLd,
 type CrawlerBody,
 type CrawlerSection,
 type PageSeo,
} from './seo'

/** Footer one-liner — crawler disclosure only; Associate tag stays in hrefs. */
export const AFFILIATE_DISCLOSURE = BRAND.affiliateDisclosure

function collapseWs(s: string): string {
 return s.replace(/\s+/g, ' ').trim()
}

/** Keep crawler judgment in the 2–6 paragraph / ~400-word band. */
export function takeCrawlerParagraphs(
 parts: string[],
 maxWords = 400,
 maxParagraphs = 6,
): string[] {
 const out: string[] = []
 let used = 0
 for (const raw of parts) {
  const text = collapseWs(raw)
  if (!text) continue
  if (out.length >= maxParagraphs || used >= maxWords) break
  const words = text.split(' ')
  if (used + words.length <= maxWords) {
   out.push(text)
   used += words.length
   continue
  }
  const remain = maxWords - used
  if (remain >= 20) {
   out.push(`${words.slice(0, remain).join(' ')}…`)
  }
  break
 }
 return out
}

function shellCrawler(
 body: Omit<CrawlerBody, 'faq' | 'disclosure'> & {
  faq?: CrawlerBody['faq']
 },
): CrawlerBody {
 return {
  ...body,
  faq: body.faq ?? [],
  disclosure: AFFILIATE_DISCLOSURE,
 }
}

function shelfLinks(): CrawlerSection {
 return {
  h2: 'Choose your shelf',
  links: CATEGORY_OPTIONS.map((c) => ({
   href: `/shop?cat=${c.id}`,
   label: c.label,
  })),
 }
}

function productCrawler(p: Product, enrichment?: ProductEnrichment): CrawlerBody {
 const related = comparisons.filter(c => c.slugs.includes(p.slug)).slice(0,3).map(c => ({ href: "/compare/" + c.slug, label: c.title }))
 const links = [
  ...buyerGuidesForProduct(p.slug).map(g => ({ href: '/guides/' + g.slug, label: g.title })),
  ...guidesForProduct(p.slug).map(g => ({ href: '/gifts/' + g.slug, label: g.title })),
 ]
 if (enrichment) {
  return {
   h1: p.name,
   sections: [...(links.length ? [{ h2: 'Buying guides', links }] : []), ...(related.length ? [{ h2: 'Product comparisons', links: related }] : [])],

   paragraphs: takeCrawlerParagraphs([
    enrichment.reviewSnapshot.verdict,
    ...enrichment.blog.sections.slice(0, 3).map((s) => s.body),
   ]),
   faq: enrichment.faq.map(({ q, a }) => ({ q, a })),
   disclosure: AFFILIATE_DISCLOSURE,
  }
 }
 return {
  h1: p.name,
  paragraphs: [p.tagline, p.description]
   .map((s) => (s ? collapseWs(s) : ''))
   .filter(Boolean),
  faq: [],
  disclosure: AFFILIATE_DISCLOSURE,
 }
}

function firstSentence(s: string, maxWords = 26): string {
 const text = collapseWs(s)
 const sentence = text.split(/(?<=[.!?])\s/)[0] || text
 const words = sentence.split(' ')
 if (words.length <= maxWords) return sentence
 return `${words.slice(0, maxWords).join(' ')}…`
}

function namedPicks(
 entries: { productSlug: string; pickWhy?: string; giftWhy?: string }[],
): string {
 const bits: string[] = []
 for (const entry of entries) {
  const product = getProduct(entry.productSlug)
  if (!product) continue
  const why = firstSentence(entry.pickWhy || entry.giftWhy || '')
  bits.push(why ? `${product.name}: ${why}` : product.name)
 }
 return bits.join(' ')
}

function guideCrawler(g: BuyerGuide): CrawlerBody {
 const pair = g.pairWith?.length
  ? `Pair it with, not ranked as the answer: ${namedPicks(g.pairWith)}`
  : ''
 const guideProducts = g.productEntries
  .map((e) => getProduct(e.productSlug))
  .filter(Boolean) as Product[]
 return {
  h1: g.title,
  paragraphs: takeCrawlerParagraphs(
   [
    g.dek,
    g.intro,
    g.hardNo || '',
    namedPicks(g.productEntries),
    pair,
    ...g.sections.map((s) => `${s.heading}. ${s.body}`),
   ],
   720,
   8,
  ),
  faq: g.faq.map(({ q, a }) => ({ q, a })),
  disclosure: AFFILIATE_DISCLOSURE,
  sections:
   guideProducts.length > 0
    ? [
       {
        h2: 'Featured picks',
        links: guideProducts.map((p) => ({
         href: `/product/${p.slug}`,
         label: p.name,
        })),
       },
      ]
    : undefined,
 }
}

function guidesHubCrawler(): CrawlerBody {
 const title = 'Beauty and style buying guides'
 const description = clipMeta(
  `Browse ${buyerGuides.length} buying guides for skin care, makeup, hair tools, fragrance, handbags and jewelry. Compare sizes, finishes and everyday fit.`,
 )
 const intro =
  'Search for a product or select a category to narrow the guide list.'
 const roster = buyerGuides.map((g) => `${g.title}. ${g.dek}`).join(' ')
 const footnote =
  'For presents by occasion or recipient, browse our gift guides.'
 const faq = buyerGuides[0]
  ? buyerGuides[0].faq.filter(
    (f) =>
     f.q === 'Why does checkout go to Amazon?' ||
     f.q === 'Is this medical advice?',
   )
  : []
 return {
  h1: title,
  paragraphs: takeCrawlerParagraphs([description, intro, roster, footnote]),
  faq,
  disclosure: AFFILIATE_DISCLOSURE,
  sections: [
   {
    h2: 'All buyer guides',
    links: buyerGuides.map((g) => ({
     href: `/guides/${g.slug}`,
     label: g.title,
    })),
   },
  ],
 }
}

function giftsHubCrawler(): CrawlerBody {
 const title = 'Beauty gift guides'
 const description = clipMeta(
  `Christmas beauty gifts, plus edits for her, mom, wife, self-care, and under $50 — ${giftGuides.length} Adazo guides. Chosen here; buy on Amazon.`,
 )
 const roster = giftGuides.map((g) => `${g.title}. ${g.dek}`).join(' ')
 const footnote =
  'These are gift listicles, separate from the job guides under /guides. Editorial shopping notes. Bought on Amazon.'
 return {
  h1: title,
  paragraphs: takeCrawlerParagraphs([description, roster, footnote]),
  faq: giftGuides[0]?.faq.slice(0, 2) ?? [],
  disclosure: AFFILIATE_DISCLOSURE,
  sections: [
   {
    h2: 'All gift guides',
    links: giftGuides.map((g) => ({
     href: `/gifts/${g.slug}`,
     label: g.title,
    })),
   },
  ],
 }
}

function giftCrawler(g: GiftGuide): CrawlerBody {
 const giftProducts = g.productEntries
  .map((e) => getProduct(e.productSlug))
  .filter(Boolean) as Product[]
 return {
  h1: g.title,
  paragraphs: takeCrawlerParagraphs(
   [
    g.dek,
    g.intro,
    g.decision ? `${g.decision.title}. ${g.decision.body}` : '',
    namedPicks(g.productEntries),
    ...g.sections.map((s) => s.body),
   ],
   560,
   8,
  ),
  faq: g.faq.map(({ q, a }) => ({ q, a })),
  disclosure: AFFILIATE_DISCLOSURE,
  sections:
   giftProducts.length > 0
    ? [
       {
        h2: 'Featured gift picks',
        links: giftProducts.map((p) => ({
         href: `/product/${p.slug}`,
         label: p.name,
        })),
       },
      ]
    : undefined,
 }
}

function homeCrawler(): CrawlerBody {
 const lead = LOOKBOOK_SLIDES[0]
 return shellCrawler({
  h1: BRAND.mottoEn,
  paragraphs: [
   DEFAULT_DESCRIPTION,
   BRAND.footerBlurb,
   BRAND.promise,
   'Across skincare, complexion, lips, hair oil, body rituals, fine fragrance, gold jewelry, watches, and structured handbags, Adazo edits every shelf down to proven formulas and timeless hardware worth passing down.',
   'Browse curated gift edits under /gifts, high-intent buyer guides under /guides, or match your style persona through our quick style quiz before checking out directly through verified Amazon storefronts.',
  ],
  image: lead
   ? {
      src: '/brand/promo/lookbook-handbags.webp',
      alt: lead.alt,
     }
   : undefined,
  sections: [
   {
    h2: 'For you — or for her',
    paragraphs: [
     'The bag that finishes the exit. Gold at the collarbone. Fragrance that arrives before you do.',
     'Explore prestige moisturizers, mineral sunscreens built for daily wear under makeup, fine timepiece staples, and holiday beauty sets selected without sponsored fluff.',
    ],
    links: LOOKBOOK_SLIDES.map((slide) => ({
     href: slide.to,
     label: slide.cta,
    })),
   },
   {
    h2: 'Gifts worth unwrapping',
    paragraphs: [
     'For her, mom, wife, self-care, and under $50. Listicles from the Adazo shelf only.',
    ],
    links: giftGuides.map((g) => ({
     href: `/gifts/${g.slug}`,
     label: g.title,
    })),
   },
   {
    h2: 'Shopping help',
    links: [
     { href: '/compare', label: 'Compare products' },
     { href: '/answers', label: 'Beauty questions' },
     { href: '/guides/maybelline-sky-high-mascara', label: 'Sky High mascara guide' },
     { href: '/gifts#finders', label: 'Gift and fragrance finders' },
    ],
   },
   {
    h2: 'Buyer guides from the shelf',
    paragraphs: [
     'Ingredient checklists and texture comparisons across retinol, cleansers, hair oils, SPF under makeup, and peptide lip care.',
    ],
    links: buyerGuides.map((g) => ({
     href: `/guides/${g.slug}`,
     label: g.title,
    })),
   },
   shelfLinks(),
   {
    h2: 'Which woman are you today?',
    links: [
     ...VIBE_LIST.map((vibe) => ({
      href: `/vibe/${vibe.id}`,
      label: vibe.title,
     })),
     { href: '/quiz', label: 'Find your persona' },
    ],
   },
  ],
 })
}

export function homeSeo(): PageSeo {
 return {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: '/',
  image: '/brand/promo/lookbook-handbags.jpg',
  preloadImage: '/brand/promo/lookbook-handbags.webp',
  crawler: homeCrawler(),
 }
}

export const ADAZO_SHOP_FAQS: { q: string; a: string }[] = [
 {
  q: 'Which lip treatments have a non-sticky finish?',
  a: 'Look for cushiony peptide balms, sheer tinted lip oils, and squalane-based overnight masks rather than heavy polybutene glosses. Adazo curates non-sticky luxury lip treatments that deliver high shine and barrier hydration without hair-catching tack.',
 },
 {
  q: 'How does Adazo select luxury beauty, skincare, and fragrance pieces?',
  a: 'Every piece on Adazo is hand-curated for formulation performance, gift-ready presentation, and verified buyer satisfaction—skipping filler dupes so you can compare standout luxury beauty, fragrance, and fine jewelry in one calm edit.',
 },
 {
  q: 'Where do I complete checkout for Adazo picks?',
  a: 'You browse, compare, and narrow your edit on Adazo, then complete checkout directly on Amazon with your existing Prime shipping and return protections.',
 },
 {
  q: 'How do I choose a luxury fragrance gift without knowing her exact scent?',
  a: 'Start with discovery sets, sheer skin-scents (soft musk, pear, bergamot, or warm vanilla), or matching body-oil and hand-cream rituals rather than polarizing heavy ouds.',
 },
]

export function shopSeo(opts: {
 cat?: string
 limited?: boolean
 q?: string
}): PageSeo {
 const rawCat = opts.cat || ''
 const cat = rawCat && rawCat in CATEGORY_LABELS ? (rawCat as Category) : ''
 const limited = opts.limited === true && limitedTimeCopy().active
 const q = opts.q || ''
 const categoryHero = getCategoryHero(cat || null)
 const matchedProducts = filterProducts({ cat, q, limited }).filter(
  (p) => !p.slug.startsWith('fill-'),
 )
 const count = matchedProducts.length

 const path = cat
  ? `/shop?cat=${cat}${limited ? '&limited=1' : ''}`
  : limited
   ? '/shop?limited=1'
   : q
    ? `/shop?q=${encodeURIComponent(q)}`
    : '/shop'

 const title = cat
  ? `${CATEGORY_LABELS[cat]} Collection — Luxury Edit`
  : limited
   ? 'Weekly Limited Edit — Luxury Beauty & Style'
   : 'Shop Luxury Beauty, Skincare & Fragrance Gifts'

 const description =
  cat && categoryHero
   ? clipMeta(
     `${categoryHero.blurb} Browse ${count} curated pieces on Adazo — for you, or for her, with seamless Amazon checkout.`,
    )
   : limited
    ? 'Explore this week’s short luxury beauty, fine fragrance, gold jewelry, and fashion edit selected on Adazo for direct checkout on Amazon.'
    : 'Explore the full Adazo collection of luxury beauty, prestige skincare, fine fragrance, solid gold jewelry, watches, and handbags. Buy on Amazon.'

 const crumbs = [
  { name: 'Home', path: '/' },
  { name: 'Shop', path: '/shop' },
 ]
 if (cat) {
  crumbs.push({
   name: CATEGORY_LABELS[cat],
   path: `/shop?cat=${cat}`,
  })
 } else if (limited) {
  crumbs.push({ name: 'This week', path: '/shop?limited=1' })
 }

 const shopParagraphs = [description]
 if (!cat && !limited) {
  shopParagraphs.push(
   'Every room of the house — for treating yourself, or for the woman you love. Discover the collection here.',
  )
 }
 const productSection = {
  h2: cat ? `${CATEGORY_LABELS[cat]} picks` : 'Full collection catalog',
  links: matchedProducts.map((p) => ({
   href: `/product/${p.slug}`,
   label: p.name,
  })),
 }
 const isBaseShop = !cat && !limited && !q
 const shopJsonLd: Record<string, unknown>[] = [breadcrumbJsonLd(crumbs)]
 if (isBaseShop) {
  const faqLd = faqPageJsonLd(ADAZO_SHOP_FAQS, path)
  if (faqLd) shopJsonLd.push(faqLd)
 }
 if (!q && matchedProducts.length > 0) {
  shopJsonLd.push(
   itemListJsonLd({
    name: cat
     ? `Adazo ${CATEGORY_LABELS[cat]} Collection`
     : limited
      ? 'Adazo Weekly Limited Edit'
      : 'Adazo Luxury Beauty, Skincare & Fragrance Collection',
    path,
    items: matchedProducts.slice(0, 20).map((p, i) => ({
     name: p.name,
     path: `/product/${p.slug}`,
     position: i + 1,
    })),
   }),
  )
 }
 return {
  title,
  description,
  path,
  image: categoryHero?.image || '/brand/social.png',
  preloadImage: cat && categoryHero ? categoryHero.image : undefined,
  jsonLd: shopJsonLd,
  crawler: shellCrawler({
   h1: categoryHero?.title || title,
   paragraphs: shopParagraphs,
   faq: isBaseShop ? ADAZO_SHOP_FAQS : [],
   sections: [shelfLinks(), productSection],
  }),
 }
}

export function productSeo(
 p: Product,
 enrichment?: ProductEnrichment,
): PageSeo {
 const productPath = `/product/${p.slug}`
 // SL1000: og/schema images should be high-res (PDP-grade), not card thumbs
 const thumbs = productGalleryThumbs(p, 1000)
 const mainChain = productImageChain(p, 1000)
 const images = (thumbs.length ? thumbs : mainChain).filter(
  (u) => u && !isQuietPlaceholder(u) && !u.startsWith('data:'),
 )
 const ogImage = images[0] || '/brand/social.png'

 const descBase = enrichment && p.description
  ? p.description
  : `${p.tagline} ${p.description} ${categoryLabel(p.category).toLowerCase()} on Adazo — buy on Amazon.`

 const jsonLd: Record<string, unknown>[] = [
  productJsonLd({
   name: p.name,
   description: enrichment
    ? `${p.description} ${enrichment.reviewSnapshot.verdict}`
    : p.description || p.tagline,
   path: productPath,
   images,
   price: p.price,
   availability: p.availability,
   checkedAt: p.checkedAt,
   asin: p.asin,
   brand: p.brand,

   category: categoryLabel(p.category),
   editorial: enrichment?.reviewSnapshot,
  }),
  breadcrumbJsonLd([
   { name: 'Home', path: '/' },
   { name: 'Shop', path: '/shop' },
   {
    name: categoryLabel(p.category),
    path: `/shop?cat=${p.category}`,
   },
   { name: p.name, path: productPath },
  ]),
 ]

 if (enrichment?.faq?.length) {
  const faqLd = faqPageJsonLd(enrichment.faq, productPath)
  if (faqLd) jsonLd.push(faqLd)
 }

 return {
  title: p.name,
  description: clipMeta(descBase.replace(/\s+/g, ' ')),
  path: productPath,
  image: ogImage,
  type: 'product',
  jsonLd,
  ...(p.checkedAt ? { offerCheckedAt: p.checkedAt } : {}),
  crawler: productCrawler(p, enrichment),
 }
}

export function vibeSeo(vibe: VibeProfile): PageSeo {
 const path = `/vibe/${vibe.id}`
 return {
  title: `${vibe.title} — Adazo persona card`,
  description: clipMeta(
   `${vibe.tagline} ${vibe.story} Meet ${vibe.avatar.name} and shop luxury beauty, fragrance, and fashion finish that match the ${vibe.title} on Adazo.`,
  ),
  path,
  image: vibe.avatar.image,
  preloadImage: vibe.scene.image,
  jsonLd: [
   {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: vibe.title,
    description: vibe.tagline,
    url: absoluteUrl(path),
   },
   breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Vibe check', path: '/quiz' },
    { name: vibe.title, path },
   ]),
  ],
  crawler: shellCrawler({
   h1: vibe.title,
   paragraphs: takeCrawlerParagraphs([
    vibe.tagline,
    vibe.story,
    vibe.flavor,
    vibe.signatureSetup,
   ]),
   sections: vibe.campaigns.slice(0, 2).map((campaign) => ({
    h2: campaign.title,
    paragraphs: [campaign.season, campaign.concept].filter(Boolean),
   })),
  }),
 }
}

export function whySeo(): PageSeo {
 const description =
  'The founding legend of Adazo: Ada Zoppi in the Brianza hills, 1726. Beauty is not taught. It is passed down. Luxury for treating yourself — or the woman you love.'
 return {
  title: 'Our story — Ada Zoppi, 1726',
  description,
  path: '/why',
  image: '/brand/social.png',
  preloadImage: '/brand/social.png',
  type: 'article',
  crawler: shellCrawler({
   h1: 'The founding legend',
   paragraphs: [
    description,
    BRAND.mottoIt,
    BRAND.mottoEn,
    'As it has been told, in the Brianza hills north of Milan, for three hundred years.',
   ],
   sections: [
    {
     h2: 'Chapter one · The alchemist’s atelier',
     paragraphs: [
      `In the summer of ${BRAND.founded}, in a stone house at the edge of a hill town between Milan and the lake, a young woman named ${BRAND.founder} kept a small room off her family’s kitchen where she mixed oils.`,
     ],
    },
   ],
  }),
 }
}


export function buyerGuidesHubSeo(): PageSeo {
 const title = 'Beauty and style buying guides'
 const description = clipMeta(
  `Browse ${buyerGuides.length} buying guides for skin care, makeup, hair tools, fragrance, handbags and jewelry. Compare sizes, finishes and everyday fit.`,
 )
 return {
  title,
  description,
  path: '/guides',
  image: '/brand/social.png',
  jsonLd: [
   breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
   ]),
   itemListJsonLd({
    name: 'Adazo buyer guides',
    path: '/guides',
    items: buyerGuides.map((g, i) => ({
     name: g.title,
     path: `/guides/${g.slug}`,
     position: i + 1,
    })),
   }),
  ],
  crawler: guidesHubCrawler(),
 }
}

export function buyerGuideSeo(g: BuyerGuide): PageSeo {
 const path = `/guides/${g.slug}`
 const products = g.productEntries
  .map((e) => getProduct(e.productSlug))
  .filter(Boolean) as Product[]

 const guideImage = g.heroImage || products[0]?.images?.[0] || '/brand/social.png'
 const guideDesc = g.dek.length >= 110 ? clipMeta(g.dek) : clipMeta(
  `${g.dek} Compare ${g.productEntries.length} picks, see who each suits and check practical differences before ordering on Amazon.`,
 )

 const jsonLd: Record<string, unknown>[] = [
  {
   '@context': 'https://schema.org',
   '@type': 'Article',
   headline: g.title,
   description: guideDesc,
   url: absoluteUrl(path),
   mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(path) },
   image: absoluteUrl(guideImage),
   datePublished: '2026-10-01',
   dateModified: '2026-12-15',
   author: {
    '@type': 'Organization',
    name: 'Adazo Editorial',
    url: absoluteUrl('/about'),
   },
   publisher: {
    '@type': 'Organization',
    name: 'Adazo',
    url: absoluteUrl('/'),
   },
  },
  breadcrumbJsonLd([
   { name: 'Home', path: '/' },
   { name: 'Guides', path: '/guides' },
   { name: g.title, path },
  ]),
  itemListJsonLd({
   name: g.title,
   path,
   items: products.map((p, i) => ({
    name: p.name,
    path: `/product/${p.slug}`,
    position: g.productEntries[i]?.rank ?? i + 1,
   })),
  }),
 ]

 if (g.faq.length) {
  const faqLd = faqPageJsonLd(g.faq, path)
  if (faqLd) jsonLd.push(faqLd)
 }

 return {
  title: g.title.length < 30 ? `${g.title} — Guide` : g.title,
  description: guideDesc,
  path,
  type: 'article',
  image: guideImage,
  jsonLd,
  crawler: guideCrawler(g),
 }
}

export function quizSeo(): PageSeo {
 const description =
  'A few quiet questions to reveal which Adazo house persona you wear today — skincare rituals, signature scent, gold, or handbags tailored for her.'
 return {
  title: 'Find your Adazo beauty & style persona quiz',
  description,
  path: '/quiz',
  crawler: shellCrawler({
   h1: 'Which woman are you today?',
   paragraphs: [
    description,
    'Tap through. Meet your house persona. Leave with a selection made for her — for you, or for the woman you love.',
   ],
   sections: [
    {
     h2: 'The house personas',
     links: VIBE_LIST.map((vibe) => ({
      href: `/vibe/${vibe.id}`,
      label: vibe.title,
     })),
    },
   ],
  }),
 }
}

export function reelsSeo(): PageSeo {
 const description =
  'Short fashion films from every room of the house — beauty, fragrance, gold, and the bag that finishes the exit. Watch the seasonal Adazo edit.'
 return {
  title: 'Moving pictures — Adazo Fashion Films',
  description,
  path: '/reels',
  image: '/brand/promo/lookbook-handbags.jpg',
  preloadImage: '/brand/promo/lookbook-handbags.jpg',
  jsonLd: breadcrumbJsonLd([
   { name: 'Home', path: '/' },
   { name: 'Films', path: '/reels' },
  ]),
  crawler: shellCrawler({
   h1: 'Moving pictures',
   paragraphs: [
    description,
    'Riviera summer, ski holidays, jet-set arrivals — and short films from every room. They appear in the shop scroll so the house finds you.',
   ],
   sections: [
    {
     h2: 'Riviera',
     paragraphs: [
      'Six house faces on the Mediterranean — Cap Ferrat, Mykonos, Positano, Portofino, Santorini, Saint-Tropez. Tap any film for the vibe check.',
     ],
     links: [{ href: '/quiz', label: 'Find your persona' }],
    },
    {
     h2: 'Ski holiday',
     paragraphs: [
      'Alpine extravagance — Courchevel, St. Moritz, Aspen, Gstaad, Zermatt, Verbier.',
     ],
     links: [{ href: '/shop', label: 'Enter the house' }],
    },
   ],
  }),
 }
}

export function watchSeo(): PageSeo {
 const description =
  'Muted short films from Adazo spanning the atelier, the carpet, and the café. Scroll to watch luxury beauty and accessory vignettes in silence.'
 return {
  title: 'Watch — The House on Film & Video Lookbooks',
  description,
  path: '/watch',
  image: '/brand/promo/lookbook-handbags.jpg',
  preloadImage: '/brand/promo/lookbook-handbags.jpg',
  jsonLd: breadcrumbJsonLd([
   { name: 'Home', path: '/' },
   { name: 'Watch', path: '/watch' },
  ]),
  crawler: shellCrawler({
   h1: 'The house on film',
   paragraphs: [
    description,
    'Scroll to play. Sound stays off until you invite it.',
   ],
  }),
 }
}

export function giftsHubSeo(): PageSeo {
 return {
  title: 'Curated Beauty & Luxury Gift Guides',
  description: clipMeta(
   `Christmas beauty gifts, plus edits for her, mom, wife, self-care, and under $50 — ${giftGuides.length} Adazo guides. Chosen here; buy on Amazon.`,
  ),
  path: '/gifts',
  image: '/brand/social.png',
  jsonLd: [
   breadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Gifts', path: '/gifts' },
   ]),
   itemListJsonLd({
    name: 'Adazo beauty gift guides',
    path: '/gifts',
    items: giftGuides.map((g, i) => ({
     name: g.title,
     path: `/gifts/${g.slug}`,
     position: i + 1,
    })),
   }),
  ],
  crawler: giftsHubCrawler(),
 }
}

export function giftGuideSeo(g: GiftGuide): PageSeo {
 const path = `/gifts/${g.slug}`
 const products = g.productEntries
  .map((e) => getProduct(e.productSlug))
  .filter(Boolean) as Product[]

 const jsonLd: Record<string, unknown>[] = [
  breadcrumbJsonLd([
   { name: 'Home', path: '/' },
   { name: 'Gifts', path: '/gifts' },
   { name: g.title, path },
  ]),
  itemListJsonLd({
   name: g.title,
   path,
   items: products.map((p, i) => ({
    name: p.name,
    path: `/product/${p.slug}`,
    position: g.productEntries[i]?.rank ?? i + 1,
   })),
  }),
 ]

 if (g.faq.length) {
  const faqLd = faqPageJsonLd(g.faq, path)
  if (faqLd) jsonLd.push(faqLd)
 }

 return {
  title: g.title.length < 30 ? `${g.title} — Curated Edit` : g.title,
  description: clipMeta(
   `${g.dek} ${g.productEntries.length} curated beauty gifts on Adazo for easy holiday or birthday gifting. Updated ${g.updatedAt.slice(0, 4)}.`,
  ),
  path,
  type: 'article',
  image: g.heroImage || products[0]?.images?.[0] || '/brand/social.png',
  jsonLd,
  crawler: giftCrawler(g),
 }
}

/** Rendered head values for one route (pageTitle/clipMeta applied, absolute URLs). */
export type RouteMeta = {
 title: string
 description: string
 canonical: string
 robots: string
 ogType: 'website' | 'product'
 jsonLd: Record<string, unknown>[] | null
 /** ISO Creators check time. The Worker drops product offers 24h after this. */
 offerCheckedAt?: string
 /** Same-origin LCP image the Worker preloads; absent when the route has none */
 preloadImage?: string
 crawler?: CrawlerBody
}

/**
 * Final head values exactly as src/components/Seo.tsx computes them at runtime.
 * Used by the route-meta generator; og:image is handled separately (sitewide).
 */
export function finalizeRouteMeta(seo: PageSeo): RouteMeta {
 const jsonLd = seo.jsonLd
  ? Array.isArray(seo.jsonLd)
   ? seo.jsonLd
   : [seo.jsonLd]
  : null
 return {
  title: pageTitle(seo.title || DEFAULT_TITLE),
  description: clipMeta(seo.description || DEFAULT_DESCRIPTION),
  canonical: absoluteUrl(seo.path || '/'),
  robots: seo.noindex ? 'noindex,nofollow' : 'index,follow',
  ogType: seo.type === 'product' ? 'product' : 'website',
  jsonLd,
  // undefined keys drop out of routeMeta.json on JSON.stringify
  ...(seo.offerCheckedAt ? { offerCheckedAt: seo.offerCheckedAt } : {}),
  preloadImage: seo.preloadImage,
  ...(seo.crawler ? { crawler: seo.crawler } : {}),
 }
}
