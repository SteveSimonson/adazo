/**
 * Optional rich media attached to specific products by slug or ASIN.
 * Kept separate from weekly BSR generation so imports do not wipe videos.
 */
import type { Product } from './types'

type MediaOverlay = Pick<
  Product,
  'featureVideo' | 'featureVideoPoster' | 'featureVideoCaption'
>

/** Keyed by ASIN (preferred) or slug */
export const productMediaByAsin: Record<string, MediaOverlay> = {
  B09J5HRNTM: {
    featureVideo: '/fieldnotes/sky-high.mp4',
    featureVideoPoster: '/fieldnotes/sky-high.webp',
    featureVideoCaption: 'Look for Washable on the tube and Cosmic Black on the shade label. To compare formulas, apply equal coats and check both the tips and the lash line.',
  },
  B08TSYK56M: {
    featureVideo: '/fieldnotes/luco.mp4',
    featureVideoPoster: '/fieldnotes/luco.webp',
    featureVideoCaption: 'Measure the laptop inside its sleeve. Ask the seller for the clear zipper opening and close-ups of both handle joins to check for cracks or repairs.',
  },
}

export function withProductMedia(product: Product): Product {
  const byAsin = product.asin ? productMediaByAsin[product.asin] : undefined
  if (!byAsin) return product
  return { ...product, ...byAsin }
}
