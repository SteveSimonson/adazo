import { useEffect, useState } from 'react'
import { fresh, OFFER_LIFETIME, type Offer } from './liveOffer'

export function useOffer(slug?: string, asin?: string) {
  const [record, setRecord] = useState<Offer>()
  useEffect(() => {
    if (!slug || !asin) return
    let active = true
    let loading = false
    let timer: number | undefined
    let expiry: number | undefined
    const controller = new AbortController()
    async function load() {
      if (loading || !active) return
      loading = true
      try {
        const response = await fetch('/api/offer/' + encodeURIComponent(slug!), {
          cache: 'no-store', credentials: 'omit', signal: controller.signal,
        })
        if (!response.ok) throw new Error('Unavailable')
        const data = await response.json() as Offer | undefined
        if (!active) return
        window.clearTimeout(expiry)
        const now = Date.now()
        if (fresh(data, asin!, now)) {
          setRecord(data)
          expiry = window.setTimeout(() => setRecord(undefined), Date.parse(data.checkedAt) + OFFER_LIFETIME - now)
        } else setRecord(undefined)
      } catch {
        if (active) setRecord(undefined)
      } finally {
        loading = false
        if (active) timer = window.setTimeout(load, 15 * 60 * 1000)
      }
    }
    void load()
    const resume = () => {
      if (document.visibilityState === 'visible') {
        setRecord(old => fresh(old, asin) ? old : undefined)
        window.clearTimeout(timer)
        void load()
      }
    }
    document.addEventListener('visibilitychange', resume)
    return () => {
      active = false
      controller.abort()
      window.clearTimeout(expiry)
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [slug, asin])
  return asin && fresh(record, asin) ? record : undefined
}
