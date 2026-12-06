// app/trades/[slug]/page.tsx  (server component)
//
// The trade page template. Renders energy, waste, insurance and connectivity
// for a single trade on one page — the page type no single-service competitor
// can produce.
//
// Written for Next.js 15 (async params). On Next 14, change `params` from
// `Promise<{ slug: string }>` to `{ slug: string }` and drop `await`.
//
// REDESIGN (6 Nov 2026): plain brand hero with breadcrumbs (same trail as
// the JSON-LD), the intro as a large reading column, then the four service
// sections in two alternating compositions so neighbours never repeat: a
// split with a sticky heading on paper, and a full-width heading over a
// reading column on white. All trade copy is rendered as written.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Zap, Recycle, Shield, Wifi } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../../components/ui/Breadcrumbs'
import Reveal from '../../../components/ui/Reveal'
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
  { key: 'energy', label: 'Energy', icon: Zap, href: '/energy/', cta: 'Compare business energy' },
  { key: 'waste', label: 'Waste', icon: Recycle, href: '/waste/', cta: 'Compare waste collection' },
  { key: 'insurance', label: 'Insurance', icon: Shield, href: '/insurance/', cta: 'Compare business insurance' },
  { key: 'connectivity', label: 'Broadband', icon: Wifi, href: '/broadband/', cta: 'Compare broadband and leased lines' },
] as const

export default async function TradePage({ params }: { params: Params }) {
  const { slug } = await params
  const trade = getTradeBySlug(slug)
  if (!trade) notFound()

  const url = `${SITE.url}/trades/${trade.slug}/`
  const related = relatedFor('trade', trade.slug)
  const wordCount = tradeBlocks(trade).length

  // One trail drives both the visible breadcrumb and the JSON-LD.
  const trail: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Trades', path: '/trades' },
    { name: trade.name, path: `/trades/${trade.slug}` },
  ]

  const schema = [
    serviceSchema({
      name: `Business cost comparison for ${trade.name.toLowerCase()}`,
      description: trade.description,
      path: `/trades/${trade.slug}`,
      serviceType: 'Business utility brokerage',
    }),
    breadcrumbSchema(trail),
    faqSchema(trade.faqs),
  ]

  return (
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      {/* Hero */}
      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={trail} className="mb-8" />
          <h1 className="max-w-5xl text-display-xl font-black">
            Business costs for {trade.name.toLowerCase()}
          </h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">{trade.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#quote-form" className="btn-primary">
              Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#energy" className="btn-ghost-light">
              Read the cost breakdown
            </a>
          </div>

          {/* Jump nav, also a visible internal link structure */}
          <nav aria-label="On this page" className="mt-10">
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {SECTIONS.map((s) => (
                <li key={s.key}>
                  <a
                    href={`#${s.key}`}
                    className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-white hover:text-brass"
                  >
                    <s.icon size={16} aria-hidden="true" />
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#trade-faq" className="inline-flex min-h-[44px] items-center font-semibold text-white hover:text-brass">
                  Questions
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Intro: the thing that actually costs this trade money */}
      <section className="bg-white px-5 sm:px-8 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[44rem] [&_.mbd-post>p:first-child]:text-xl [&_.mbd-post>p:first-child]:leading-relaxed">
          <PostBody blocks={trade.intro} />
        </div>
      </section>

      {/* The four service sections, alternating composition */}
      {SECTIONS.map((s, idx) => {
        const section = trade[s.key] as TradeSection
        const title = `${s.label} for ${trade.name.toLowerCase()}`
        if (idx % 2 === 0) {
          return (
            <section key={s.key} id={s.key} className="scroll-mt-24 bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby={`${s.key}-heading`}>
              <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <h2 id={`${s.key}-heading`} className="text-display-md font-black text-ink">{title}</h2>
                  <p className="mt-5 text-lg font-semibold leading-relaxed text-ink">{section.summary}</p>
                  <Link href={s.href} className="btn-blue mt-8">
                    {s.cta} <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
                <div className="-mx-5 min-w-0 bg-white px-5 py-8 sm:mx-0 sm:rounded-4xl sm:p-10">
                  <PostBody blocks={section.body} />
                </div>
              </div>
            </section>
          )
        }
        return (
          <section key={s.key} id={s.key} className="scroll-mt-24 bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby={`${s.key}-heading`}>
            <div className="mx-auto max-w-site">
              <h2 id={`${s.key}-heading`} className="text-display-lg font-black text-ink">{title}</h2>
              <p className="mt-6 max-w-[65ch] text-xl font-semibold leading-relaxed text-ink">{section.summary}</p>
              <div className="mt-10 max-w-[44rem]">
                <PostBody blocks={section.body} />
                <Link href={s.href} className="btn-blue mt-4">
                  {s.cta} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        )
      })}

      {/* FAQs: visible, and matching the FAQPage schema above */}
      <section id="trade-faq" className="scroll-mt-24 bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="trade-faq-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="trade-faq-heading" className="text-display-md font-black text-ink">
              {trade.name}: frequently asked questions
            </h2>
            <p className="mt-5 text-ink-muted">
              Last reviewed {new Date(trade.updatedAt).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
              . Price ranges are indicative market figures to benchmark against, not a quote.
            </p>
          </div>
          <Reveal stagger step={60} className="space-y-3">
            {trade.faqs.map((f, i) => (
              <details key={i} id={slugify(f.q)} className="group rounded-3xl bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  {/* Plus drawn in CSS, not an icon or a glyph, so the FAQ list does not read as icon cards */}
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-brand transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    <span className="relative block h-4 w-4 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-current before:content-[''] after:absolute after:left-1/2 after:top-0 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-current after:content-['']" />
                  </span>
                </summary>
                <p className="px-5 pb-6 sm:px-6 text-[17px] leading-relaxed text-ink">{f.a}</p>
              </details>
            ))}
          </Reveal>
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
