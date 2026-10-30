// app/trades/[slug]/page.tsx  (server component)
//
// The trade page template. Renders energy, waste, insurance and connectivity
// for a single trade on one page — the page type no single-service competitor
// can produce.
//
// Written for Next.js 15 (async params). On Next 14, change `params` from
// `Promise<{ slug: string }>` to `{ slug: string }` and drop `await`.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Zap, Recycle, Shield, Wifi } from 'lucide-react'
import PostBody from '../../../components/blog/PostBody'
import RelatedLinks from '../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../components/LeadCaptureBanner'
import {
  getAllTradeSlugs,
  getTradeBySlug,
  tradeBlocks,
  type TradeSection,
} from '../../lib/trades'
import { relatedFor } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../lib/schema'
import { slugify } from '../../lib/posts'

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return getAllTradeSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const trade = getTradeBySlug(slug)
  if (!trade) return {}
  const url = `${SITE.url}/trades/${trade.slug}/`
  return {
    title: trade.title,
    description: trade.description,
    alternates: { canonical: url },
    openGraph: {
    images: [OG_IMAGE],
      title: trade.title,
      description: trade.description,
      url,
      type: 'article',
      modifiedTime: trade.updatedAt,
    },
  }
}

const SECTIONS = [
  { key: 'energy', label: 'Energy', icon: Zap, href: '/energy', cta: 'Compare business energy' },
  { key: 'waste', label: 'Waste', icon: Recycle, href: '/waste', cta: 'Compare waste collection' },
  { key: 'insurance', label: 'Insurance', icon: Shield, href: '/insurance', cta: 'Compare business insurance' },
  { key: 'connectivity', label: 'Broadband', icon: Wifi, href: '/broadband', cta: 'Compare broadband and leased lines' },
] as const

export default async function TradePage({ params }: { params: Params }) {
  const { slug } = await params
  const trade = getTradeBySlug(slug)
  if (!trade) notFound()

  const url = `${SITE.url}/trades/${trade.slug}/`
  const related = relatedFor('trade', trade.slug)
  const wordCount = tradeBlocks(trade).length

  const schema = [
    serviceSchema({
      name: `Business cost comparison for ${trade.name.toLowerCase()}`,
      description: trade.description,
      path: `/trades/${trade.slug}`,
      serviceType: 'Business utility brokerage',
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Trades', path: '/trades' },
      { name: trade.name, path: `/trades/${trade.slug}` },
    ]),
    faqSchema(trade.faqs),
  ]

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      {/* Header */}
      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60"
          >
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/trades" className="hover:text-white">Trades</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{trade.name}</span>
          </nav>

          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">
            Every Bill. Beaten.
          </p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Business costs for {trade.name.toLowerCase()}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">{trade.description}</p>

          {/* Jump nav — also gives the page a visible internal link structure */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SECTIONS.map((s) => (
              <a
                key={s.key}
                href={`#${s.key}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
              >
                <s.icon size={12} />
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Intro */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <PostBody blocks={trade.intro} />
        </div>
      </section>

      {/* The four service sections */}
      {SECTIONS.map((s) => {
        const section = trade[s.key] as TradeSection
        return (
          <section key={s.key} id={s.key} className="scroll-mt-24 px-6 pb-4">
            <div className="mx-auto max-w-3xl">
              <div className="mb-2 flex items-center gap-2">
                <s.icon size={18} className="text-[#0057C2]" aria-hidden="true" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]">
                  {s.label}
                </span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E] sm:text-3xl">
                {s.label} for {trade.name.toLowerCase()}
              </h2>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-[#4A4A5E]">
                {section.summary}
              </p>
              <div className="mt-6">
                <PostBody blocks={section.body} />
              </div>
              <Link
                href={s.href}
                className="mb-12 inline-flex items-center gap-2 rounded-full bg-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-white transition-transform hover:scale-105"
              >
                {s.cta}
              </Link>
            </div>
          </section>
        )
      })}

      {/* FAQs — visible, and matching the FAQPage schema above */}
      <section className="px-6 pb-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1A1A2E] sm:text-3xl">
            {trade.name}: frequently asked questions
          </h2>
          <div className="space-y-4">
            {trade.faqs.map((f, i) => (
              <details
                key={i}
                id={slugify(f.q)}
                className="group rounded-2xl border border-[#E8E8E5] bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#1A1A2E]">
                  {f.q}
                  <span className="text-[#0057C2] transition-transform duration-200 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-[1.7] text-[#4A4A5E]">{f.a}</p>
              </details>
            ))}
          </div>

          <p className="mt-8 text-xs text-[#4A4A5E]">
            Last reviewed {new Date(trade.updatedAt).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
            . Price ranges are indicative market figures to benchmark against, not a quote.
          </p>
        </div>
      </section>

      <LeadCaptureBanner />

      <RelatedLinks
        links={related}
        heading="Next steps"
        intro={`Compare each of these individually, or ask us to review all four together for your ${trade.singular.replace(/^an? /, '')}.`}
      />
    </main>
  )
}