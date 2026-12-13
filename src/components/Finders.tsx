import { useState } from 'react'
import { Link } from 'react-router-dom'
import { giftGuides, RECIPIENT_LABELS, BUDGET_LABELS } from '../data/giftGuides'
import { getProduct } from '../data/catalog'

const field = 'block mt-2 w-full rounded-xl border border-line bg-card p-3 text-ink'
const link = 'text-bamboo font-semibold underline underline-offset-4'
const scents = [
  ['Lavender and orange blossom', 'ysl-libre-eau-de-parfum', 'Libre pairs an aromatic lavender opening with orange blossom.'],
  ['Soft, fruity floral', 'chanel-chance-eau-tendre', 'Try the eau de toilette for a gentler fruit and flower profile.'],
  ['Plum and vanilla', 'sol-de-janeiro-sol-de-janeiro-cheirosa-40', 'Cheirosa 40 brings jasmine to sweet amber plum and vanilla.'],
  ['Warm sandalwood', 'sol-de-janeiro-brazilian-crush-body-mist', 'Cheirosa 59 pairs sandalwood with vanilla orchid.'],
  ['Full, sweet flowers', 'viktor-rolf-flowerbomb', 'Flowerbomb suits a preference for a dense, sweet floral perfume.'],
]

export function Finders() {
  const [person, setPerson] = useState('friend')
  const [budget, setBudget] = useState('under-50')
  const [scent, setScent] = useState(scents[0])
  const picks = new Map<string, {title: string; reason: string}>()
  for (const guide of giftGuides) {
    if (guide.slug === 'black-friday' || !guide.recipientIds.some(id => id === person)) continue
    for (const entry of guide.productEntries) {
      if (entry.priceBand === budget && !picks.has(entry.productSlug)) {
        picks.set(entry.productSlug, {title: guide.title, reason: entry.giftWhy})
      }
    }
  }
  return <section className="grid gap-6 mb-12 md:grid-cols-2 scroll-mt-32" id="finders">
    <div>
      <h2 className="font-display text-3xl">Beauty gift finder</h2>
      <div className="flex flex-wrap gap-3 my-4">
        <label>Recipient<select className={field} value={person} onChange={e => setPerson(e.target.value)}>
          {Object.entries(RECIPIENT_LABELS).filter(([id]) => giftGuides.some(g => g.recipientIds.some(r => r === id))).map(([id,name]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
        <label>Budget<select className={field} value={budget} onChange={e => setBudget(e.target.value)}>
          {Object.entries(BUDGET_LABELS).map(([id,name]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
      </div>
      <p className="text-sm text-muted">Estimated price bands. Check the selected size and price before buying.</p>
      <div aria-live="polite">
        {Array.from(picks).slice(0,3).map(([slug, pick]) =>
          <details key={slug} className="mt-3">
            <summary className="font-semibold cursor-pointer">{getProduct(slug)?.name}</summary>
            <p className="my-2">{pick.reason}</p>
            <Link className={link} to={'/product/' + slug}>View gift</Link>
          </details>)}
        {!picks.size && <p>No picks in this range. Try another budget.</p>}
      </div>
    </div>
    <div>
      <h2 className="font-display text-3xl mb-4">Find my fragrance</h2>
      <label>Favorite notes<select className={field} value={scent[1]} onChange={e => setScent(scents.find(s => s[1] === e.target.value)!)}>
        {scents.map(([label,slug]) => <option key={slug} value={slug}>{label}</option>)}
      </select></label>
      <div className="mt-5" aria-live="polite">
        <Link className={link} to={'/product/' + scent[1]}>{getProduct(scent[1])!.name}</Link>
        <p className="mt-2">{scent[2]}</p>
      </div>
    </div>
  </section>
}
