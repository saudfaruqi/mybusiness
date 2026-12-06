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
import { ChevronRight, ArrowRight } from 'lucide-react'
import PostBody from '../../../components/blog/PostBody'
import RelatedLinks from '../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../components/LeadCaptureBanner'
import { getAllCoverSlugs, getCoverBySlug, getRelatedCovers } from '../../lib/covers'
import { SERVICES, tradeLink, guideLink } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../lib/schema'
import { slugify } from '../../lib/posts'
import Reveal from '../../../components/ui/Reveal'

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
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[14px] font-semibold text-white">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/insurance/" className="hover:underline">Business insurance</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{cover.shortName}</span>
          </nav>

          <h1 className="max-w-4xl text-[2.1rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">{cover.name}</h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            <strong className="font-bold">{cover.status}.</strong> {cover.description}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#quote-form" className="btn-primary text-base px-7 py-[18px]">
              Get a quote <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#cover-faqs" className="btn-ghost-light text-base px-7 py-[18px]">
              Common questions
            </a>
          </div>
        </div>
      </header>

      <section className="bg-white px-5 sm:px-8 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[42rem]">
          <PostBody blocks={cover.intro} />
          <PostBody blocks={cover.body} />
        </div>
      </section>

      {/* FAQs, visible and matching the FAQPage schema above. All open,
          question left, answer right, as on the homepage. */}
      <section id="cover-faqs" className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="cover-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="cover-faq-heading" className="text-[1.6rem] leading-tight font-black text-ink sm:text-display-md">
            {cover.name} FAQs
          </h2>
          <dl className="mt-12 grid gap-12 lg:gap-14">
            {cover.faqs.map((f, i) => (
              <Reveal key={i} id={slugify(f.q)} className="grid gap-3 scroll-mt-24 lg:grid-cols-[42%_1fr]">
                <dt className="text-xl font-black leading-snug text-ink lg:pr-12">{f.q}</dt>
                <dd className="max-w-[62ch] text-lg leading-relaxed text-ink">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Sibling covers */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="siblings-heading">
        <div className="mx-auto max-w-site">
          <h2 id="siblings-heading" className="text-[1.6rem] leading-tight font-black text-ink sm:text-display-md">
            Cover usually bought alongside this
          </h2>
          <Reveal stagger as="ul" className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-3">
            {siblings.map((c) => (
              <li key={c.slug}>
                <Link href={`/insurance/${c.slug}/`} className="group block">
                  <span className="block text-xl font-black leading-snug text-ink group-hover:text-brand">{c.name}</span>
                  <span className="mt-2 block leading-relaxed text-ink">{c.cardBlurb}</span>
                  <span className="link-arrow mt-3 min-h-[44px] text-sm">
                    Read the guide <ArrowRight size={15} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>

          {/* Visible reviewer + regulatory position. Required, not decorative. */}
          <div className="mt-16 rounded-3xl bg-brand-soft p-6 sm:p-10">
            <p className="text-lg font-black text-ink">How this page is produced</p>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink">
              Written by {SITE.legalName} and reviewed by{' '}
              <span className="font-bold text-ink">{SITE.insurancePartner.name}</span> (FCA
              firm reference {SITE.insurancePartner.fcaFirmReference}).
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink">
              mybusinessdeals is an introducer, not an insurer and not an FCA-authorised broker.
              This page is general information about types of cover, not a personal recommendation
              or advice on which policy to buy. Any policy is arranged by, and you contract
              directly with, our FCA-authorised partner or their panel. Premium figures are
              indicative market ranges, never a quote.
            </p>
            <p className="mt-3 text-sm text-ink-muted">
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
