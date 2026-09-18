'use client'

// components/CrossSell.tsx
//
// Internal-linking fix: the 5 money pages (Energy, Insurance, Waste,
// Broadband) had zero links to each other anywhere in their body
// content — only the global nav/footer connected them. A business comparing
// energy has every reason to also compare insurance or broadband, and Google
// treats in-content contextual links as a stronger relevance signal than nav
// links. This renders a "compare more" strip near the bottom of each vertical
// page, linking to the other four.

import Link from 'next/link'
import { Zap, Shield, Recycle, Wifi, Wallet, ArrowRight } from 'lucide-react'

const ALL_SERVICES = [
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
] as const

export default function CrossSell({ exclude }: { exclude: string }) {
  const items = ALL_SERVICES.filter((s) => s.href !== exclude)

  return (
    <section className="bg-white py-16 sm:py-20 px-6" aria-labelledby="cross-sell-heading">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">
          Also compare
        </p>
        <h2
          id="cross-sell-heading"
          className="text-center text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E] mb-10"
        >
          More of your business costs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((svc) => {
            const Icon = svc.icon
            return (
              <Link
                key={svc.href}
                href={svc.href}
                className="group bg-[#F5F5F2] p-5 rounded-2xl hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border-b-4 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0057C2]"
                style={{ borderBottomColor: svc.accent }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: svc.iconBg, color: svc.accent }}
                  >
                    <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <h3 className="font-black text-sm text-[#1A1A2E]">{svc.title}</h3>
                </div>
                <p className="text-xs text-[#4A4A5E] mb-4 leading-relaxed flex-1">{svc.desc}</p>
                <span
                  className="text-xs font-black flex items-center gap-1.5 uppercase tracking-wide"
                  style={{ color: svc.accent }}
                >
                  Compare now
                  <ArrowRight
                    size={12}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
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
