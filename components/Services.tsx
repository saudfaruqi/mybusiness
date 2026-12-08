// components/Services.tsx
//
// "What we compare": a big expanding list, one row per service (9 Dec
// 2026; before that, one paragraph of links). Each service name is a real crawlable link to its
// page. (Small inline photographs after each name were tried and removed,
// 7 Dec 2026: at that size they read as emoji.) The tools sit underneath as a plain list, so the homepage
// still links to every service page and every free tool.
//
// Server component: no client JS.

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SUPPLIER_COUNT } from '../app/lib/site'
import Reveal from './ui/Reveal'
import ServiceRows from './home/ServiceRows'

const rows = [
  {
    name: 'Business energy',
    href: '/energy/',
    line: `Gas and electricity checked against ${SUPPLIER_COUNT}+ suppliers, with your renewal date watched so you never roll onto out-of-contract rates.`,
    tags: ['Electricity', 'Gas', 'Multi-site', 'Renewals'],
  },
  {
    name: 'Business insurance',
    href: '/insurance/',
    line: 'Cover matched to what your business actually does, compared across insurers, without paying for things you do not need.',
    tags: ['Public liability', 'Contents', 'Cyber', 'Employers'],
  },
  {
    name: 'Waste collection',
    href: '/waste/',
    line: 'The right bins and the right number of lifts, so you stop paying for half-empty collections.',
    tags: ['General waste', 'Recycling', 'Bin sizes', 'Lifts'],
  },
  {
    name: 'Business broadband',
    href: '/broadband/',
    line: 'Fibre and leased lines priced side by side, for anyone still on an old line or an old price.',
    tags: ['Fibre', 'Leased lines', 'Phone lines', 'Upgrades'],
  },
]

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
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <p className="max-w-[20ch] text-display-lg font-black text-ink" aria-hidden="true">
            What we compare
          </p>
          <p className="max-w-[34ch] text-lg leading-relaxed text-ink-muted">
            Four bills most businesses never check. One advisor checks all of them.
          </p>
        </div>
        <ServiceRows rows={rows} />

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
