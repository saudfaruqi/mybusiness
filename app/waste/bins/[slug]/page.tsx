// app/waste/bins/[slug]/page.tsx  (server component)

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, Check, AlertTriangle } from 'lucide-react'
import Reveal from '../../../../components/ui/Reveal'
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
      a: `Roughly ${bin.bagEquivalent}. That is a working guide rather than a precise figure. How much you actually fit depends on whether your waste is compacted and whether bulky items like unflattened cardboard are going in.`,
    },
    {
      q: `How much does a ${bin.litres} litre bin cost to empty?`,
      a: `Commercial waste is priced per lift, typically £5–£30 per bin per collection depending on size, frequency and waste type. Because you pay per lift rather than per kilo, the number that matters is how full the bin is when it is emptied, not the headline price.`,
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
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto grid max-w-site gap-12 px-5 sm:px-8 py-14 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16 lg:py-24">
          <div>
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[14px] font-semibold text-white">
              <Link href="/" className="hover:underline">Home</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href="/waste/" className="hover:underline">Waste</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <Link href="/waste/bins/" className="hover:underline">Bin sizes</Link>
            </nav>
            <h1 className="text-[2.1rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">
              {bin.name}
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">{bin.description}</p>
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-6 rounded-3xl bg-brand-dark p-6 sm:p-8">
            {[
              ['Capacity', `${bin.litres}L`],
              ['Holds', bin.bagEquivalent.replace('around ', '')],
              ['Wheels', String(bin.wheels)],
              ['Width', `${bin.dimensions.width}mm`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[14px] font-semibold text-white">{k}</dt>
                <dd className="mt-1 text-2xl font-black text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="suits-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <h2 id="suits-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              Who a {bin.litres}L bin suits
            </h2>
            <Reveal stagger as="ul" className="mt-8 space-y-4">
              {bin.suitsFor.map((s, i) => (
                <li key={i} className="flex gap-3 text-lg leading-relaxed text-ink">
                  <Check size={20} className="mt-1 flex-none text-energy" aria-hidden="true" />
                  <span>{s}</span>
                </li>
              ))}
            </Reveal>
            <p className="mt-6 leading-relaxed text-ink">
              Commonly used for: {bin.commonStreams.join(', ').toLowerCase()}.
            </p>
          </div>

          <div className="self-start rounded-3xl bg-paper p-6 sm:p-8">
            <h2 className="flex items-center gap-2 text-xl font-black text-ink">
              <AlertTriangle size={20} className="text-waste" aria-hidden="true" />
              Before you order this size
            </h2>
            <p className="mt-3 leading-relaxed text-ink">{bin.watchOut}</p>
          </div>
        </div>
      </section>

      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bin-faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="bin-faq-heading" className="text-[1.6rem] leading-tight font-black text-ink sm:text-display-md">
            {bin.name}: frequently asked questions
          </h2>
          {/* All answers open: they are short, and the FAQPage schema describes them. */}
          <dl className="mt-10 grid gap-10">
            {faqs.map((f, i) => (
              <Reveal key={i}>
                <dt className="text-xl font-black leading-snug text-ink">{f.q}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-ink">{f.a}</dd>
              </Reveal>
            ))}
          </dl>

          <h2 className="mt-16 text-2xl font-black text-ink">Compare with other sizes</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {others.map((b) => (
              <li key={b.slug}>
                <Link href={`/waste/bins/${b.slug}/`} className="btn-ghost bg-white">
                  {b.litres}L bin
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-12 leading-relaxed text-ink">
            Duty of Care applies to you as the waste producer regardless of bin size or volume. You
            must use a registered carrier and be able to produce waste transfer notes on request.
            Questions? Call <a href={`tel:${SITE.phoneE164}`} className="font-semibold text-brand underline underline-offset-2">{SITE.phone}</a>.
          </p>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Next steps" />
    </main>
  )
}
