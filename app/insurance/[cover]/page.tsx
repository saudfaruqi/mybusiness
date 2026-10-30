// app/insurance/[cover]/page.tsx  (server component)
//
// Cover-type page template, nested under /insurance so every page reinforces
// the money page above it.
//
// Insurance is a YMYL topic, so two things are non-negotiable here:
//   1. The FCA-authorised reviewer is named VISIBLY on the page as well as in
//      the schema. Schema must never claim a review the reader cannot see.
//   2. Nothing on the page may read as a personal recommendation. We are an
//      introducer, not an insurer or an FCA-authorised broker, and the
//      disclosure at the foot of the page says so in plain terms.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Shield } from 'lucide-react'
import PostBody from '../../../components/blog/PostBody'
import RelatedLinks from '../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../components/LeadCaptureBanner'
import { getAllCoverSlugs, getCoverBySlug, getRelatedCovers } from '../../lib/covers'
import { SERVICES, tradeLink, guideLink } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../lib/schema'
import { slugify } from '../../lib/posts'

type Params = Promise<{ cover: string }>

export function generateStaticParams() {
  return getAllCoverSlugs().map((cover) => ({ cover }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { cover: slug } = await params
  const cover = getCoverBySlug(slug)
  if (!cover) return {}
  const url = `${SITE.url}/insurance/${cover.slug}/`
  return {
    title: cover.title,
    description: cover.description,
    alternates: { canonical: url },
    openGraph: {
    images: [OG_IMAGE],
      title: cover.title,
      description: cover.description,
      url,
      type: 'article',
      modifiedTime: cover.updatedAt,
    },
  }
}

const STATUS_STYLE: Record<string, string> = {
  'Legally required': 'bg-[#C0392B] text-white',
  'Effectively essential': 'bg-[#0057C2] text-white',
  'Widely recommended': 'bg-[#E0ECFB] text-[#003E8A]',
  Situational: 'bg-[#E8E8E5] text-[#4A4A5E]',
}

export default async function CoverPage({ params }: { params: Params }) {
  const { cover: slug } = await params
  const cover = getCoverBySlug(slug)
  if (!cover) notFound()

  const url = `${SITE.url}/insurance/${cover.slug}/`
  const siblings = getRelatedCovers(cover)

  const related = [
    SERVICES.insurance,
    ...cover.keyTrades.map(tradeLink),
    ...cover.guides.map(guideLink),
    SERVICES.services,
  ].filter(Boolean)

  const schema = [
    serviceSchema({
      name: cover.name,
      description: cover.description,
      path: `/insurance/${cover.slug}`,
      serviceType: 'Insurance brokerage introduction',
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business insurance', path: '/insurance' },
      { name: cover.name, path: `/insurance/${cover.slug}` },
    ]),
    faqSchema(cover.faqs),
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: cover.title,
      description: cover.description,
      url,
      dateModified: cover.updatedAt,
      inLanguage: 'en-GB',
      author: { '@id': `${SITE.url}/#organization` },
      reviewedBy: {
        '@type': 'Organization',
        name: SITE.insurancePartner.name,
        identifier: `FCA firm reference ${SITE.insurancePartner.fcaFirmReference}`,
      },
      publisher: { '@id': `${SITE.url}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
  ]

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
            <Link href="/insurance" className="hover:text-white">Business insurance</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{cover.shortName}</span>
          </nav>

          <span className={`mb-4 inline-block rounded-full px-3 py-1 text-[9px] font-black uppercase tracking-wider ${STATUS_STYLE[cover.status]}`}>
            {cover.status}
          </span>

          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {cover.name}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">{cover.description}</p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <PostBody blocks={cover.intro} />
          <PostBody blocks={cover.body} />

          {/* FAQs — visible, matching the FAQPage schema above */}
          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1A1A2E]">
              {cover.name}: frequently asked questions
            </h2>
            <div className="space-y-4">
              {cover.faqs.map((f, i) => (
                <details key={i} id={slugify(f.q)} className="group rounded-2xl border border-[#E8E8E5] bg-white p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#1A1A2E]">
                    {f.q}
                    <span className="text-[#0057C2] transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4A4A5E]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Sibling covers */}
          <div className="mt-12">
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">
              Cover usually bought alongside this
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {siblings.map((c) => (
                <Link
                  key={c.slug}
                  href={`/insurance/${c.slug}`}
                  className="group rounded-2xl border border-[#E8E8E5] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0057C2]"
                >
                  <Shield size={16} className="mb-3 text-[#0057C2]" aria-hidden="true" />
                  <span className="block text-sm font-black leading-snug text-[#1A1A2E] group-hover:text-[#0057C2]">
                    {c.name}
                  </span>
                  <span className="mt-2 block text-xs leading-relaxed text-[#4A4A5E]">{c.cardBlurb}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Visible reviewer + regulatory position. Required, not decorative. */}
          <div className="mt-12 rounded-2xl border-l-4 border-[#0057C2] bg-white p-6">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]">
              How this page is produced
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4A5E]">
              Written by {SITE.legalName} and reviewed by{' '}
              <span className="font-bold text-[#1A1A2E]">{SITE.insurancePartner.name}</span> (FCA
              firm reference {SITE.insurancePartner.fcaFirmReference}).
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4A5E]">
              mybusinessdeals is an introducer, not an insurer and not an FCA-authorised broker.
              This page is general information about types of cover, not a personal recommendation
              or advice on which policy to buy. Any policy is arranged by, and you contract
              directly with, our FCA-authorised partner or their panel. Premium figures are
              indicative market ranges, never a quote.
            </p>
            <p className="mt-3 text-xs text-[#4A4A5E]">
              Last reviewed{' '}
              {new Date(cover.updatedAt).toLocaleDateString('en-GB', {
                day: 'numeric', month: 'long', year: 'numeric',
              })}.
            </p>
          </div>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related as never} heading="Next steps" />
    </main>
  )
}