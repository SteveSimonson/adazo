import { formatMoney } from '../data/catalog'
import { labels, type Offer } from '../lib/liveOffer'

export function AmazonOffer({ offer, href, onClick }: { offer?: Offer; href: string; onClick: () => void }) {
  return <div className="space-y-1">
    <a href={href} target="_blank" rel="noopener noreferrer sponsored" onClick={onClick}
      className="font-semibold text-bamboo underline underline-offset-4">
      {offer ? [offer.price && formatMoney(offer.price), labels[offer.availability], 'Amazon'].filter(Boolean).join(' · ') :
        'Check price and availability on Amazon'}
    </a>
    {offer && <div className="text-xs text-muted">
      Checked <time dateTime={offer.checkedAt}>{new Date(offer.checkedAt).toUTCString()}</time>.
      {' '}Price and availability can change. Amazon’s terms at checkout apply.
      {' '}<a className="underline" target="_blank" rel="noopener noreferrer" href="https://affiliate-program.amazon.com/help/operating/policies#:~:text=Product%20prices%20and%20availability%20are%20accurate">Details</a>
    </div>}
  </div>
}
