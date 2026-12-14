import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { measure } from '../worker/measurement.ts'
import { comparisons } from '../src/data/comparisons.ts'

const {routes} = JSON.parse(readFileSync('worker/generated/routeMeta.json','utf8'))
test('all comparison choices resolve and editorial answers are unique', () => {
  assert.equal(comparisons.length,100)
  assert.equal(new Set(comparisons.flatMap(p => p.faq.map(item => item.q))).size,200)
  assert.equal(new Set(comparisons.map(p => [...p.slugs].sort().join('|'))).size,100)
  assert.ok(comparisons.every(p => p.faq.length === 2 && p.faq.every(f => f.a && f.q)))
  for (const {slugs} of comparisons) {
    assert.equal(new Set(slugs).size,2)
    for (const slug of slugs) assert.ok(routes['/product/'+slug],slug)
  }
  for (const path of ['/answers','/compare']) assert.equal(routes[path].crawler.sections.length,100)
})
test('product editorial evidence and links survive in HTML metadata', () => {
  const products = Object.entries(routes).filter(([path]) => path.startsWith('/product/'))
  assert.ok(products.length >= 141)
  for (const [path,meta] of products) {
    const product = meta.jsonLd.find(block => block['@type']==='Product')
    assert.equal(product.review.reviewBody,meta.crawler.paragraphs[0],path)
    assert.ok(product.review.negativeNotes.itemListElement.length >= 2)
    assert.doesNotMatch(JSON.stringify(meta.crawler),/do not invent|tagline begins|cuts off|cut off|cut-off word|then stops/i)
    for (const section of meta.crawler.sections ?? []) {
      for (const link of section.links) assert.ok(routes[link.href],link.href)
    }
  }
  assert.ok(routes['/product/laneige-lip-sleeping-mask'].crawler.sections[0].links.some(l => l.href==='/guides/lip-treatment-not-sticky'))
})
test('count only approved events and known paths without personal fields', async () => {
  const points=[]
  const run = async (fields,headers={}) => {
    const body=JSON.stringify({event:'amazon_click',path:'/shop',product:'laneige-lip-sleeping-mask',...fields})
    const request=new Request('https://adazo.com/api/measure',{method:'POST',body,headers:{
      Origin:'https://adazo.com','Content-Type':'application/json','Content-Length':String(body.length),...headers}})
    return (await measure(request,routes,{writeDataPoint:p=>points.push(p)})).status
  }
  assert.equal(await run({email:'ignored',source:'secret@example.org',placement:'private'}),204)
  assert.equal(await run({path:'/shop?q=private'}),400)
  assert.equal(await run({event:'quiz_answer'}),400)
  assert.equal(await run({product:'unknown'}),400)
  assert.equal(await run({}, {Origin:'https://example.org'}),403)
  assert.equal(await run({}, {'Sec-GPC':'1'}),204)
  assert.deepEqual(points,[{indexes:['amazon_click'],blobs:['amazon_click','/shop','laneige-lip-sleeping-mask','unknown',''],doubles:[1]}])
})

import { trafficSource, placement } from '../src/lib/traffic.ts'
test('referrers and button locations reduce to bounded categories', () => {
  assert.equal(trafficSource('https://chatgpt.com/c/private?query=redacted', 'https://adazo.com'),'chatgpt')
  assert.equal(trafficSource('https://chatgpt.com.other.example/', 'https://adazo.com'),'other')
  assert.equal(trafficSource('', 'https://adazo.com'),'unknown')
  assert.equal(placement('buyer_guide_abc'), 'buyer_guide')
  assert.equal(placement('product_card:private'), 'product_card')
  assert.equal(placement('https://unknown.invalid'), '')
})

test('all published buying guides have sitemap, product links and distinct summaries', () => {
  const guides = Object.keys(routes).filter(path => path.startsWith('/guides/'))
  const xml = readFileSync('public/sitemap.xml','utf8')
  assert.equal(guides.length,50)
  assert.equal(new Set(guides.map(path => routes[path].description)).size,50)
  for (const path of guides) {
    assert.ok(xml.includes('https://adazo.com'+path+'</loc>'),path)
    const picks = routes[path].crawler.sections[0].links
    assert.ok(picks.length >= 2, path)
    for (const pick of picks) assert.ok(routes[pick.href],pick.href)
  }
})
