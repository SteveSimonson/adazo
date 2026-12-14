import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Compass } from 'lucide-react'
import { CATEGORY_LABELS, getProduct } from '../data/catalog'
import { buyerGuides } from '../data/buyerGuides'
import { Seo } from '../components/Seo'
import { buyerGuidesHubSeo } from '../lib/seoData'

export function BuyerGuidesHubPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const categories = [...new Set(buyerGuides.map(g => g.category))]
  const matches = buyerGuides.filter(g => (!category || g.category === category) &&
    [g.title, g.dek, g.primaryQuery, ...g.productEntries.map(p => getProduct(p.productSlug)?.name)]
      .join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return (
    <div className="pb-24">
      <Seo {...buyerGuidesHubSeo()} />
      <section className="relative border-b border-line bg-paper-2 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="w-full h-full object-cover opacity-45"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/92 to-paper/55" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20">
          <p className="label-micro mb-3 inline-flex items-center gap-1.5 text-bamboo">
            <Compass className="size-3.5" /> Buyer guides
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold max-w-2xl text-balance leading-[1.05]">
            Beauty and style buying guides
          </h1>
          <p className="mt-4 text-lg text-ink-soft max-w-xl">
            Compare mascara finishes, hair tools, fragrance and accessories. Start with a product you know or a question you want answered.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <input type="search" value={query} onChange={e => setQuery(e.target.value)}
              aria-label="Search buying guides" placeholder="Try Sky High, Luco or fine hair"
              className="min-w-0 flex-1 bg-card border border-line rounded-xl px-4 py-3" />
            <select aria-label="Filter guides by category" value={category} onChange={e => setCategory(e.target.value)}
              className="bg-card border border-line rounded-xl px-4 py-3">
              <option value="">All categories</option>
              {categories.map(c => <option value={c} key={c}>{CATEGORY_LABELS[c]}</option>)}
            </select>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="mb-8">
          <p className="label-micro mb-1">Browse by routine</p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">
            {matches.length} {matches.length === 1 ? 'guide' : 'guides'}
          </h2>
        </div>
        {!matches.length && <button className="font-semibold underline" onClick={() => { setCategory(''); setQuery('') }}>Clear filters and see all guides</button>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {matches.map((g, i) => (
            <Link
              key={g.slug}
              to={`/guides/${g.slug}`}
              className="group rounded-2xl border border-line bg-card overflow-hidden flex flex-col hover:border-bamboo/35 transition shadow-[0_4px_24px_-16px_rgba(0,0,0,0.12)]"
            >
              <div className="aspect-[16/10] bg-paper-2 border-b border-line relative overflow-hidden">
                {g.heroImage ? (
                  <img
                    src={g.heroImage}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full gap-2 p-4 bg-white justify-center">
                    {g.productEntries.slice(0, 2).map(entry => {
                      const image = getProduct(entry.productSlug)?.images?.[0]
                      return image ? <img key={entry.productSlug} src={image} alt="" loading="lazy"
                        className="w-2/5 h-full object-contain" /> : null
                    })}
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-paper/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-[0.16em] text-bamboo bg-paper/80 px-2 py-1 rounded">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-bamboo">
                  {CATEGORY_LABELS[g.category] || g.category}
                  {g.readMinutes ? ` · ${g.readMinutes} min` : ''}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold group-hover:text-bamboo transition leading-snug">
                  {g.title}
                </h3>
                <p className="mt-2 text-sm text-ink-soft line-clamp-3 flex-1 leading-relaxed">
                  {g.dek}
                </p>
                <p className="mt-3 text-[11px] text-muted">
                  {g.productEntries.length} picks ·{' '}
                  <span className="inline-flex items-center gap-1 group-hover:text-bamboo">
                    Read <ArrowRight className="size-3" />
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted max-w-2xl">
          Looking for a present? Browse our{' '}
          <Link to="/gifts" className="text-bamboo font-semibold hover:underline">
            gift guides
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
