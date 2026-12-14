import { Link, useParams } from 'react-router-dom'
import { comparisons } from '../data/comparisons'
import { Seo } from '../components/Seo'
import { comparisonSeo } from '../lib/comparisonSeo'

export function ComparisonPage() {
  const {slug} = useParams()
  const pair = comparisons.find(c => c.slug === slug)
  if (!pair) return <Link to="/compare">Comparison unavailable. Browse all comparisons</Link>
  const seo = comparisonSeo(pair)
  const body = seo.crawler!
  return <article className="mx-auto max-w-5xl px-5 py-12">
    <Seo {...seo} />
    <Link className="underline" to="/compare">All comparisons</Link>
    <h1 className="font-display text-4xl sm:text-6xl my-5">{body.h1}</h1>
    <p className="text-sm text-muted">By Adazo editorial · {body.disclosure}</p>
    <h2 className="mt-8 font-semibold">{pair.faq[0].q}</h2>
    <p className="mt-2 text-lg">{pair.faq[0].a}</p>
    <div className="grid gap-6 sm:grid-cols-2 my-8">
      {body.sections?.map((s,i) => <section key={s.h2} className={i===2 ? 'sm:col-span-2' : 'rounded-2xl border border-line bg-paper-2 p-6'}>
        <h2 className="font-display text-2xl">{s.h2}</h2>
        {s.paragraphs?.map(p => <p key={p} className="mt-4">{p}</p>)}
        {s.links?.map(l => <Link key={l.href} className="mt-4 block underline underline-offset-4 text-bamboo font-semibold" to={l.href}>{l.label}</Link>)}
      </section>)}
    </div>
    <h2 className="font-semibold">{pair.faq[1].q}</h2>
    <p className="mt-2">{pair.faq[1].a}</p>
  </article>
}
