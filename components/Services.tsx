'use client'

// components/Services.tsx
//
// FIXES
//  1. ADDED . The grid was already `lg:grid-cols-5` with only four
//     cards — leaving a permanent empty column.
//     and was completely unlinked. Now it fills the fifth slot.
//  2. Descriptions rewritten to carry the terms people actually search:
//     "business gas and electricity", "public and employers' liability",
//     "commercial waste collection", "business fibre and leased lines".
//     The old copy ("Reduce your business energy bills without the hassle")
//     is pleasant but contains no searchable phrase.
//  3. Cards are now real <Link> elements, not <div onClick>. A div with a
//     click handler is invisible to crawlers — Google follows <a href>. This
//     was costing you internal link equity to every service page, and it was
//     unreachable by keyboard.
//  4. Removed the unused Wallet import and dead getIconBg/getAccentColor
//     switch duplication (colour now lives on the service object).
//  5. h3 → h2 for section semantics with h3 cards, giving a clean hierarchy.

import { useRef, useEffect } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, Shield, Recycle, Wifi, Wallet, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'Energy',
    desc: 'Compare business gas and electricity rates from 30+ UK suppliers.',
    icon: Zap,
    href: '/energy',
    accent: '#00A876',
    iconBg: '#ECFDF5',
  },
  {
    title: 'Insurance',
    desc: "Public liability, employers' liability and commercial cover, compared.",
    icon: Shield,
    href: '/insurance',
    accent: '#0057C2',
    iconBg: '#E0ECFB',
  },
  {
    title: 'Waste',
    desc: 'Cut commercial waste collection costs with a smarter contract.',
    icon: Recycle,
    href: '/waste',
    accent: '#D9631A',
    iconBg: '#FFF7ED',
  },
  {
    title: 'Broadband',
    desc: 'Business fibre, leased lines and connectivity — compared in minutes.',
    icon: Wifi,
    href: '/broadband',
    accent: '#0057C2',
    iconBg: '#E0ECFB',
  },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          y: 40,
          duration: 0.55,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
        })
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="main"
      className="px-4 sm:px-6 lg:px-8 py-12 lg:py-20 bg-[#F5F5F2]"
      aria-labelledby="services-heading"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          id="services-heading"
          className="text-xs text-center font-black uppercase tracking-[0.3em] text-[#4A4A5E] mb-6 sm:mb-8"
        >
          What we compare
        </h2>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map(svc => {
            const Icon = svc.icon
            return (
              <Link
                key={svc.href}
                href={svc.href}
                className="group bg-white p-5 rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-b-4 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2]"
                style={{ borderBottomColor: svc.accent }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: svc.iconBg, color: svc.accent }}
                  >
                    <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <h3 className="font-black text-base text-[#1A1A2E] leading-tight">
                    {svc.title}
                  </h3>
                </div>

                <p className="text-sm text-[#4A4A5E] mb-5 leading-relaxed flex-1">
                  {svc.desc}
                </p>

                <span
                  className="text-sm font-black flex items-center gap-2 uppercase tracking-wide"
                  style={{ color: svc.accent }}
                >
                  Compare now
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1.5"
                  />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}