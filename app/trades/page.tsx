// app/trades/page.tsx  (server component)
//
// Trade hub. This page exists to do two jobs: rank for the head term
// ("business costs by trade", "business utility comparison by industry") and
// act as the internal-linking hub that pushes crawl equity into every trade
// page below it.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { getAllTrades } from '../lib/trades'
import { SITE, OG_IMAGE } from '../lib/site'
import { breadcrumbSchema, serviceSchema } from '../lib/schema'

const PATH = '/trades'

export const metadata: Metadata = {
  title: 'Business Costs by Trade',
  description:
    'What your trade actually pays for energy, waste, insurance and broadband — and the cost drivers specific to your sector. Independent UK broker.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Business Costs by Trade | mybusinessdeals',
    description:
      'Energy, waste, insurance and connectivity costs broken down by trade — cafés, care homes, restaurants, salons, gyms, offices and more.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function TradesHub() {
  const trades = getAllTrades()
  const schema = [
    serviceSchema({
      name: 'Business cost comparison by trade',
      description:
        'Independent comparison of business energy, waste collection, insurance and broadband, broken down by trade and sector.',
      path: PATH,
      serviceType: 'Business utility brokerage',
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Trades', path: PATH },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Business costs by trade',
      itemListElement: trades.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        url: `${SITE.url}/trades/${t.slug}/`,
      })),
    },
  ]

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Trades</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Every Bill. Beaten.</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Business costs by trade
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            A café and a care home get billed by the same suppliers and pay for completely different
            things. These pages cover energy, waste, insurance and connectivity together, for one
            trade at a time — the cost drivers that are actually yours.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trades.map((t) => (
              <Link
                key={t.slug}
                href={`/trades/${t.slug}`}
                className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <h2 className="text-lg font-black leading-tight tracking-tight text-[#1A1A2E]">{t.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A4A5E]">{t.cardBlurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0057C2]">
                  View costs <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border-l-4 border-[#0057C2] bg-white p-6">
            <h2 className="text-base font-black text-[#1A1A2E]">Not listed?</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4A5E]">
              We broker for every trade, not just the ones with a page. Start with{' '}
              <Link href="/services" className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2">all our comparison services</Link>{' '}
              or <Link href="/contact" className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2">tell us what you run</Link>{' '}
              and we will benchmark whatever you are paying now.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}