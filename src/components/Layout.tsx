import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { formatExpiry, isBlackFridaySeason, limitedTimeCopy } from '../data/catalog'
import { VIBE_LIST, vibePath } from '../data/vibes'
import { BRAND } from '../data/brand'
import { GlobalSeo } from './Seo'

/** Lean primary nav — categories live on /shop, not the header. */
const primaryNav = [
  { to: '/shop', label: 'Shop', match: (path: string) => path === '/shop' || path.startsWith('/shop') || path.startsWith('/product/') },
  { to: '/guides', label: 'Guides', match: (path: string) => path.startsWith('/guides') },
  { to: '/gifts', label: 'Gifts', match: (path: string) => path.startsWith('/gifts') },
  { to: '/quiz', label: 'Vibe', match: (path: string) => path.startsWith('/quiz') || path.startsWith('/vibe/') },
  { to: '/watch', label: 'Watch', match: (path: string) => path.startsWith('/watch') || path.startsWith('/reels') },
] as const

function navClass(active: boolean) {
  return `px-3.5 py-2 rounded-full text-[13px] font-semibold transition whitespace-nowrap ${
    active
      ? 'bg-ink text-paper'
      : 'text-ink-soft hover:bg-paper-2 hover:text-ink'
  }`
}

export function Layout() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const drop = limitedTimeCopy()
  const until = formatExpiry(drop.expiresAt ?? undefined)
  const onShop = pathname === '/shop' || pathname.startsWith('/shop')
  const limitedMode = onShop && searchParams.get('limited') === '1'
  // When already filtering to this week, offer escape — not another trap door
  const weekCta = !drop.active
    ? isBlackFridaySeason()
      ? { to: '/gifts/black-friday', label: 'Black Friday', primary: true as const }
      : { to: '/shop', label: 'The house', primary: true as const }
    : limitedMode
      ? { to: '/shop', label: 'Full collection', primary: false as const }
      : { to: '/shop?limited=1', label: 'This week', primary: true as const }

  return (
    <div className="min-h-screen flex flex-col">
      <GlobalSeo />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:text-sm focus:font-bold"
      >
        Skip to main content
      </a>
      {drop.active && limitedMode ? (
        <div className="bg-[#9a3412] text-white text-center text-[11px] sm:text-xs py-2.5 px-4 font-medium tracking-wide overflow-hidden min-w-0">
          <span className="block overflow-hidden min-w-0 truncate">
            <span className="font-semibold">Filter on · This week only</span>
            {drop.count > 0 ? ` · ${drop.count} pieces` : ''}
            <span className="text-white/75"> · not the full house</span>
            {' · '}
            <Link
              to="/shop"
              className="font-bold underline underline-offset-2 hover:text-gold"
            >
              Show full collection
            </Link>
          </span>
        </div>
      ) : drop.active ? (
        <div className="bg-moss text-paper text-center text-[11px] sm:text-xs py-2.5 px-4 font-medium tracking-wide overflow-hidden min-w-0">
          <Link
            to="/shop?limited=1"
            className="block overflow-hidden min-w-0 truncate hover:underline underline-offset-2"
          >
            <span className="font-semibold text-gold">This week’s selection</span>
            {drop.count > 0 ? ` · ${drop.count} pieces` : ''}
            {until ? ` · Until ${until}` : ''}
            <span className="text-paper/70">
              {' '}
              · {BRAND.mottoEn}
            </span>
          </Link>
        </div>
      ) : isBlackFridaySeason() ? (
        <div className="bg-moss text-paper text-center text-[11px] sm:text-xs py-2.5 px-4 font-medium tracking-wide overflow-hidden min-w-0">
          <Link
            to="/gifts/black-friday"
            className="block overflow-hidden min-w-0 truncate hover:underline underline-offset-2"
          >
            <span className="font-semibold text-gold">Black Friday edit</span>
            <span className="text-paper/70">
              {' '}
              · The house names the bottle · Amazon names the price
            </span>
          </Link>
        </div>
      ) : null}

      <header
        onKeyDown={(event) => {
          if (open && event.key === 'Escape' && !event.defaultPrevented && menuButton.current?.getClientRects().length) {
            setOpen(false)
            menuButton.current.focus()
          }
        }}
        className="@container sticky top-0 z-50 bg-paper/92 backdrop-blur-xl border-b border-line shadow-[0_1px_0_rgba(26,20,24,0.04)]">
        <div className="mx-auto max-w-7xl @max-[20rem]:gap-1 @max-[20rem]:px-2 px-4 @min-[40rem]:px-6 h-16 @min-[40rem]:h-[4.75rem] flex items-center justify-between gap-3 @min-[40rem]:gap-4">
          <Link
            to="/"
            className="group flex items-center shrink-0 py-1"
            aria-label="Adazo home"
          >
            <span className="font-display @max-[20rem]:text-[min(1.5rem,9cqi)] text-2xl @min-[40rem]:text-3xl font-semibold tracking-tight text-moss group-hover:text-bamboo-deep transition">
              Adazo
            </span>
          </Link>

          <nav
            className="hidden @min-[54rem]:flex items-center gap-0.5 flex-1 justify-center"
            aria-label="Primary"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={navClass(item.match(pathname))}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={weekCta.to}
              className={
                weekCta.primary
                  ? 'btn-primary !px-3.5 @min-[40rem]:!px-4 !py-2.5 text-xs @max-[20rem]:!hidden overflow-hidden min-w-0 truncate'
                  : 'inline-flex items-center justify-center rounded-full border-2 border-[#9a3412] text-[#9a3412] bg-white px-3.5 @min-[40rem]:px-4 py-2.5 text-xs font-bold hover:bg-[#fff7ed] transition @max-[20rem]:!hidden overflow-hidden min-w-0 truncate'
              }
            >
              {weekCta.label}
            </Link>
            <button
              type="button"
              className="@min-[54rem]:hidden p-2 rounded-full border border-line"
              aria-label={open ? 'Close menu' : 'Open menu'}
              ref={menuButton}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="@min-[54rem]:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line bg-paper px-4 py-4 space-y-1">
            {primaryNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`block px-3 py-2.5 rounded-xl font-semibold ${
                  item.match(pathname)
                    ? 'bg-ink text-paper'
                    : 'text-ink hover:bg-paper-2'
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to={weekCta.to}
              className={`block px-3 py-2.5 rounded-xl font-semibold ${
                limitedMode
                  ? 'bg-[#fff7ed] text-[#9a3412]'
                  : 'text-ink hover:bg-paper-2'
              }`}
              onClick={() => setOpen(false)}
            >
              {weekCta.label}
            </Link>
            <Link
              to="/reels"
              className="block px-3 py-2.5 rounded-xl font-semibold text-ink hover:bg-paper-2"
              onClick={() => setOpen(false)}
            >
              Films
            </Link>
            <Link
              to="/why"
              className="block px-3 py-2.5 rounded-xl font-semibold text-ink hover:bg-paper-2"
              onClick={() => setOpen(false)}
            >
              Our story
            </Link>
          </div>
        )}
      </header>

      <main id="main" tabIndex={-1} className="flex-1 scroll-mt-20">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-cream mt-auto pb-24 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-semibold text-moss">Adazo</p>
            <p className="text-sm text-ink-soft mt-3 leading-relaxed max-w-xs">
              {BRAND.footerBlurb}
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-bamboo">
              {BRAND.mark}
            </p>
          </div>
          <div>
            <p className="label-micro mb-3">The house</p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link to="/shop" className="hover:text-bamboo">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/guides" className="hover:text-bamboo">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/gifts" className="hover:text-bamboo">
                  Gifts
                </Link>
              </li>
              {drop.active ? (
              <li>
                <Link to="/shop?limited=1" className="hover:text-bamboo">
                  This week
                </Link>
              </li>
              ) : null}
              <li>
                <Link to="/quiz" className="hover:text-bamboo">
                  Your persona
                </Link>
              </li>
              <li>
                <Link to="/watch" className="hover:text-bamboo">
                  Watch
                </Link>
              </li>
              <li>
                <Link to="/reels" className="hover:text-bamboo">
                  Films
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label-micro mb-3">Personas</p>
            <ul className="space-y-2 text-sm font-medium">
              {VIBE_LIST.map((v) => (
                <li key={v.id}>
                  <Link to={vibePath(v.id)} className="hover:text-bamboo">
                    {v.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-micro mb-3">About</p>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link to="/about" className="hover:text-bamboo">
                  About
                </Link>
              </li>
              <li>
                <Link to="/why" className="hover:text-bamboo">
                  Our story
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-bamboo">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-bamboo">
                  Terms
                </Link>
              </li>
            </ul>
            <p className="text-xs text-muted mt-6 leading-relaxed">
              {BRAND.affiliateDisclosure} Some product content comes from Amazon. Amazon provides it as is and may change or remove it at any time.
            </p>
          </div>
        </div>
        <div className="border-t border-line py-4 text-center text-xs text-muted">
          © {new Date().getFullYear()} Adazo · Since {BRAND.founded} · adazo.com
          {' · '}
          <Link to="/about" className="underline hover:text-ink">
            About
          </Link>
          {' · '}
          <Link to="/privacy" className="underline hover:text-ink">
            Privacy
          </Link>
          {' · '}
          <Link to="/terms" className="underline hover:text-ink">
            Terms
          </Link>
        </div>
      </footer>
    </div>
  )
}
