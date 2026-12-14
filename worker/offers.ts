import { ASSOCIATE_TAG } from '../src/lib/associateTag.ts'
import { fresh, OFFER_LIFETIME, type Offer } from '../src/lib/liveOffer.ts'

type Store = {
  get(key: string, type: 'json'): Promise<Record<string, Offer> | null>
  put(key: string, value: string, options: {expirationTtl: number}): Promise<void>
}
export type OfferEnv = {
  OFFERS?: Store
  AMAZON_CREATORS_CREDENTIAL_ID?: string
  AMAZON_CREATORS_CREDENTIAL_SECRET?: string
  AMAZON_CREATORS_PARTNER_TAG?: string
}

type Listing = {
  availability?: {type?: string}
  type?: string
  isBuyBoxWinner?: boolean
  violatesMAP?: boolean
  violatesMap?: boolean
  price?: { money?: { amount?: number | string; currency?: string } }
}
type Item = {asin: string; offersV2?: {listings?: Listing[]}}
const key = 'us:v1'
const statusMap = new Map<string, Offer['availability']>([
  ['IN_STOCK','IN_STOCK'], ['INSTOCKSCARCE','IN_STOCK'],
  ['OUTOFSTOCK','OUT_OF_STOCK'], ['OUT_OF_STOCK','OUT_OF_STOCK'],
  ['UNAVAILABLE','OUT_OF_STOCK'], ['PREORDER','PREORDER'], ['BACKORDER','BACKORDER'],
])

export function parseOffer(item: Item, checkedAt: string): Offer | undefined {
  const listings = item.offersV2?.listings ?? []
  const listing = listings.find(l => l.isBuyBoxWinner === true) ??
    (listings.length === 1 ? listings[0] : undefined)
  const availability = statusMap.get(listing?.availability?.type ?? '')
  if (!listing || listing.type || !availability) return
  const money = listing.price?.money
  const amount = Number(money?.amount)
  const offer: Offer = { asin: item.asin, checkedAt, availability }
  if ((listing.violatesMAP ?? listing.violatesMap) === false && availability !== 'OUT_OF_STOCK' &&
      money?.currency === 'USD' && amount > 0 && Number.isFinite(amount)) {
    offer.price = amount
  }
  return offer
}

export function configured(env: OfferEnv) {
  return Boolean(env.OFFERS && env.AMAZON_CREATORS_CREDENTIAL_ID && env.AMAZON_CREATORS_CREDENTIAL_SECRET)
}

export async function refresh(env: OfferEnv, catalog: string[], send = fetch,
  pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))) {
  if (!configured(env) || !env.OFFERS) throw new Error('Amazon Creators US 3.1 credentials or offer store missing')
  const ids = [...new Set(catalog.filter(id => /^[A-Z0-9]{10}$/.test(id)))]
  if (!ids.length) throw new Error('No ASINs in catalog')
  const auth = await send('https://api.amazon.com/auth/o2/token', {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(15000),
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({grant_type:'client_credentials',scope:'creatorsapi::default',
      client_id:env.AMAZON_CREATORS_CREDENTIAL_ID,client_secret:env.AMAZON_CREATORS_CREDENTIAL_SECRET}),
  })
  if (!auth.ok) throw new Error('Amazon authorization HTTP ' + auth.status)
  const {access_token} = await auth.json() as {access_token?: string}
  if (!access_token) throw new Error('No Creators token')
  const output: Record<string, Offer> = {}
  const start = Date.now()
  for (let offset = 0; offset < ids.length; offset += 10) {
    const itemIds = ids.slice(offset,offset+10)
    const marketplace = 'www.amazon.com'
    for (let attempt = 0; attempt < 3; attempt++) {
      if (offset || attempt) await pause(attempt ? 2000 * attempt : 1100)
      const checkedAt = new Date().toISOString()
      const response = await send('https://creatorsapi.amazon/catalog/v1/getItems',{
        method:'POST', redirect:'error', signal:AbortSignal.timeout(15000),
        headers:{Authorization:'Bearer ' + access_token,'Content-Type':'application/json','x-marketplace':marketplace},
        body: JSON.stringify({itemIds,itemIdType:'ASIN',marketplace,
          partnerTag:env.AMAZON_CREATORS_PARTNER_TAG || ASSOCIATE_TAG,
          resources:['offersV2.listings.availability','offersV2.listings.isBuyBoxWinner','offersV2.listings.price','offersV2.listings.type']}),
      })
      if (!response.ok) {
        await response.body?.cancel()
        if (attempt < 2 && (response.status === 429 || response.status >= 500)) continue
        throw new Error('Amazon catalog HTTP ' + response.status)
      }
      const result = await response.json() as {itemsResult?: {items?: Item[]}; errors?: unknown[]}
      if (!result.itemsResult && !result.errors?.length) throw new Error('Unexpected Creators response')
      for (const item of result.itemsResult?.items ?? []) {
        if (!itemIds.includes(item.asin)) continue
        const offer = parseOffer(item,checkedAt)
        if (offer) output[item.asin] = offer
      }
      break
    }
  }
  // Only publish a completed run. Missing products get the direct Amazon fallback.
  const count = Object.keys(output).length
  if (!count) throw new Error('No usable offers returned')
  const expirationTtl = Math.floor((OFFER_LIFETIME - (Date.now()-start))/1000)
  if (expirationTtl < 60) throw new Error('Refresh exceeded lifetime')
  await env.OFFERS.put(key,JSON.stringify(output),{expirationTtl})
  return {requested:ids.length, availableRecords:count, priced:Object.values(output).filter(o=>o.price).length}
}

export async function lookup(env: OfferEnv, asin: string) {
  if (!configured(env)) return
  try {
    const data = await env.OFFERS?.get(key,'json')
    const record = data?.[asin]
    if (fresh(record,asin)) return record
  } catch {
    console.warn('Offer store unavailable')
  }
}
