// app/broadband/leased-line-cost-calculator/page.tsx  (server component)
//
// The leased-line cluster is this domain's closest ground to page one
// (positions 14–25 across seven queries) and the highest contract value we
// broker. Competing pages answer "what does a leased line cost"; this answers
// "is it worth it for me", which is the question that actually gets asked.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Reveal from '../../../components/ui/Reveal'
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
    a: 'Typically £200–£600+ a month depending on bandwidth, contract length and your location, against £25–£60 a month for business broadband. Installation is often included on a 36-month term, but excess construction charges apply where new civils are needed, and those can turn a £0 install into a five-figure one, so always ask before signing.',
  },
  {
    q: 'What actually makes a leased line different?',
    a: 'It is dedicated and uncontended, so you are not sharing capacity with other businesses, and it is symmetric: upload matches download. It also comes with a contractual fix-time SLA rather than best-efforts support. Speed is the least important of those three for most businesses; the SLA is usually what you are really buying.',
  },
  {
    q: 'Is full fibre good enough instead?',
    a: 'For most single-site small businesses, yes, particularly with a 4G or 5G failover, which costs around £20 a month and keeps card payments and core systems running through most outages. The case for a leased line strengthens when downtime stops trading entirely, when you need guaranteed upload, or across multiple sites on a shared platform.',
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
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-16 lg:py-24">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-white/80">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/broadband/" className="hover:text-white">Business broadband</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-white" aria-current="page">Leased line calculator</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-display-xl font-black">
              Leased line cost calculator
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
              A leased line costs several times what business broadband costs. Whether it is worth it
              has almost nothing to do with speed and everything to do with what an hour of downtime
              costs you. This works out both sides over a full 36-month term.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#calculator" className="btn-primary text-base px-7 py-[18px]">
                Work out my costs
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/broadband/" className="btn-ghost-light text-base px-7 py-[18px]">
                Compare business broadband
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section id="calculator" className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-site">
          <LeasedLineTcoCalculator />
        </div>
      </section>

      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="tool-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="tool-faq-heading" className="text-display-lg font-black text-ink">Leased line questions</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink">
            Rather talk it through? Speak to an advisor, Monday to Friday, 9am to 5pm, on{' '}
            <a href={`tel:${SITE.phoneE164}`} className="whitespace-nowrap font-bold underline underline-offset-4 hover:text-brand">{SITE.phone}</a>.
          </p>
          <dl className="mt-14 grid gap-12 lg:gap-14">
            {FAQS.map((f) => (
              <Reveal key={f.q} className="grid gap-3 lg:grid-cols-[42%_1fr]">
                <dt className="text-xl font-black leading-snug text-ink lg:pr-12">{f.q}</dt>
                <dd className="max-w-[62ch] text-lg leading-relaxed text-ink">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <RelatedLinks links={related as never} heading="Next steps" />
    </main>
  )
}