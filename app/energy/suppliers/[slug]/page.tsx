// app/energy/suppliers/[slug]/page.tsx  (server component)

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Check } from 'lucide-react'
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

  const faqs = [
    {
      q: `Can I switch away from ${supplier.name} before my contract ends?`,
      a: `You can normally agree a new contract up to six months before your current one ends without paying an early termination charge, with the new supply starting on your existing end date. Leaving mid-term usually does trigger a charge. The date that matters is your contract end date, not your renewal letter date.`,
    },
    {
      q: `What happens if my ${supplier.name} contract ends and I do nothing?`,
      a: `You roll onto deemed or out-of-contract rates, which commonly run 33–45p per kWh for electricity against 23–30p on a negotiated fixed contract. It is the most expensive way to buy business energy and the single most common avoidable cost we see.`,
    },
    {
      q: `Does using a broker cost more than going to ${supplier.name} direct?`,
      a: `Our fee is commission paid by the supplier, built into the rate, and we are never paid by you. Suppliers frequently offer brokers rates that are not available directly, because brokers bring them volume — which is why a broker-sourced contract is often cheaper than the direct renewal offer, not more expensive.`,
    },
  ]

  const schema = [
    serviceSchema({
      name: `${supplier.name} business energy comparison`,
      description: supplier.description,
      path: `/energy/suppliers/${supplier.slug}`,
      serviceType: 'Business energy brokerage',
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business energy', path: '/energy' },
      { name: 'Suppliers', path: '/energy/suppliers' },
      { name: supplier.name, path: `/energy/suppliers/${supplier.slug}` },
    ]),
    faqSchema(faqs),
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
            <Link href="/energy" className="hover:text-white">Business energy</Link>
            <ChevronRight size={12} />
            <Link href="/energy/suppliers" className="hover:text-white">Suppliers</Link>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">
            {supplier.relationship}
          </p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {supplier.name}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">{supplier.description}</p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">Who {supplier.name} suits</h2>
            <p className="mt-4 text-sm leading-[1.7] text-[#4A4A5E]">{supplier.suits}</p>
          </div>

          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">Contract mechanics worth knowing</h2>
            <ul className="mt-5 space-y-3">
              {supplier.contractNotes.map((n, i) => (
                <li key={i} className="flex gap-3 text-sm leading-[1.7] text-[#4A4A5E]">
                  <Check size={16} className="mt-1 flex-none text-[#00C48C]" aria-hidden="true" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border-l-4 border-[#0057C2] bg-white p-6">
            <h2 className="text-base font-black text-[#1A1A2E]">Commonly a good fit for</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {supplier.goodFitTrades.map((t) => (
                <Link
                  key={t}
                  href={`/trades/${t}`}
                  className="rounded-full border border-[#0057C2] px-4 py-2 text-xs font-bold text-[#0057C2] transition-colors hover:bg-[#0057C2] hover:text-white"
                >
                  {t.replace(/-and-/g, ' & ').replace(/-/g, ' ')}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-2xl font-black tracking-tight text-[#1A1A2E]">
              {supplier.name}: frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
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

          <p className="text-xs leading-relaxed text-[#4A4A5E]">
            mybusinessdeals is an independent introducer, not a supplier. We are not affiliated with
            or endorsed by {supplier.name}; supplier names are used to identify the contracts we
            broker. We are paid commission by the supplier, never a fee by you.
          </p>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Next steps" />
    </main>
  )
}