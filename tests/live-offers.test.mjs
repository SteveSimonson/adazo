import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { refresh, lookup, parseOffer } from '../worker/offers.ts'
import { fresh, OFFER_LIFETIME } from '../src/lib/liveOffer.ts'

const routes = JSON.parse(readFileSync('worker/generated/routeMeta.json','utf8')).routes
const asins = Object.values(routes).flatMap(meta => (meta.jsonLd || []).filter(x => x['@type']==='Product').map(x => x.sku))
const asin = asins[0]
const time = new Date().toISOString()
const standard = {availability:{type:'IN_STOCK'},price:{money:{amount:19.99,currency:'USD'}},violatesMAP:false}
const sample = (asin, ...listings) => ({asin,offersV2:{listings}})
const parse = overrides => parseOffer(sample(asin,{...standard,...overrides}),time)
const pause = async () => {}
const env = {AMAZON_CREATORS_CREDENTIAL_ID:'fixture',AMAZON_CREATORS_CREDENTIAL_SECRET:'fixture'}
test('unknown, restricted, ambiguous and special offers never supply an ordinary price',()=>{
  assert.equal(parse({}).price,19.99)
  for (const invalid of [{violatesMAP:true},{violatesMAP:undefined},{type:'SUBSCRIBEAND_SAVE'},{type:'LIGHTNING_DEAL'},
    {availability:{type:'OUTOFSTOCK'}},{availability:{type:'UNKNOWN'}},{price:{money:{amount:20,currency:'CAD'}}},
    {price:{money:{amount:0,currency:'USD'}}}]) assert.equal(parse(invalid)?.price,undefined)
  assert.equal(parseOffer(sample(asin,standard,standard),time),undefined)
  assert.equal(parse({availability:{type:'OUTOFSTOCK'}}).availability,'OUT_OF_STOCK')
})
test('expire old offers, reject incorrect ASINs and future timestamps',async()=>{
  const now=Date.parse(time)
  const offer=parse({})
  assert.ok(fresh(offer,asin,now))
  assert.ok(!fresh(offer,asin,now+OFFER_LIFETIME))
  assert.ok(!fresh(offer,'OTHER',now))
  assert.ok(!fresh(offer,asin,now-10))
  assert.equal(await lookup({},asin),undefined)
  assert.equal(await lookup({...env,OFFERS:{get:async()=>({[asin]:{...offer,checkedAt:'2020-01-01'}})}},asin),undefined)
})
test('refresh every catalog ID in batches, recover from throttling and publish a single expiring snapshot',async()=>{
  const writes=[], ids=[]
  const OFFERS={put:async(...args)=>writes.push(args),get:async()=>JSON.parse(writes[0][1])}
  let throttled=false
  const send=async(url,options)=>{
    if(url==='https://api.amazon.com/auth/o2/token') return Response.json({access_token:'fake-bearer'})
    if(!throttled){throttled=true;return new Response(null,{status:429})}
    assert.equal(url,'https://creatorsapi.amazon/catalog/v1/getItems')
    const {itemIds}=JSON.parse(options.body)
    assert.ok(itemIds.length<=10)
    ids.push(...itemIds)
    return Response.json({itemsResult:{items:itemIds.map(id=>sample(id,standard))}})
  }
  assert.ok(asins.length>=141)
  const result=await refresh({...env,OFFERS},[...asins,asin],send,pause)
  assert.deepEqual(ids,[...new Set(asins)])
  assert.equal(result.priced,ids.length)
  assert.equal(writes.length,1)
  assert.ok(writes[0][2].expirationTtl<=14400)
  assert.ok(!writes[0][1].includes('fake-bearer'))
  assert.equal((await lookup({...env,OFFERS},asin)).price,19.99)
})
test('missing credentials, empty results and interrupted runs do not overwrite the cache',async()=>{
  let writes=0
  const OFFERS={put:async()=>{writes++}}
  await assert.rejects(refresh({OFFERS},asins),/credentials/)
  for(const error of [true,false]){
    let n=0
    await assert.rejects(refresh({...env,OFFERS},asins,async()=>{
      if(++n===1)return Response.json({access_token:'token'})
      if(error && n===2)return Response.json({itemsResult:{items:[sample(asin,standard)]}})
      return error?new Response(null,{status:403}):Response.json({itemsResult:{items:[]}})
    },pause),/HTTP 403|No usable offers/)
  }
  assert.equal(writes,0)
})
test('static product pages contain no hard-coded dollar offers or build-time Offer records',()=>{
  for(const [path,meta] of Object.entries(routes)){
    if(!path.startsWith('/product/')) continue
    assert.ok(!meta.jsonLd.some(b=>b.offers),path)
    assert.doesNotMatch(JSON.stringify(meta.crawler).replaceAll('Beauty Gifts Under $50 by Routine and Recipient',''),/\$[0-9]|\bprice hint\b/i,path)
  }
})
