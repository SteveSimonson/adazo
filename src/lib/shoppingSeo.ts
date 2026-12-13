import { comparisons } from '../data/comparisons'
import { getProduct } from '../data/catalog'
import { BRAND } from '../data/brand'
import type { PageSeo } from './seo'

export function shoppingSeo(answers: boolean): PageSeo {
  const title = answers ? 'Beauty questions answered' : 'Compare beauty products'
  const description = answers
    ? 'Search practical answers about lip finishes, hair tools, makeup and fragrance. Follow each answer to compare the two products.'
    : 'Compare two products from the same shelf. See where each fits, what to skip and which details to check before ordering.'
  return {
    title, description, path: answers ? '/answers' : '/compare',
    crawler: {
      h1: title, paragraphs: [description], disclosure: BRAND.affiliateDisclosure, faq: [],
      sections: comparisons.map(({title, slugs, faq}, i) => ({
        h2: title,
        paragraphs: (answers ? faq : faq.slice(0,1)).map(({q,a}) => q + ' ' + a),
        links: answers ? [{ href: '/compare#pair-' + i, label: title }] :
          slugs.map(slug => ({href: '/product/' + slug, label: getProduct(slug)!.name})),
      })),
    },
  }
}
