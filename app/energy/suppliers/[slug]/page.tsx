// app/energy/suppliers/[slug]/page.tsx  (server component)
//
// REDESIGN (6 Nov 2026): plain brand hero with breadcrumbs. The visible trail
// used to stop at "Suppliers" while the JSON-LD ended at the supplier name;
// both now render the same trail array.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../../../components/ui/Breadcrumbs'
import Reveal from '../../../../components/ui/Reveal'
import { getTradeBySlug } from '../../../lib/trades'
import RelatedLinks from '../../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../../components/LeadCaptureBanner'
import { getAllSupplierSlugs, getSupplierBySlug } from '../../../lib/suppliers'
import { relatedFor } from '../../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../../lib/site'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../../lib/schema'

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return getAllSupplierSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const s = getSupplierBySlug(slug)
  if (!s) return {}
  return {
    title: s.title,
    description: s.description,
    alternates: { canonical: `${SITE.url}/energy/suppliers/${s.slug}/` },
    openGraph: {
    images: [OG_IMAGE], title: s.title, description: s.description, url: `${SITE.url}/energy/suppliers/${s.slug}/`, type: 'article' },
  }
}

export default async function SupplierPage({ params }: { params: Params }) {
  const { slug } = await params
  const supplier = getSupplierBySlug(slug)
  if (!supplier) notFound()

  const related = relatedFor('supplier', supplier.slug)
  const fitTrades = supplier.goodFitTrades
    .map((t) => getTradeBySlug(t))
    .filter((t): t is NonNullable<ReturnType<typeof getTradeBySlug>> => Boolean(t))

  // One trail drives both the visible breadcrumb and the JSON-LD.
  const trail: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Business energy', path: '/energy' },
    { name: 'Suppliers', path: '/energy/suppliers' },
    { name: supplier.name, path: `/energy/suppliers/${supplier.slug}` },
  ]

  const faqs = [
    {
      q: `Can I switch away from ${supplier.name} before my contract ends?`,
      a: `Most suppliers let you agree a new contract up to 12 months before your current one ends (British Gas and BG Lite up to 18 months) without paying an early termination charge, with the new supply starting on your existing end date. Leaving mid-term usually does trigger a charge. The date that matters is your contract end date, not your renewal letter date.`,
    },
    {
      q: `What happens if my ${supplier.name} contract ends and I do nothing?`,
      a: `You roll onto deemed or out-of-contract rates, which commonly run 33–45p per kWh for electricity against 23–30p on a negotiated fixed contract. It is the most expensive way to buy business energy and the single most common avoidable cost we see.`,
    },
    {
      q: `Does using a broker cost more than going to ${supplier.name} direct?`,
      a: `Not usually. Suppliers frequently offer brokers rates that are not available directly, because brokers bring them volume, which is why a broker-sourced contract is often cheaper than the direct renewal offer, not more expensive.`,
    },
  ]

  const schema = [
    serviceSchema({
      name: `${supplier.name} business energy comparison`,
      description: supplier.description,
      path: `/energy/suppliers/${supplier.slug}`,
      serviceType: 'Business energy brokerage',
    }),
    breadcrumbSchema(trail),
    faqSchema(faqs),
  ]

  return (
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={trail} className="mb-8" />
          <h1 className="max-w-4xl text-display-xl font-black">{supplier.name}</h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">{supplier.description}</p>
          <p className="mt-4 text-white">How we access them: {supplier.relationship.toLowerCase()}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#quote-form" className="btn-primary">
              Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href="/energy/suppliers/" className="btn-ghost-light">
              All suppliers
            </Link>
          </div>
        </div>
      </header>

      {/* Who they suit: large type, white */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="suits-heading">
        <div className="mx-auto max-w-site">
          <h2 id="suits-heading" className="max-w-3xl text-display-lg font-black text-ink">Who {supplier.name} suits</h2>
          <p className="mt-8 max-w-[65ch] text-xl leading-[1.75] text-ink sm:text-[1.375rem]">{supplier.suits}</p>
        </div>
      </section>

      {/* Contract mechanics: split on paper */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="mechanics-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="mechanics-heading" className="text-display-md font-black text-ink lg:sticky lg:top-28 lg:self-start">
            Contract mechanics worth knowing
          </h2>
          {/* A plain list: one point per line, no icon tiles */}
          <Reveal stagger as="ul" className="max-w-[65ch] list-disc space-y-5 pl-6 marker:text-energy">
            {supplier.contractNotes.map((n, i) => (
              <li key={i} className="pl-1 text-lg leading-relaxed text-ink">{n}</li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Good fit trades: brand field */}
      {fitTrades.length > 0 && (
        <section className="photo-band photo-interchange px-5 sm:px-8 py-14 sm:py-20 lg:py-24 text-white" aria-labelledby="fit-heading">
          <div className="mx-auto max-w-site">
            <h2 id="fit-heading" className="text-display-md font-black">Commonly a good fit for</h2>
            <Reveal stagger as="ul" className="mt-10 grid gap-3 md:grid-cols-3">
              {fitTrades.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/trades/${t.slug}/`}
                    className="group flex h-full items-center justify-between gap-4 rounded-3xl bg-brand-dark p-6 transition-colors hover:bg-white hover:text-ink"
                  >
                    <span className="text-xl font-black">{t.name}</span>
                    <ArrowRight size={20} aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* FAQ: matches the FAQPage schema above */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="supplier-faq-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="supplier-faq-heading" className="text-display-md font-black text-ink">
              Questions about {supplier.name}
            </h2>
            <p className="mt-6 max-w-[65ch] leading-relaxed text-ink-muted">
              mybusinessdeals is an independent introducer, not a supplier. We are not affiliated with
              or endorsed by {supplier.name}; supplier names are used to identify the contracts we
              broker.
            </p>
          </div>
          <Reveal stagger step={60} className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-3xl bg-white">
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
      <RelatedLinks links={related} heading="Next steps" />
    </main>
  )
}
