'use client'

// components/Navbar.tsx
//
// FIXES
//  1. 
//     no nav, no footer, no sitemap. An orphaned page receives no internal
//     PageRank and will effectively never rank. Internal linking is the
//     cheapest SEO win you have.
//  2. CONTRAST BUGS — the "Get a Quote" button was bg-[#0057C2] sitting on a
//     bg-[#0057C2] header: an invisible primary CTA. Now amber, matching the
//     rest of the site's primary action colour.
//  3. Active nav state was bg-[#0057C2] on the same blue — also invisible.
//     Now an underline plus white text.
//  4. Link hover was text-[#1A1A2E] (dark navy) on blue — failed contrast.
//  5. Mobile hamburger bars were dark navy on blue — invisible. Now white.
//  6. Removed the no-op `scrolled` state (both branches set the same colour)
//     and its scroll listener.
//  7. <img> → next/image with explicit dimensions (CLS).
//  8. Added a skip-to-content link — accessibility, and it gives crawlers a
//     clean path to the main content.

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Energy', path: '/energy' },
  { name: 'Insurance', path: '/insurance' },
  { name: 'Waste', path: '/waste' },
  { name: 'Broadband', path: '/broadband' },
  { name: 'Partners', path: '/partner' },
  { name: 'About', path: '/about' },
]

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, { y: -70, duration: 0.6, ease: 'power3.out' })
    })
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const el = mobileMenuRef.current
    if (!el) return
    if (mobileOpen) {
      gsap.set(el, { display: 'block' })
      gsap.fromTo(el, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' })
    } else {
      gsap.to(el, {
        opacity: 0, y: -6, duration: 0.15, ease: 'power2.in',
        onComplete: () => gsap.set(el, { display: 'none' }),
      })
    }
  }, [mobileOpen])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
      }
    }
    if (mobileOpen) document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [mobileOpen])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const toggleMobile = useCallback(() => setMobileOpen(v => !v), [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-2 focus:left-2 focus:bg-white focus:text-[#1A1A2E] focus:px-4 focus:py-2 focus:rounded-md focus:font-bold"
      >
        Skip to content
      </a>

      <header ref={headerRef} className="w-full fixed top-0 z-50 bg-[#0057C2]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[80px] flex items-center justify-between">
          <Link href="/" className="shrink-0" aria-label="mybusinessdeals home">
            <Image
              src="/logo1.png"
              alt="mybusinessdeals"
              width={160}
              height={40}
              priority
              className="h-8 lg:h-10 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center" aria-label="Main">
            {navLinks.map(({ name, path }) => {
              const active = pathname === path
              return (
                <Link
                  key={name}
                  href={path}
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-[12px] font-bold uppercase tracking-[0.1em] px-3 py-1.5 rounded-md transition-colors ${
                    active
                      ? 'text-white underline underline-offset-8 decoration-2 decoration-[#FFB547]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {name}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="bg-[#FFB547] text-[#1A1A2E] font-black lg:text-sm text-xs uppercase lg:px-5 px-3 py-2.5 rounded-full hover:bg-[#e8a030] transition-colors duration-200"
            >
              Get a quote
            </Link>
            <button
              onClick={toggleMobile}
              className="lg:hidden p-2"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-5 h-0.5 bg-white mb-1 ${mobileOpen ? 'opacity-0' : ''}`} />
              <div className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>

        <div
          ref={mobileMenuRef}
          style={{ display: 'none' }}
          className="lg:hidden absolute left-0 right-0 top-full z-40 bg-white border-b-2 border-[#0057C2] shadow-xl"
        >
          <nav className="flex flex-col py-2" aria-label="Mobile">
            {navLinks.map(({ name, path }) => {
              const active = pathname === path
              return (
                <Link
                  key={name}
                  href={path}
                  aria-current={active ? 'page' : undefined}
                  className={`px-5 py-3.5 text-sm font-bold ${
                    active ? 'bg-[#0057C2] text-white' : 'text-[#1A1A2E]'
                  }`}
                >
                  {name}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
    </>
  )
}