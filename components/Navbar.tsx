'use client'

// components/Navbar.tsx
//
// REDESIGN (6 Nov 2026)
//  • Dropdowns open on hover AND on click/keyboard (a real <button> with
//    aria-expanded). Before, they only opened on mouse hover, so keyboard
//    and touch-laptop users could not reach anything inside them.
//  • Escape closes an open menu and returns focus to its button.
//  • Services is a small mega-menu with one-line descriptions.
//  • Header tightens once you scroll. Flat bar, no blur.
//  • Mobile menu is grouped into collapsible sections instead of one long
//    list, with the phone number and CTA pinned at the bottom.
//  • Fixed: "Insurance cover types" pointed at /insurance, duplicating the
//    Insurance link (and its React key). It now goes to the cover-type pages.

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, Zap, Shield, Recycle, Wifi, Briefcase, Phone, ArrowRight, type LucideIcon } from 'lucide-react'
import { SITE } from '../app/lib/site'
import { hasCaseStudies } from '../app/lib/case-studies'

type Item = { name: string; path: string; desc?: string; icon?: LucideIcon }
type Group = { name: string; path: string; items: Item[]; mega?: boolean }

const NAV: Group[] = [
  {
    name: 'Services',
    path: '/services/',
    mega: true,
    items: [
      { name: 'Business energy', path: '/energy/', desc: 'Gas and electricity from 30+ suppliers', icon: Zap },
      { name: 'Business insurance', path: '/insurance/', desc: 'Liability, contents, cyber and more', icon: Shield },
      { name: 'Waste collection', path: '/waste/', desc: 'Right-sized bins and lifts', icon: Recycle },
      { name: 'Business broadband', path: '/broadband/', desc: 'Fibre and leased lines', icon: Wifi },
      { name: 'By trade', path: '/trades/', desc: 'Advice for your type of business', icon: Briefcase },
    ],
  },
  {
    name: 'Resources',
    path: '/blog/',
    items: [
      { name: 'Guides', path: '/blog/' },
      // Shown only once a consented story exists; until then /case-studies/ is a 404.
      ...(hasCaseStudies() ? [{ name: 'Case studies', path: '/case-studies/' }] : []),
      { name: 'Energy suppliers', path: '/energy/suppliers/' },
      { name: 'Insurance cover types', path: '/insurance/public-liability-insurance/' },
      { name: 'Bin sizes', path: '/waste/bins/' },
      { name: 'Waste cost calculator', path: '/waste/bin-cost-calculator/' },
      { name: 'Leased line calculator', path: '/broadband/leased-line-cost-calculator/' },
      { name: 'Contract end date checker', path: '/energy/contract-end-date-checker/' },
    ],
  },
  {
    name: 'Company',
    path: '/about/',
    items: [
      { name: 'About us', path: '/about/' },
      { name: 'Where we work', path: '/locations/' },
      { name: 'Partner programme', path: '/partner/' },
      { name: 'Careers', path: '/careers/' },
      { name: 'Contact', path: '/contact/' },
    ],
  },
]

