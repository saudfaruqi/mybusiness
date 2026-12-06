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
//
// REDESIGN (6 Nov 2026): white text tiles on paper (tone, no shadows), the
// icon sits beside the title rather than on top, trailing-slash hrefs. `exclude` still accepts
// either '/energy' or '/energy/'.

import Link from 'next/link'
import Reveal from './ui/Reveal'
import { SUPPLIER_COUNT } from '../app/lib/site'

const ALL_SERVICES = [
  {
    title: 'Energy',
    desc: `Compare business gas and electricity rates from ${SUPPLIER_COUNT}+ UK suppliers.`,
    href: '/energy/',
    text: 'text-energy',
  },
  {
    title: 'Insurance',
    desc: "Public liability, employers' liability and commercial cover, compared.",
    href: '/insurance/',
    text: 'text-brand',
  },
  {
    title: 'Waste',
    desc: 'Cut commercial waste collection costs with a smarter contract.',
    href: '/waste/',
    text: 'text-waste',
  },
  {
    title: 'Broadband',
    desc: 'Business fibre, leased lines and connectivity, compared in minutes.',
    href: '/broadband/',
    text: 'text-brand',
  },
] as const

const norm = (h: string) => (h.endsWith('/') ? h : `${h}/`)

export default function CrossSell({ exclude }: { exclude: string }) {
  const items = ALL_SERVICES.filter((s) => s.href !== norm(exclude))

  return (
    <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="cross-sell-heading">
      <div className="mx-auto max-w-site">
        <h2 id="cross-sell-heading" className="max-w-2xl text-display-lg font-black text-ink">
          More of your business costs
        </h2>
        <Reveal stagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((svc) => {
            return (
              <Link key={svc.href} href={svc.href} className="card card-hover group flex flex-col p-7 hover:bg-brand-soft">
                <h3 className={`text-2xl font-black ${svc.text}`}>{svc.title}</h3>
                <span className="mt-3 flex-1 text-lg leading-relaxed text-ink">{svc.desc}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 font-bold text-brand">
                  Compare {svc.title.toLowerCase()}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </span>
              </Link>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
