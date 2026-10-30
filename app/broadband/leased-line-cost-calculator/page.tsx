// app/broadband/leased-line-cost-calculator/page.tsx  (server component)
//
// The leased-line cluster is this domain's closest ground to page one
// (positions 14–25 across seven queries) and the highest contract value we
// broker. Competing pages answer "what does a leased line cost"; this answers
// "is it worth it for me", which is the question that actually gets asked.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import LeasedLineTcoCalculator from '../../../components/calculators/LeasedLineTcoCalculator'
import RelatedLinks from '../../../components/RelatedLinks'
import { SERVICES, tradesHub, guideLink } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema } from '../../lib/schema'

const PATH = '/broadband/leased-line-cost-calculator'

export const metadata: Metadata = {
  title: 'Leased Line Cost Calculator',
  description:
    'Compare a leased line against business broadband over 36 months, including installation and the real cost of downtime. Free UK calculator.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Leased Line Cost Calculator | mybusinessdeals',
    description:
      'Work out whether a leased line is worth it for your business — 36-month total cost including install and downtime.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

const FAQS = [
  {
    q: 'How much does a leased line cost in the UK?',
    a: 'Typically £200–£600+ a month depending on bandwidth, contract length and your location, against £25–£60 a month for business broadband. Installation is often included on a 36-month term, but excess construction charges apply where new civils are needed — and those can turn a £0 install into a five-figure one, so always ask before signing.',
  },
  {
    q: 'What actually makes a leased line different?',
    a: 'It is dedicated and uncontended, so you are not sharing capacity with other businesses, and it is symmetric — upload matches download. It also comes with a contractual fix-time SLA rather than best-efforts support. Speed is the least important of those three for most businesses; the SLA is usually what you are really buying.',
  },
  {
    q: 'Is full fibre good enough instead?',
    a: 'For most single-site small businesses, yes — particularly with a 4G or 5G failover, which costs around £20 a month and keeps card payments and core systems running through most outages. The case for a leased line strengthens when downtime stops trading entirely, when you need guaranteed upload, or across multiple sites on a shared platform.',
  },
  {
    q: 'How long does a leased line take to install?',
    a: 'Commonly 30–90 working days, against days to a few weeks for business broadband. If a survey finds that new ducting or civils are needed it can take longer. Factor that into any decision tied to a move-in date or an existing contract ending.',
  },
]

export default function LeasedLineCalculatorPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Leased Line Cost Calculator',
      url: `${SITE.url}${PATH}/`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      description: metadata.description,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business broadband', path: '/broadband' },
      { name: 'Leased line cost calculator', path: PATH },
    ]),
    faqSchema(FAQS),
  ]

  const related = [
    SERVICES.broadband,
    guideLink('business-broadband-vs-leased-line'),
    tradesHub,
    SERVICES.services,
  ].filter(Boolean)

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/broadband" className="hover:text-white">Business broadband</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Leased line calculator</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Free tool</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Leased line cost calculator
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            A leased line costs several times what business broadband costs. Whether it is worth it
            has almost nothing to do with speed and everything to do with what an hour of downtime
            costs you. This works out both sides over a full 36-month term.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <LeasedLineTcoCalculator />

          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1A1A2E]">
              Leased lines: common questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((f, i) => (
                <details key={i} className="group rounded-2xl border border-[#E8E8E5] bg-white p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#1A1A2E]">
                    {f.q}
                    <span className="text-[#0057C2] transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4A4A5E]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedLinks links={related as never} heading="Next steps" />
    </main>
  )
}