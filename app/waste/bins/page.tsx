// app/waste/bins/page.tsx  (server component)
//
// Bin size hub, nested under /waste. Waste is the largest impression cluster
// in the Search Console export (519) and the site already ranks at position
// 2.2 for a bin-cost question — this gives that intent somewhere to land.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { getAllBins } from '../../lib/bins'
import { SITE } from '../../lib/site'
import { breadcrumbSchema, serviceSchema } from '../../lib/schema'

const PATH = '/waste/bins'

export const metadata: Metadata = {
  title: 'Commercial Bin Sizes & Costs 2026',
  description:
    'Commercial wheelie bin sizes compared — dimensions, capacity in bags and typical cost per lift for 240, 360, 660 and 1100 litre bins.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
}

export default function BinsHub() {
  const bins = getAllBins()
  const schema = [
    serviceSchema({
      name: 'Commercial bin hire and waste collection',
      description:
        'Commercial wheelie bin sizes, capacities and collection costs for UK businesses.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Waste collection', path: '/waste' },
      { name: 'Bin sizes', path: PATH },
    ]),
  ]

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/waste" className="hover:text-white">Waste collection</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Bin sizes</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Right bin. Right frequency.</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Commercial bin sizes and costs
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            Commercial waste is priced per lift, not per kilo. That single fact decides most of what
            you pay — a bin emptied half full costs the same as one emptied full.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="overflow-x-auto rounded-2xl border border-[#E8E8E5] bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Commercial bin sizes compared</caption>
              <thead>
                <tr className="bg-[#003E8A] text-white">
                  <th scope="col" className="px-5 py-3 text-xs font-semibold">Bin</th>
                  <th scope="col" className="px-5 py-3 text-xs font-semibold">Holds</th>
                  <th scope="col" className="px-5 py-3 text-xs font-semibold">Approx. size (H×W×D)</th>
                  <th scope="col" className="px-5 py-3 text-xs font-semibold">Wheels</th>
                </tr>
              </thead>
              <tbody>
                {bins.map((b) => (
                  <tr key={b.slug} className="border-b border-[#E8E8E5] last:border-0">
                    <th scope="row" className="px-5 py-3 font-bold text-[#0057C2]">
                      <Link href={`/waste/bins/${b.slug}`} className="underline decoration-[#0057C2]/30 underline-offset-2">
                        {b.litres}L
                      </Link>
                    </th>
                    <td className="px-5 py-3 text-[#4A4A5E]">{b.bagEquivalent}</td>
                    <td className="px-5 py-3 text-[#4A4A5E]">
                      {b.dimensions.height} × {b.dimensions.width} × {b.dimensions.depth} mm
                    </td>
                    <td className="px-5 py-3 text-[#4A4A5E]">{b.wheels}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#4A4A5E]">
            Dimensions are approximate and vary slightly between manufacturers. Collection typically
            costs £5–£30 per bin per lift depending on size, frequency and waste type — see{' '}
            <Link href="/blog/commercial-waste-collection-cost" className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2">
              commercial waste collection costs
            </Link>.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bins.map((b) => (
              <Link
                key={b.slug}
                href={`/waste/bins/${b.slug}`}
                className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-3xl font-black tracking-tight text-[#0057C2]">{b.litres}L</span>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A4A5E]">{b.cardBlurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0057C2]">
                  Details <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}