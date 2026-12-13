import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from '../lib/analytics'

export function PageMetrics() {
  const { pathname } = useLocation()
  useEffect(() => { trackPageView() }, [pathname])
  return null
}
