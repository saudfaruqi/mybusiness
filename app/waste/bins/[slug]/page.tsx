// app/waste/bins/[slug]/page.tsx  (server component)

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Check, AlertTriangle } from 'lucide-react'
import RelatedLinks from '../../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../../components/LeadCaptureBanner'
import { getAllBinSlugs, getBinBySlug, getOtherBins } from '../../../lib/bins'
import { relatedFor } from '../../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../../lib/site'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../../lib/schema'

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return getAllBinSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const b = getBinBySlug(slug)
  if (!b) return {}
  return {
    title: b.title,
    description: b.description,
    alternates: { canonical: `${SITE.url}/waste/bins/${b.slug}/` },
    openGraph: {
    images: [OG_IMAGE], title: b.title, description: b.description, url: `${SITE.url}/waste/bins/${b.slug}/`, type: 'article' },
  }
}

export default async function BinPage({ params }: { params: Params }) {
  const { slug } = await params
  const bin = getBinBySlug(slug)
  if (!bin) notFound()

  const related = relatedFor('bin', bin.slug)
  const others = getOtherBins(bin)

  const faqs = [
    {
      q: `What are the dimensions of a ${bin.litres} litre bin?`,
      a: `Approximately ${bin.dimensions.height}mm high, ${bin.dimensions.width}mm wide and ${bin.dimensions.depth}mm deep, on ${bin.wheels} wheels. Dimensions vary slightly between manufacturers, so measure your access route and bin store against the actual bin your carrier supplies rather than a generic figure.`,
    },
    {
      q: `How many bin bags fit in a ${bin.litres} litre bin?`,
      a: `Roughly ${bin.bagEquivalent}. That is a working guide rather than a precise figure — how much you actually fit depends on whether your waste is compacted and whether bulky items like unflattened cardboard are going in.`,
    },
    {
      q: `How much does a ${bin.litres} litre bin cost to empty?`,
      a: `Commercial waste is priced per lift, typically £5–£30 per bin per collection depending on size, frequency and waste type. Because you pay per lift rather than per kilo, the number that matters is how full the bin is when it is emptied — not the headline price.`,
    },
  ]

  const schema = [
    serviceSchema({
      name: `${bin.name} hire and collection`,
      description: bin.description,
      path: `/waste/bins/${bin.slug}`,
      serviceType: 'Commercial waste collection',
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Waste collection', path: '/waste' },
      { name: 'Bin sizes', path: '/waste/bins' },
      { name: bin.name, path: `/waste/bins/${bin.slug}` },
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
            <Link href="/waste" className="hover:text-white">Waste</Link>
            <ChevronRight size={12} />
            <Link href="/waste/bins" className="hover:text-white">Bin sizes</Link>
          </nav>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {bin.name}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">{bin.description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ['Capacity', `${bin.litres}L`],
              ['Holds', bin.bagEquivalent.replace('around ', '')],
              ['Wheels', String(bin.wheels)],
              ['Width', `${bin.dimensions.width}mm`],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-white/10 p-3">
                <dt className="text-[9px] font-black uppercase tracking-[0.2em] text-white/60">{k}</dt>
                <dd className="mt-1 text-sm font-bold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-10">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">Who a {bin.litres}L bin suits</h2>
            <ul className="mt-5 space-y-3">
              {bin.suitsFor.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm leading-[1.7] text-[#4A4A5E]">
                  <Check size={16} className="mt-1 flex-none text-[#00C48C]" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-[1.7] text-[#4A4A5E]">
              Commonly used for: {bin.commonStreams.join(', ').toLowerCase()}.
            </p>
          </div>

          <div className="rounded-2xl border-l-4 border-[#FFB547] bg-[#FFF6E8] p-6">
            <h2 className="flex items-center gap-2 text-base font-black text-[#1A1A2E]">
              <AlertTriangle size={16} className="text-[#FFB547]" aria-hidden="true" />
              Before you order this size
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#4A4A5E]">{bin.watchOut}</p>
          </div>

          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">Compare with other sizes</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {others.map((b) => (
                <Link
                  key={b.slug}
                  href={`/waste/bins/${b.slug}`}
                  className="rounded-full border border-[#0057C2] px-4 py-2 text-xs font-bold text-[#0057C2] transition-colors hover:bg-[#0057C2] hover:text-white"
                >
                  {b.litres}L bin
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-2xl font-black tracking-tight text-[#1A1A2E]">
              {bin.name}: frequently asked questions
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
            Duty of Care applies to you as the waste producer regardless of bin size or volume. You
            must use a registered carrier and be able to produce waste transfer notes on request.
            Questions? Call {SITE.phone}.
          </p>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Next steps" />
    </main>
  )
}