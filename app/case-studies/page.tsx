// app/case-studies/page.tsx  (server component)
//
// Hub AND detail in one page. There is deliberately no /case-studies/[slug]
// route — see the note in lib/case-studies.ts. Short version: this site uses
// `output: export`, and Next cannot statically export a dynamic route that
// produces zero paths, so a per-story route would fail the build while the
// set is empty. Each story gets an anchor id instead (/case-studies#slug).
//
// The page 404s while no consented story exists, rather than rendering an
// empty index — an empty listing is a thin page and would be submitted to
// Google as one. It activates on its own the moment a story with
// consent: true is added.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Quote } from 'lucide-react'
import RelatedLinks from '../../components/RelatedLinks'
import LeadCaptureBanner from '../../components/LeadCaptureBanner'
import { getPublishedCaseStudies, hasCaseStudies } from '../lib/case-studies'
import { getTradeBySlug } from '../lib/trades'
import { SERVICES, tradesHub } from '../lib/internal-links'
import { SITE, OG_IMAGE } from '../lib/site'
import { breadcrumbSchema } from '../lib/schema'

const PATH = '/case-studies'

export const metadata: Metadata = {
  title: 'Customer Stories',
  description:
    'Real UK businesses we have helped cut energy, waste, insurance and connectivity costs — with the figures, published with permission.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Customer Stories | mybusinessdeals',
    description:
      'Real businesses, real contracts, real figures — published with the customer\u2019s written permission.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function CaseStudiesPage() {
  if (!hasCaseStudies()) notFound()
  const studies = getPublishedCaseStudies()

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Customer stories', path: PATH },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Customer stories',
      itemListElement: studies.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.title,
        url: `${SITE.url}${PATH}/#${c.slug}`,
      })),
    },
  ]

  const related = [SERVICES.services, SERVICES.energy, SERVICES.waste, SERVICES.insurance, tradesHub]

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Customer stories</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Every Bill. Beaten.</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Customer stories
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            Real businesses, real contracts, real figures. Every story here is published with the
            customer&apos;s written permission, and every saving is evidenced against the contract
            it replaced.
          </p>

          {studies.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {studies.map((c) => (
                <a
                  key={c.slug}
                  href={`#${c.slug}`}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
                >
                  {c.businessName}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-16">
          {studies.map((c) => {
            const trade = getTradeBySlug(c.trade)
            return (
              <article key={c.slug} id={c.slug} className="scroll-mt-24">
                {trade && (
                  <Link
                    href={`/trades/${trade.slug}`}
                    className="text-[10px] font-black uppercase tracking-widest text-[#0057C2] hover:underline"
                  >
                    {trade.name}
                  </Link>
                )}
                <h2 className="mt-2 text-2xl font-black leading-tight tracking-tight text-[#1A1A2E] sm:text-3xl">
                  {c.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A5E]">{c.description}</p>

                {c.metrics.length > 0 && (
                  <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {c.metrics.map((m) => (
                      <div key={m.label} className="rounded-xl border-b-4 border-[#00C48C] bg-white p-4">
                        <dd className="text-2xl font-black tracking-tight text-[#00C48C]">{m.value}</dd>
                        <dt className="mt-1 text-[10px] font-black uppercase tracking-[0.15em] text-[#4A4A5E]">
                          {m.label}
                        </dt>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="mt-8 space-y-6">
                  {([
                    ['The situation', c.challenge],
                    ['What we did', c.approach],
                    ['The outcome', c.outcome],
                  ] as const).map(([heading, body]) => (
                    <div key={heading}>
                      <h3 className="text-base font-black tracking-tight text-[#1A1A2E]">{heading}</h3>
                      <p className="mt-2 text-sm leading-[1.7] text-[#4A4A5E]">{body}</p>
                    </div>
                  ))}
                </div>

                {c.quote && (
                  <blockquote className="mt-8 rounded-2xl border-l-4 border-[#0057C2] bg-white p-6">
                    <Quote size={20} className="mb-3 text-[#0057C2]" aria-hidden="true" />
                    <p className="text-base leading-relaxed text-[#1A1A2E]">{c.quote.text}</p>
                    <footer className="mt-4 text-xs font-bold uppercase tracking-wide text-[#4A4A5E]">
                      {c.quote.attribution}
                    </footer>
                  </blockquote>
                )}

                <p className="mt-6 border-t border-[#E8E8E5] pt-5 text-xs leading-relaxed text-[#4A4A5E]">
                  Published with {c.businessName}&apos;s written permission. Savings are like-for-like
                  against the contract they replaced and are specific to this business — your own
                  result depends on your meter, consumption, location and current contract.
                </p>
              </article>
            )
          })}

          <p className="text-xs leading-relaxed text-[#4A4A5E]">
            mybusinessdeals is an independent introducer, not a supplier, lender or insurer. We are
            paid commission by the supplier and never a fee by you.
          </p>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Compare your own costs" />
    </main>
  )
}