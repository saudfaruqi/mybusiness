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
//
// REDESIGN (6 Nov 2026): plain brand hero with breadcrumbs (same trail as the
// JSON-LD). Each story is a split: title, summary and evidenced figures on
// the left, the story on the right, alternating white and paper.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../components/ui/Breadcrumbs'
import RelatedLinks from '../../components/RelatedLinks'
import LeadCaptureBanner from '../../components/LeadCaptureBanner'
import { getPublishedCaseStudies, hasCaseStudies } from '../lib/case-studies'
import { getTradeBySlug } from '../lib/trades'
import { SERVICES, tradesHub } from '../lib/internal-links'
import { SITE, OG_IMAGE } from '../lib/site'
import { breadcrumbSchema } from '../lib/schema'

const PATH = '/case-studies'

// One trail drives both the visible breadcrumb and the JSON-LD.
const TRAIL: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Customer stories', path: PATH },
]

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
    breadcrumbSchema(TRAIL),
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
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={TRAIL} className="mb-8" />
          <h1 className="max-w-4xl text-display-xl font-black">Customer stories</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90">
            Real businesses, real contracts, real figures. Every story here is published with the
            customer&apos;s written permission, and every saving is evidenced against the contract
            it replaced.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#quote-form" className="btn-primary">
              Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
            </a>
            {studies[0] && (
              <a href={`#${studies[0].slug}`} className="btn-ghost-light">
                Read the stories
              </a>
            )}
          </div>

          {studies.length > 1 && (
            <nav aria-label="Stories on this page" className="mt-10">
              <ul className="flex flex-wrap gap-x-7 gap-y-1">
                {studies.map((c) => (
                  <li key={c.slug}>
                    <a href={`#${c.slug}`} className="inline-flex min-h-[44px] items-center font-semibold text-white hover:text-brass">
                      {c.businessName}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>

      {studies.map((c, idx) => {
        const trade = getTradeBySlug(c.trade)
        return (
          <article
            key={c.slug}
            id={c.slug}
            className={`scroll-mt-24 px-5 sm:px-8 py-14 sm:py-20 lg:py-28 ${idx % 2 ? 'bg-paper' : 'bg-white'}`}
            aria-labelledby={`${c.slug}-heading`}
          >
            <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <h2 id={`${c.slug}-heading`} className="text-display-md font-black text-ink">{c.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink">{c.description}</p>
                {trade && (
                  <p className="mt-4 text-ink-muted">
                    Trade:{' '}
                    <Link href={`/trades/${trade.slug}/`} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
                      {trade.name}
                    </Link>
                  </p>
                )}
                {c.metrics.length > 0 && (
                  <dl className="mt-8 grid grid-cols-2 gap-3">
                    {c.metrics.map((m) => (
                      <div key={m.label} className={`flex flex-col-reverse rounded-3xl p-5 ${idx % 2 ? 'bg-white' : 'bg-paper'}`}>
                        <dt className="mt-1 text-sm text-ink-muted">{m.label}</dt>
                        <dd className="text-display-md font-black text-energy">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div className="space-y-10">
                {([
                  ['The situation', c.challenge],
                  ['What we did', c.approach],
                  ['The outcome', c.outcome],
                ] as const).map(([heading, body]) => (
                  <div key={heading}>
                    <h3 className="text-2xl font-black text-ink">{heading}</h3>
                    <p className="mt-3 text-[17px] leading-[1.8] text-ink">{body}</p>
                  </div>
                ))}

                {c.quote && (
                  <blockquote className="rounded-3xl bg-brand-soft p-7 sm:p-9">
                    <p className="text-2xl font-bold leading-snug text-ink">{c.quote.text}</p>
                    <footer className="mt-5 text-ink-muted">{c.quote.attribution}</footer>
                  </blockquote>
                )}

                <p className="text-sm leading-relaxed text-ink-muted">
                  Published with {c.businessName}&apos;s written permission. Savings are like-for-like
                  against the contract they replaced and are specific to this business. Your own
                  result depends on your meter, consumption, location and current contract.
                </p>
              </div>
            </div>
          </article>
        )
      })}

      <section className="bg-ink px-5 sm:px-8 py-12 text-white">
        <p className="mx-auto max-w-site text-sm leading-relaxed text-white/80">
          mybusinessdeals is an independent introducer, not a supplier, lender or insurer.
        </p>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Compare your own costs" />
    </main>
  )
}
