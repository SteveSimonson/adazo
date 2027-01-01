import { createElement } from 'react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  Clock3,
  ExternalLink,
} from 'lucide-react'
import {
  categoryLabel,
  formatExpiry,
  showLimitedPlacement,
  getProduct,
  productGalleryThumbs,
  productImageChain,
  similarProducts,
  youMayAlsoLike,
} from '../data/catalog'
import { ProductGrid } from '../components/ProductGrid'
import { ProductEnrichmentSections } from '../components/ProductEnrichment'
import { AffiliateNote } from '../components/AffiliateNote'
import { useOffer } from '../lib/useOffer'
import { AmazonOffer } from '../components/AmazonOffer'
import { Seo } from '../components/Seo'
import { getProductEnrichment } from '../data/productEnrichments'
import { comparisons } from '../data/comparisons'
import { buyerGuidesForProduct } from '../data/buyerGuides'
import { guidesForProduct } from '../data/giftGuides'
import { affiliateUrl } from '../lib/amazon'
import { trackAmazonClick, trackViewItem } from '../lib/analytics'
import { isQuietPlaceholder } from '../lib/productImages'
import { productSeo } from '../lib/seoData'

export function ProductPage() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined
  /** Main viewer walks full fallback chain; thumbs only use known-good listing photos */
  const [mainSrc, setMainSrc] = useState<string>('')
  const [chainIdx, setChainIdx] = useState(0)
  const [failedThumbs, setFailedThumbs] = useState<Set<string>>(() => new Set())

  const productId = product?.id
  const productName = product?.name
  const productCategory = product?.category
  const offer = useOffer(slug, product?.asin)
  const productAsin = product?.asin
  const productLimited = product?.limitedTime

  // SL1000: the main viewer renders up to ~686px CSS (retina headroom); thumb
  // clicks load the same URL into the viewer, so the strip shares the size.
  const mainChain = product ? productImageChain(product, 1000) : []
  const thumbs = product
    ? productGalleryThumbs(product, 1000).filter((u) => !failedThumbs.has(u))
    : []

  useEffect(() => {
    if (!productId || !productName || !productCategory) return
    trackViewItem({
      id: productId,
      name: productName,
      category: productCategory,
      asin: productAsin,
      limitedTime: productLimited,
    })
  }, [
    productId,
    productName,
    productCategory,
    productAsin,
    productLimited,
  ])

  // Reset gallery when product changes
  useEffect(() => {
    if (!productId) return
    const p = getProduct(slug || '')
    if (!p) return
    const chain = productImageChain(p, 1000)
    setMainSrc(chain[0] || '')
    setChainIdx(0)
    setFailedThumbs(new Set())
  }, [productId, slug])

  if (!product) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <Seo
          title="Product not found"
          description="This piece is no longer in the house selection."
          path={`/product/${slug || ''}`}
          noindex
        />
        <h1 className="font-display text-3xl font-semibold">Not found</h1>
        <Link to="/shop" className="text-bamboo font-semibold mt-4 inline-block">
          Back to shop
        </Link>
      </div>
    )
  }

  // Local alias so nested handlers keep the narrowed product type
  const p = product
  const enrichment = getProductEnrichment(p.slug)
  const onBuyerGuides = buyerGuidesForProduct(p.slug)
  const onGiftGuides = guidesForProduct(p.slug)
  const pairs = comparisons.map((pair, index) => ({...pair, index}))
    .filter(pair => pair.slugs.includes(product.slug)).slice(0, 3)
  const shopUrl = affiliateUrl({
    asin: p.asin,
    searchKeywords: p.searchKeywords,
    name: p.name,
  })
  const similar = similarProducts(p, 4)
  const alsoLike = youMayAlsoLike(p, 4)
  const main = mainSrc || mainChain[0] || ''
  const until = formatExpiry(p.expiresAt)

  function onAmazonClick(location: string) {
    trackAmazonClick({
      id: p.id,
      name: p.name,
      category: p.category,
      price: offer?.price,
      asin: p.asin,
      location,
    })
  }

  return (
    <div className="pb-28">
      <Seo {...productSeo({ ...p, price: offer?.price, availability: offer?.availability, checkedAt: offer?.checkedAt }, enrichment)} />
      {shopUrl && <aside aria-label="Mobile shopping" className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <a className="btn-amazon !w-full !py-3 text-sm" href={shopUrl} target="_blank" rel="noopener noreferrer sponsored"
          onClick={() => onAmazonClick('mobile_sticky')}>
          <span className="truncate">{product.name}</span><span className="shrink-0">on Amazon ↗</span>
        </a>
        <AffiliateNote className="text-center" />
      </aside>}
      {/* Breadcrumb */}
      <div className="border-b border-line bg-card">
        <nav aria-label="Breadcrumb" className="[&>a]:min-w-[44px] [&>a]:focus-visible:outline-2 [&>a]:focus-visible:outline-offset-2 [&>a]:inline-flex [&>a]:min-h-[44px] [&>a]:items-center mx-auto max-w-7xl px-4 sm:px-6 py-1 flex flex-wrap [&>a]:max-w-full [&>a]:flex-none items-center gap-x-2 gap-y-1 text-xs text-muted">
          <Link to="/" className="hover:text-bamboo-deep">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="hover:text-bamboo-deep">
            Shop
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/shop?cat=${product.category}`}
            className="hover:text-bamboo-deep"
          >
            {categoryLabel(product.category)}
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink-soft min-w-0 flex-[1_1_6rem] truncate">
            {product.name}
          </span>
        </nav>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft hover:text-bamboo-deep mb-2 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <ArrowLeft className="size-4" /> Back to shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-3">
            <div className="relative rounded-2xl overflow-hidden aspect-square product-well border border-line shadow-[0_2px_16px_-10px_rgba(18,26,18,0.10)]">
              {main ? (
                <img
                  key={main}
                  src={main}
                  alt={product.name}
                  className={`absolute inset-0 w-full h-full ${
                    isQuietPlaceholder(main)
                      ? 'object-cover'
                      : 'object-contain product-well p-6 sm:p-10'
                  }`}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    // Walk ASIN attempts / monogram; do not leave blank tiles
                    const nextIdx = chainIdx + 1
                    const next = mainChain[nextIdx]
                    if (next) {
                      setChainIdx(nextIdx)
                      setMainSrc(next)
                    }
                  }}
                />
              ) : null}
              {product.badge && (
                <span className="absolute top-4 left-4 rounded-full bg-moss text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5">
                  {product.badge}
                </span>
              )}
            </div>
            {/* Only reliable listing photos — never empty ASIN-guess boxes */}
            {thumbs.length > 1 && (
              <div role="group" aria-label="Product images" onKeyDown={navigateGallery} className="flex gap-2 overflow-x-auto pb-1">
                {thumbs.map((src, index) => (
                  <button
                    key={src}
                    aria-label={`View image ${index + 1} of ${thumbs.length}`}
                    aria-pressed={main === src}
                    type="button"
                    onClick={() => {
                      setMainSrc(src)
                      const idx = mainChain.indexOf(src)
                      setChainIdx(idx >= 0 ? idx : 0)
                    }}
                    className={`relative shrink-0 size-20 sm:size-24 rounded-xl overflow-hidden border-2 transition product-well ${
                      main === src
                        ? 'border-bamboo'
                        : 'border-line hover:border-bamboo/30'
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      className="absolute inset-0 w-full h-full object-contain product-well p-1.5"
                      referrerPolicy="no-referrer"
                      onError={() => {
                        setFailedThumbs((prev) => new Set(prev).add(src))
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {product.featureVideo && (
              <div className="mt-2 rounded-2xl overflow-hidden border border-line bg-ink shadow-sm">
                <div className="relative aspect-[4/3] bg-ink">
                  <video
                    className="absolute inset-0 w-full h-full object-cover"
                    src={product.featureVideo}
                    poster={product.featureVideoPoster}
                    muted
                    playsInline
                    preload="none"
                    controls
                    aria-label={`Illustrated shopping guide for ${product.name}`}
                  />
                </div>
                {product.featureVideoCaption && (
                  <p className="px-4 py-3 text-sm text-paper/90 leading-relaxed border-t border-white/10">
                    {product.featureVideoCaption}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Buy box */}
          <div className="lg:col-span-5 space-y-6">
            {showLimitedPlacement(product) && (
              <div className="rounded-2xl border border-[#fdba74] bg-[#fff7ed] px-4 py-3 flex gap-3">
                <Clock3 className="size-5 text-[#9a3412] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[#9a3412]">
                    This week only
                  </p>
                  <p className="text-sm text-[#9a3412]/90 mt-0.5">
                    Part of this week’s house selection
                    {product.source === 'amazon-bsr' &&
                    product.bsrRank != null &&
                    product.bsrCategory &&
                    !/editor limited edit/i.test(product.bsrCategory)
                      ? ` · #${product.bsrRank} in ${product.bsrCategory}`
                      : ''}
                    {until ? ` · Until ${until}` : ''}. Shop while it holds its
                    place.
                  </p>
                </div>
              </div>
            )}
            <div>
              <p className="label-micro mb-2">
                {product.collection} · {categoryLabel(product.category)}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                {product.name}
              </h1>
              {shopUrl && createElement('product-share', { key: product.slug })}
              {product.brand && (
                <p className="text-sm text-muted mt-2">
                  By <span className="font-semibold text-ink-soft">{product.brand}</span>
                </p>
              )}
            </div>

            {shopUrl ? <div>
              <AmazonOffer offer={offer} href={shopUrl} onClick={() => onAmazonClick('product_offer')} />
              <AffiliateNote />
            </div> : <p role="status" className="rounded-xl bg-paper-2 p-4">Purchase link paused. We could not confirm that the listing matches this product. <Link to="/shop?cat=sun-spf" className="underline">Compare other sunscreens</Link></p>}
            {enrichment && <div className="rounded-xl border border-line p-4 text-sm space-y-2">
              <p><strong>Best for </strong>{enrichment.reviewSnapshot.bestFor[0]}</p>
              <p><strong>Skip if </strong>{enrichment.reviewSnapshot.skipIf[0]}</p>
              <Link className="inline-block underline text-bamboo" to="/about">How Adazo evaluates products</Link>
            </div>}

            <p className="text-ink-soft leading-relaxed">{product.tagline}</p>
            <p className="text-sm text-ink-soft/90 leading-relaxed">
              {product.description}
            </p>

            <ul className="space-y-2.5 py-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check className="size-4 text-bamboo shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {pairs.length > 0 && <nav aria-label="Product comparisons" className="flex flex-col items-start gap-2 text-sm">
              {pairs.map(pair => <Link key={pair.index} className="font-semibold text-bamboo underline underline-offset-4"
                to={'/compare/' + pair.slug}>{pair.title}</Link>)}
            </nav>}
            {onBuyerGuides.length > 0 && (
              <div className="rounded-xl border border-line bg-card/80 px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted mb-2">
                  Compare in our buyer guides
                </p>
                <div className="flex flex-wrap gap-2">
                  {onBuyerGuides.map((g) => (
                    <Link
                      key={g.slug}
                      to={`/guides/${g.slug}`}
                      className="inline-flex items-center min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 rounded-full border border-bamboo/25 bg-bamboo/5 px-3 py-1 text-xs font-semibold text-bamboo-deep hover:border-bamboo/50 transition"
                    >
                      {g.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {onGiftGuides.length > 0 && (
              <div className="rounded-xl border border-line bg-card/80 px-4 py-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted mb-2">
                  Also on gift guides
                </p>
                <div className="flex flex-wrap gap-2">
                  {onGiftGuides.map((g) => (
                    <Link
                      key={g.slug}
                      to={`/gifts/${g.slug}`}
                      className="inline-flex items-center min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 rounded-full border border-bamboo/25 bg-bamboo/5 px-3 py-1 text-xs font-semibold text-bamboo-deep hover:border-bamboo/50 transition"
                    >
                      {g.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {shopUrl && <div className="flex flex-col gap-3 pt-1">
              <a
                href={shopUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="btn-amazon !w-full !py-4 text-base"
                onClick={() => onAmazonClick('product_page_primary')}
              >
                Buy on Amazon <ExternalLink className="size-4" />
              </a>
              <AffiliateNote />
            </div>}
          </div>
        </div>

        {/* Specs */}
        <section className="mt-16 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold mb-5">
              Product details
            </h2>
            <div className="rounded-2xl border border-line overflow-hidden bg-card">
              <table className="w-full text-sm">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr
                      key={`${s.label}-${i}`}
                      className={i % 2 === 0 ? 'bg-paper/60' : 'bg-card'}
                    >
                      <th className="text-left font-semibold text-ink-soft px-5 py-3.5 w-[40%] border-b border-line/60">
                        {s.label}
                      </th>
                      <td className="px-5 py-3.5 text-ink border-b border-line/60">
                        {s.value}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-paper/60">
                    <th className="text-left font-semibold text-ink-soft px-5 py-3.5">
                      Material note
                    </th>
                    <td className="px-5 py-3.5 text-ink-soft">
                      {product.material}. Always confirm the live Amazon listing
                      for current specifications.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold mb-5">
              Why this piece
            </h2>
            <div className="rounded-2xl border border-line bg-card p-6 space-y-4">
              <p className="text-sm text-ink-soft leading-relaxed">
                {enrichment
                  ? enrichment.reviewSnapshot.verdict
                  : 'Every Adazo product is selected for material quality, daily usability, and a finish that belongs in a considered home. We show you the details here—then you buy where fulfillment is fast and familiar: Amazon.'}
              </p>
              {shopUrl && <>
              <a
                href={shopUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="btn-primary !w-full"
                onClick={() => onAmazonClick('product_page_secondary')}
              >
                Continue to Amazon <ExternalLink className="size-4" />
              </a>
              <AffiliateNote />
              </>}
            </div>
          </div>
        </section>

        {enrichment ? (
          <ProductEnrichmentSections enrichment={enrichment} />
        ) : null}

        {enrichment && shopUrl ? (
          <div className="mt-12 rounded-2xl border border-bamboo/25 bg-bamboo/5 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                Ready when you are
              </p>
              <p className="text-sm text-ink-soft mt-1">
                Price and seller details live on Amazon. We brought the judgment.
              </p>
            </div>
            <div className="flex flex-col items-start sm:items-end shrink-0">
            <a
              href={shopUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="btn-amazon !py-3.5"
              onClick={() => onAmazonClick('product_page_after_enrichment')}
            >
              Buy on Amazon <ExternalLink className="size-4" />
            </a>
            <AffiliateNote className="sm:text-right" />
            </div>
          </div>
        ) : null}

        {/* Similar */}
        {similar.length > 0 && (
          <section className="mt-20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="label-micro mb-1">Similar items</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  More like this
                </h2>
              </div>
              <Link
                to={`/shop?cat=${product.category}`}
                className="text-sm font-semibold text-bamboo"
              >
                View category
              </Link>
            </div>
            <ProductGrid
              products={similar}
              listName="product_similar"
              excludeCategory={product.category}
              minGap={2}
              maxGap={5}
              maxInserts={2}
              compact
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            />
          </section>
        )}

        {/* You may also like */}
        {alsoLike.length > 0 && (
          <section className="mt-20 pt-16 border-t border-line">
            <div className="mb-8">
              <p className="label-micro mb-1">Complete the house</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                You may also like
              </h2>
            </div>
            <ProductGrid
              products={alsoLike}
              listName="product_also_like"
              excludeCategory={product.category}
              minGap={2}
              maxGap={5}
              maxInserts={2}
              compact
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
            />
          </section>
        )}
      </div>
    </div>
  )
}

function navigateGallery(event: import('react').KeyboardEvent<HTMLDivElement>) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (!(event.target instanceof HTMLButtonElement)) return
  const buttons = Array.from(event.currentTarget.querySelectorAll('button'))
  const index = buttons.indexOf(event.target)
  const count = buttons.length
  if (index < 0 || count < 2) return
  let next
  switch (event.key) {
    case 'ArrowRight': next = (index + 1) % count; break
    case 'ArrowLeft': next = (index + count - 1) % count; break
    case 'Home': next = 0; break
    case 'End': next = count - 1; break
    default: return
  }
  event.preventDefault()
  buttons[next].focus()
  buttons[next].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  buttons[next].click()
}
