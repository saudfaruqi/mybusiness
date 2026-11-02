'use client'

// components/Navbar.tsx
//
// IMPROVEMENTS:
//  1. Grouped related links into dropdown menus (Services, Resources, Company)
//  2. Added dropdown animations with GSAP
//  3. Improved spacing and readability
//  4. Better mobile menu with nested items
//  5. Cleaner visual hierarchy

import { useRef, useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'

// Navigation structure with dropdown groups
const navStructure = [
  {
    name: 'Services',
    path: '/services',
    dropdown: [
      { name: 'Energy', path: '/energy' },
      { name: 'Insurance', path: '/insurance' },
      { name: 'Waste', path: '/waste' },
      { name: 'Broadband', path: '/broadband' },
      { name: 'By trade', path: '/trades' },
      { name: 'Insurance cover types', path: '/insurance' },
    ]
  },
  {
    name: 'Resources',
    path: '/blog',
    dropdown: [
      { name: 'Blog', path: '/blog' },
      { name: 'Energy suppliers', path: '/energy/suppliers' },
      { name: 'Bin sizes', path: '/waste/bins' },
      { name: 'Waste cost calculator', path: '/waste/bin-cost-calculator' },
      { name: 'Leased line calculator', path: '/broadband/leased-line-cost-calculator' },
      { name: 'Contract end date checker', path: '/energy/contract-end-date-checker' },
      { name: 'Partners', path: '/partner' },
    ]
  },
  {
    name: 'Company',
    path: '/about',
    dropdown: [
      { name: 'About', path: '/about' },
      { name: 'Where we work', path: '/locations' },
      { name: 'Careers', path: '/careers' },
      { name: 'Contact', path: '/contact' },
    ]
  },
]

// Flattened links for mobile
const mobileLinks = [
  { name: 'Home', path: '/' },
  ...navStructure.flatMap(group => [
    { name: group.name, path: group.path },
    ...group.dropdown.map(item => ({ name: `  ${item.name}`, path: item.path }))
  ])
]

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined)

  // Handle dropdown hover with delay
  const handleDropdownEnter = (name: string) => {
    clearTimeout(timeoutRef.current)
    setOpenDropdown(name)
  }

  const handleDropdownLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 150)
  }

  // Animation on mount
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, { y: -70, duration: 0.6, ease: 'power3.out' })
    })
    return () => ctx.revert()
  }, [])

  // Mobile menu animation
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

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false)
        setOpenDropdown(null)
      }
    }
    if (mobileOpen) document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [mobileOpen])

  // Close on route change
  useEffect(() => { 
    setMobileOpen(false)
    setOpenDropdown(null)
  }, [pathname])

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const toggleMobile = useCallback(() => setMobileOpen(v => !v), [])

  const isActive = (path: string) => pathname === path

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:top-2 focus:left-2 focus:bg-white focus:text-[#1A1A2E] focus:px-4 focus:py-2 focus:rounded-md focus:font-bold"
      >
        Skip to content
      </a>

      <header ref={headerRef} className="w-full fixed top-0 z-50 bg-[#0057C2] shadow-md">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] lg:h-[80px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="shrink-0" aria-label="mybusinessdeals home">
            {/* WebP at 1.5x and 2x the displayed size (32px mobile, 40px desktop). */}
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
              className="h-8 lg:h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center" aria-label="Main">
            {/* Home Link */}
            <Link
              href="/"
              className={`relative text-[13px] font-bold uppercase tracking-[0.06em] px-3 py-2 rounded-md transition-colors ${
                isActive('/') 
                  ? 'text-white underline underline-offset-8 decoration-2 decoration-[#FFB547]' 
                  : 'text-white/80 hover:text-white'
              }`}
            >
              Home
            </Link>

            {/* Dropdown Groups */}
            {navStructure.map(({ name, path, dropdown }) => {
              const isDropdownOpen = openDropdown === name
              const isActivePath = isActive(path) || dropdown.some(item => isActive(item.path))

              return (
                <div
                  key={name}
                  className="relative group"
                  onMouseEnter={() => handleDropdownEnter(name)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <Link
                    href={path}
                    className={`relative text-[13px] font-bold uppercase tracking-[0.06em] px-3 py-2 rounded-md transition-colors ${
                      isActivePath
                        ? 'text-white underline underline-offset-8 decoration-2 decoration-[#FFB547]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {name}
                    <svg 
                      className={`inline-block ml-1 w-3 h-3 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>

                  {/* Dropdown Menu */}
                  <div 
                    className={`absolute top-full left-0 mt-1 min-w-[200px] bg-white rounded-lg shadow-xl overflow-hidden transition-all duration-200 ${
                      isDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}
                  >
                    {dropdown.map((item) => (
                      <Link
                        key={item.path}
                        href={item.path}
                        className={`block px-5 py-3 text-sm font-medium transition-colors ${
                          isActive(item.path)
                            ? 'bg-[#0057C2] text-white'
                            : 'text-[#1A1A2E] hover:bg-gray-50 hover:text-[#0057C2]'
                        }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </nav>

          {/* CTA and Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="bg-[#FFB547] text-[#1A1A2E] font-black lg:text-sm text-xs uppercase lg:px-5 px-3 py-2.5 rounded-full hover:bg-[#e8a030] transition-colors duration-200 shadow-sm hover:shadow-md"
            >
              Get a quote
            </Link>
            <button
              onClick={toggleMobile}
              className="lg:hidden p-2 hover:bg-white/10 rounded-md transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <div className={`w-5 h-0.5 bg-white mb-1 transition-all ${mobileOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <div className={`w-5 h-0.5 bg-white mb-1 ${mobileOpen ? 'opacity-0' : ''}`} />
              <div className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          ref={mobileMenuRef}
          style={{ display: 'none' }}
          className="lg:hidden absolute left-0 right-0 top-full z-40 bg-white border-b-2 border-[#0057C2] shadow-xl max-h-[calc(100vh-68px)] overflow-y-auto"
        >
          <nav className="flex flex-col py-2" aria-label="Mobile">
            {mobileLinks.map(({ name, path }) => {
              const isIndented = name.startsWith('  ')
              const cleanName = isIndented ? name.trim() : name
              const active = isActive(path)
              
              return (
                <Link
                  key={path}
                  href={path}
                  aria-current={active ? 'page' : undefined}
                  className={`px-5 py-3.5 text-sm font-bold transition-colors ${
                    active 
                      ? 'bg-[#0057C2] text-white' 
                      : 'text-[#1A1A2E] hover:bg-gray-50'
                  } ${isIndented ? 'pl-8 text-[#1A1A2E]/80' : ''}`}
                >
                  {isIndented && <span className="mr-2 text-[#FFB547]">▸</span>}
                  {cleanName}
                </Link>
              )
            })}
          </nav>
        </div>
      </header>
    </>
  )
}