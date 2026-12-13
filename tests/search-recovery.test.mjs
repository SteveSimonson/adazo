import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { measure } from '../worker/measurement.ts'
import { comparisons } from '../src/data/comparisons.ts'

const {routes} = JSON.parse(readFileSync('worker/generated/routeMeta.json','utf8'))
test('all comparison choices resolve and editorial answers are unique', () => {
  assert.equal(comparisons.length,25)
  assert.equal(new Set(comparisons.flatMap(p => p.faq.map(item => item.q))).size,50)
  for (const {slugs} of comparisons) {
    assert.equal(new Set(slugs).size,2)
    for (const slug of slugs) assert.ok(routes['/product/'+slug],slug)
  }
  for (const path of ['/answers','/compare']) assert.equal(routes[path].crawler.sections.length,25)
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
  assert.equal(await run({email:'ignored'}),204)
  assert.equal(await run({path:'/shop?q=private'}),400)
  assert.equal(await run({event:'quiz_answer'}),400)
  assert.equal(await run({product:'unknown'}),400)
  assert.equal(await run({}, {Origin:'https://example.org'}),403)
  assert.equal(await run({}, {'Sec-GPC':'1'}),204)
  assert.deepEqual(points,[{indexes:['amazon_click'],blobs:['amazon_click','/shop','laneige-lip-sleeping-mask'],doubles:[1]}])
})
