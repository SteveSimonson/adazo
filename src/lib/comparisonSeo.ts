import { getProduct } from '../data/catalog'
import { getProductEnrichment } from '../data/productEnrichments'
import { buyerGuidesForProduct } from '../data/buyerGuides'
import type { comparisons } from '../data/comparisons'
import { BRAND } from '../data/brand'
import { breadcrumbJsonLd, clipMeta, faqPageJsonLd, type PageSeo } from './seo'

export function comparisonSeo(pair: typeof comparisons[number]): PageSeo {
  const path = '/compare/' + pair.slug
  const { q, a } = pair.faq[0]
  const guides = [...new Set(pair.slugs.flatMap(s => buyerGuidesForProduct(s)))]
  const sections = pair.slugs.map(slug => {
    const p = getProduct(slug)!
    const review = getProductEnrichment(slug)!.reviewSnapshot
    return {
      h2: p.name,
      paragraphs: [review.verdict, 'Best for — ' + review.bestFor[0], 'Skip if — ' + review.skipIf[0]],
      links: [{href: '/product/' + slug, label: 'Read the full product guide'}],
    }
  })
  return {
    title: pair.title.length < 22 ? pair.title + ' compared' : pair.title,
    path, description: clipMeta([q, a, pair.faq[1].q, pair.faq[1].a].join(' ')),
    jsonLd: [breadcrumbJsonLd([{name:'Adazo',path:'/'},{name:'Compare',path:'/compare'},{name:pair.title,path}]), faqPageJsonLd(pair.faq, path)!],
    crawler: {
      h1: pair.title, paragraphs: [q,a], faq: pair.faq.slice(1), disclosure: BRAND.affiliateDisclosure,
      sections: [...sections, {h2:'Further reading', paragraphs:[], links:[
        ...guides.map(g => ({href:'/guides/'+g.slug,label:g.title})),
        {href:'/compare',label:'Compare other products'}, {href:'/about',label:'How Adazo makes editorial selections'},
      ]}],
    },
  }
}
