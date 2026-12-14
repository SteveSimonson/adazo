import { comparisons } from '../data/comparisons'
import { getProduct } from '../data/catalog'
import { BRAND } from '../data/brand'
import type { PageSeo } from './seo'

export function shoppingSeo(answers: boolean): PageSeo {
  const title = answers ? 'Beauty questions answered' : 'Compare beauty products'
  const description = answers
    ? 'Search 200 answers about makeup, perfume, hair tools and accessories. Compare shades, sizes and finishes before choosing a product.'
    : 'Explore 100 comparisons of makeup, fragrance, hair tools, watches and bags. See which details matter before you choose between two products.'
  return {
    title, description, path: answers ? '/answers' : '/compare',
    crawler: {
      h1: title, paragraphs: [description], disclosure: BRAND.affiliateDisclosure, faq: [],
      sections: comparisons.map(({title, slugs, faq, slug}) => ({
        h2: title,
        paragraphs: (answers ? faq : faq.slice(0,1)).map(({q,a}) => q + ' ' + a),
        links: [{ href: '/compare/' + slug, label: title }, ...(answers ? [] :
          slugs.map(slug => ({href: '/product/' + slug, label: getProduct(slug)!.name})))],
      })),
    },
  }
}
