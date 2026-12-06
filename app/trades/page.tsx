// app/trades/page.tsx  (server component)
//
// Trade hub. This page exists to do two jobs: rank for the head term
// ("business costs by trade", "business utility comparison by industry") and
// act as the internal-linking hub that pushes crawl equity into every trade
// page below it.
//
// REDESIGN (6 Nov 2026): plain brand hero, visible breadcrumbs from the same
// trail as the BreadcrumbList JSON-LD, text tiles, full-width ink "Not listed?"
// field.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../components/ui/Breadcrumbs'
import Reveal from '../../components/ui/Reveal'
import { getAllTrades } from '../lib/trades'
import { SITE, OG_IMAGE } from '../lib/site'
import { breadcrumbSchema, serviceSchema } from '../lib/schema'

const PATH = '/trades'

// One trail drives both the visible breadcrumb and the JSON-LD.
const TRAIL: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Trades', path: PATH },
]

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
    breadcrumbSchema(TRAIL),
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
    <main className="min-h-svh bg-paper">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={TRAIL} className="mb-8" />
          <h1 className="max-w-4xl text-display-xl font-black">Business costs by trade</h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">
            A café and a care home get billed by the same suppliers and pay for completely different
            things. These pages cover energy, waste, insurance and connectivity together, for one
            trade at a time: the cost drivers that are actually yours.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#trade-list" className="btn-primary">
              Find your trade <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href="/contact/" className="btn-ghost-light">
              Tell us what you run
            </Link>
          </div>
        </div>
      </header>

      <section id="trade-list" className="scroll-mt-24 px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="trade-list-heading">
        <div className="mx-auto max-w-site">
          <h2 id="trade-list-heading" className="text-display-lg font-black text-ink">
            Choose your trade
          </h2>
          <Reveal stagger step={40} as="ul" className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {trades.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/trades/${t.slug}/`}
                  className="group flex h-full flex-col rounded-3xl bg-white p-6 sm:p-7 transition-colors hover:bg-brand-soft"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-xl font-black leading-snug text-ink">{t.name}</span>
                    <ArrowRight size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="mt-3 text-lg leading-relaxed text-ink">{t.cardBlurb}</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-5 sm:px-8 py-14 sm:py-20 lg:py-24 text-white" aria-labelledby="not-listed-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-20">
          <div className="max-w-2xl">
            <h2 id="not-listed-heading" className="text-display-lg font-black">Not listed?</h2>
            <p className="mt-5 text-lg leading-relaxed text-white">
              We broker for every trade, not just the ones with a page. Start with{' '}
              <Link href="/services/" className="font-semibold text-white underline underline-offset-4 hover:text-brass">all our comparison services</Link>{' '}
              or <Link href="/contact/" className="font-semibold text-white underline underline-offset-4 hover:text-brass">tell us what you run</Link>{' '}
              and we will benchmark whatever you are paying now.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/contact/" className="btn-primary">
              Tell us what you run <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/services/" className="btn-ghost-light">All services</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