const norm = (p: string) => (p.endsWith('/') ? p : `${p}/`)

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [mobileGroup, setMobileGroup] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname() || '/'
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const isActive = (path: string) => norm(pathname) === norm(path)
  const groupActive = (g: Group) => isActive(g.path) || g.items.some(i => isActive(i.path))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close everything on route change.
  useEffect(() => {
    setMobileOpen(false)
    setOpen(null)
  }, [pathname])

  // Outside click and Escape.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(null)
        setMobileOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (open) {
        document.getElementById(`nav-btn-${open}`)?.focus()
        setOpen(null)
      }
      setMobileOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const enter = (name: string) => { clearTimeout(closeTimer.current); setOpen(name) }
  const leave = () => { closeTimer.current = setTimeout(() => setOpen(null), 160) }
  const toggleMobile = useCallback(() => setMobileOpen(v => !v), [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:left-3 focus:top-3 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 bg-brand`}
      >
        <div
          className={`mx-auto flex max-w-site items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8 transition-[height] duration-300 ${
            scrolled ? 'h-[64px] lg:h-[70px]' : 'h-[68px] lg:h-[80px]'
          }`}
        >
          <Link href="/" className="min-w-0 shrink" aria-label="mybusinessdeals home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo1-436.webp"
              srcSet="/logo1-305.webp 305w, /logo1-436.webp 436w"
              sizes="(min-width: 1024px) 218px, 175px"
              alt="mybusinessdeals"
              width={436}
              height={80}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full max-w-[175px] lg:h-9 lg:w-auto lg:max-w-none"
            />
          </Link>

          {/* Desktop */}
          <nav className="hidden flex-1 items-center justify-center gap-1 lg:flex" aria-label="Main">
            {NAV.map(g => {
              const isOpen = open === g.name
              const active = groupActive(g)
              return (
                <div key={g.name} className="relative" onMouseEnter={() => enter(g.name)} onMouseLeave={leave}>
                  <button
                    id={`nav-btn-${g.name}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`nav-menu-${g.name}`}
                    onClick={() => setOpen(isOpen ? null : g.name)}
                    className={`flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${
                      active || isOpen ? 'bg-white/15 text-white' : 'text-white/85 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {g.name}
                    <ChevronDown size={15} aria-hidden="true" className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <div
                    id={`nav-menu-${g.name}`}
                    className={`absolute left-1/2 top-full pt-3 -translate-x-1/2 transition-[opacity,transform,visibility] duration-200 ${
                      isOpen ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-1'
                    }`}
                  >
                    {/* taste-skill-ignore: a dropdown menu genuinely floats over the page */}
                    <div className={`overflow-hidden rounded-3xl bg-white p-2 text-ink shadow-[0_30px_60px_-20px_rgba(0,20,60,0.45)] ring-1 ring-black/5 ${g.mega ? 'w-[560px]' : 'w-[280px]'}`}>
                      <ul className={g.mega ? 'grid grid-cols-2 gap-1' : 'space-y-0.5'}>
                        {g.items.map(item => {
                          const Icon = item.icon
                          const on = isActive(item.path)
                          return (
                            <li key={item.path + item.name}>
                              <Link
                                href={item.path}
                                aria-current={on ? 'page' : undefined}
                                className={`flex items-start gap-3 rounded-2xl px-3.5 py-3 transition-colors ${
                                  on ? 'bg-brand-soft text-brand' : 'hover:bg-paper'
                                }`}
                              >
                                {Icon && (
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                                    <Icon size={18} aria-hidden="true" />
                                  </span>
                                )}
                                <span>
                                  <span className="block text-[15px] font-semibold">{item.name}</span>
                                  {item.desc && <span className="mt-0.5 block text-[13px] text-ink-subtle">{item.desc}</span>}
                                </span>
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                      {g.mega && (
                        <Link
                          href={g.path}
                          className="mt-2 flex items-center justify-between rounded-2xl bg-paper px-4 py-3 text-sm font-bold text-brand hover:bg-brand-soft"
                        >
                          Compare all services <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <a
              href={`tel:${SITE.phoneE164}`}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-[15px] font-semibold text-white/90 hover:text-white xl:flex"
            >
              <Phone size={16} aria-hidden="true" /> {SITE.phone}
            </a>
            <Link href="/contact/" className="btn-primary hidden whitespace-nowrap px-4 py-2.5 text-sm min-[360px]:inline-flex lg:px-5 lg:py-3">
              Get a quote
            </Link>
            <button
              type="button"
              onClick={toggleMobile}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <span className="relative block h-3.5 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-0.5 w-5 rounded bg-white transition-[top,transform] duration-300 ${mobileOpen ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-white transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 h-0.5 w-5 rounded bg-white transition-[top,transform] duration-300 ${mobileOpen ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile */}
        <div
          id="mobile-menu"
          hidden={!mobileOpen}
          className="lg:hidden max-h-[calc(100dvh-64px)] overflow-y-auto bg-white"
        >
          <nav aria-label="Mobile" className="px-4 py-3">
            <Link href="/" className={`block rounded-xl px-4 py-3.5 text-base font-bold ${isActive('/') ? 'bg-brand-soft text-brand' : 'text-ink'}`}>
              Home
            </Link>
            {NAV.map(g => {
              const expanded = mobileGroup === g.name
              return (
                <div key={g.name}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileGroup(expanded ? null : g.name)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-bold text-ink"
                  >
                    {g.name}
                    <ChevronDown size={18} aria-hidden="true" className={`text-ink-subtle transition-transform ${expanded ? 'rotate-180' : ''}`} />
                  </button>
                  <ul hidden={!expanded} className="pb-2">
                    {g.items.map(item => (
                      <li key={item.path + item.name}>
                        <Link
                          href={item.path}
                          aria-current={isActive(item.path) ? 'page' : undefined}
                          className={`block rounded-xl px-6 py-3 text-[15px] ${
                            isActive(item.path) ? 'bg-brand-soft font-semibold text-brand' : 'text-ink-muted'
                          }`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
            <div className="mt-4 grid grid-cols-2 gap-2 bg-paper p-3">
              <a href={`tel:${SITE.phoneE164}`} className="btn-ghost py-3.5 text-sm">
                <Phone size={16} aria-hidden="true" /> Call us
              </a>
              <Link href="/contact/" className="btn-primary py-3.5 text-sm">Get a quote</Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
