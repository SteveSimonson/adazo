import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getProduct, shopProducts, categoryLabel } from '../data/catalog'
import { comparisons } from '../data/comparisons'
import { getProductEnrichment } from '../data/productEnrichments'
import { Seo } from '../components/Seo'
import { shoppingSeo } from '../lib/shoppingSeo'

const field = 'w-full min-w-0 rounded-xl border border-line bg-card px-3 py-3 text-sm text-ink'
const card = 'rounded-2xl border border-line bg-card p-5'
const link = 'font-semibold text-bamboo underline underline-offset-4'
const categories = [...new Set(shopProducts.map(p => p.category))]
  .filter(cat => shopProducts.filter(p => p.category === cat).length > 1)

function Compare() {
  const { hash } = useLocation()
  const pair = comparisons.find((_, i) => hash === '#pair-' + i) ?? comparisons[0]
  const [category, setCategory] = useState(getProduct(pair.slugs[0])!.category)
  const [selection, setSelection] = useState(pair.slugs)
  const match = comparisons.find(item => item.slugs.every(slug => selection.includes(slug)))
  const options = shopProducts.filter(p => p.category === category || selection.includes(p.slug))
  return <section className="my-8">
    <label className="block max-w-sm">Browse a category
      <select className={field} value={category} onChange={e => {
        const next = categories.find(c => c === e.target.value)!
        setCategory(next)
        setSelection(shopProducts.filter(p => p.category === next).slice(0,2).map(p => p.slug))
      }}>
        {categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
      </select>
    </label>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
      {selection.map((slug, i) => {
        const product = getProduct(slug)!
        const review = getProductEnrichment(slug)?.reviewSnapshot
        return <article className={card + ' min-w-0'} key={i}>
          <label>Product {i + 1}
            <select className={field} value={slug} onChange={e =>
              setSelection(selection.map((s,j) => j === i ? e.target.value : s))}>
              {options.map(p => <option key={p.slug} value={p.slug}
                disabled={selection[1-i] === p.slug}>{p.name}</option>)}
            </select>
          </label>
          <h2 className="font-display text-2xl my-3">{product.name}</h2>
          <p>{review?.verdict ?? product.description}</p>
          {review && <p className="my-4"><strong>Consider </strong>{review.caveats[0]}</p>}
          <Link className={link} to={'/product/' + slug}>View details</Link>
        </article>
      })}
    </div>
    {match && <div className="mt-4 rounded-2xl bg-paper-2 p-5">
      <h2 className="font-display text-2xl">{match.title}</h2>
      {match.faq.map(item => <div key={item.q} className="mt-3"><h3 className="font-semibold">{item.q}</h3><p>{item.a}</p></div>)}
    </div>}
  </section>
}

export function ShoppingPage({ answers = false }: { answers?: boolean }) {
  const { key } = useLocation()
  const [text, setText] = useState('')
  const seo = shoppingSeo(answers)
  const matches = comparisons.map((pair,i) => ({...pair,i})).filter(pair =>
    [pair.title, ...pair.slugs.map(slug => getProduct(slug)?.name), ...pair.faq.flatMap(f => [f.q,f.a])].join(' ').toLowerCase().includes(text.trim().toLowerCase()))
  return <div className="mx-auto max-w-5xl px-4 py-14">
    <Seo {...seo} />
    <h1 className="font-display text-4xl sm:text-6xl">{seo.title}</h1>
    <p className="mt-3 max-w-2xl">{seo.description}</p>
    <p className="my-4 text-sm text-muted">Adazo editorial selections based on catalog details and product instructions. Check the exact version and current price with the seller.</p>
    {!answers && <Compare key={key} />}
    <label>Search by product or question
      <input className={field} type="search" placeholder="Try mascara or hair oil" value={text} onChange={e => setText(e.target.value)} />
    </label>
    <p className="mt-3 text-sm text-muted" aria-live="polite">{matches.length} of {comparisons.length} comparisons</p>
    {!matches.length && <p role="status">No match. Try a shorter name or clear your search.</p>}
    <div className="grid gap-4 mt-6 sm:grid-cols-2">
      {matches.map(({title,slugs,faq,i,slug}) => <article className={card + ' scroll-mt-32'} id={'choice-' + i} key={title}>
        <h2 className="font-display text-2xl">{title}</h2>
        {(answers ? faq : faq.slice(0,1)).map(({q,a}) => <div key={q} className="my-4"><h3 className="font-semibold">{q}</h3><p>{a}</p></div>)}
        <Link className={link + ' block my-3'} to={'/compare/' + slug}>Compare this pair</Link>
        {!answers &&
          slugs.map(slug => <Link className={link + ' block mt-2'} key={slug} to={'/product/' + slug}>{getProduct(slug)!.name}</Link>)}
      </article>)}
    </div>
  </div>
}
