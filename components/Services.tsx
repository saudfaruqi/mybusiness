// components/Services.tsx
//
// "What we compare", as one paragraph instead of a grid of icon cards
// (redesign, 6 Nov 2026). Each service name is a real crawlable link to its
// page. (Small inline photographs after each name were tried and removed,
// 7 Dec 2026: at that size they read as emoji.) The tools sit underneath as a plain list, so the homepage
// still links to every service page and every free tool.
//
// Server component: no client JS.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SUPPLIER_COUNT } from '../app/lib/site'
import Reveal from './ui/Reveal'

const svc = 'font-black text-ink underline decoration-brand decoration-[0.08em] underline-offset-[0.14em] hover:text-brand'

const tools = [
  { name: 'Live business energy prices', href: '/energy/instant-quote/' },
  { name: 'Contract end date checker', href: '/energy/contract-end-date-checker/' },
  { name: 'Waste bin cost calculator', href: '/waste/bin-cost-calculator/' },
  { name: 'Leased line cost calculator', href: '/broadband/leased-line-cost-calculator/' },
]

export default function Services() {
  return (
    <section className="bg-white px-5 py-14 sm:py-20 sm:px-8 lg:py-32" aria-labelledby="services-heading">
      <h2 id="services-heading" className="sr-only">What we compare</h2>
      <div className="mx-auto max-w-site">
        <Reveal>
          <p className="max-w-[46ch] text-[clamp(1.4rem,2.5vw,2.25rem)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
            We compare{' '}
            <Link href="/energy/" className={svc}>business energy</Link>{' '}
            for mills and workshops,{' '}
            <Link href="/insurance/" className={svc}>insurance</Link>{' '}
            for pubs and shops,{' '}
            <Link href="/waste/" className={svc}>waste collection</Link>{' '}
            for traders, and{' '}
            <Link href="/broadband/" className={svc}>broadband</Link>{' '}
            for anyone still on an old line.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-[42%_1fr] lg:gap-0">
          <div className="lg:pr-12">
            <p className="max-w-[36ch] text-lg leading-relaxed text-ink">
              Every quote is checked against {SUPPLIER_COUNT}+ suppliers. Start with a free tool if you would
              rather look first.
            </p>
            <Link href="/services/" className="link-arrow mt-5 min-h-[44px]">
              Compare all services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <Reveal stagger as="ul" className="grid gap-2 sm:grid-cols-2">
            {tools.map(t => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="group flex min-h-[64px] items-center justify-between gap-4 bg-paper px-5 py-4 text-lg font-bold text-ink transition-colors hover:bg-brand-soft hover:text-brand"
                >
                  {t.name}
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
