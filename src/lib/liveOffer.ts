export const OFFER_LIFETIME = 4 * 60 * 60 * 1000
export const labels = {
  IN_STOCK: 'In stock',
  OUT_OF_STOCK: 'Out of stock',
  PREORDER: 'Preorder',
  BACKORDER: 'Backordered',
}
export type Offer = {
  asin: string
  checkedAt: string
  availability: keyof typeof labels
  price?: number
}

export function fresh(value: Offer | undefined, asin: string, now = Date.now()): value is Offer {
  if (!value || value.asin !== asin || !Object.hasOwn(labels, value.availability)) return false
  const age = now - Date.parse(value.checkedAt)
  return age >= 0 && age < OFFER_LIFETIME &&
    (value.price === undefined || (Number.isFinite(value.price) && value.price > 0))
}
