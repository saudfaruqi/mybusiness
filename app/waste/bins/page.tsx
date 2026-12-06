// app/waste/bins/page.tsx  (server component)
//
// Bin size hub, nested under /waste. Restyled 6 Nov 2026 to the new design
// (tone-separated sections, no eyebrows, cards, shadows or outlines).
// Waste is the largest impression cluster
// in the Search Console export (519) and the site already ranks at position
// 2.2 for a bin-cost question — this gives that intent somewhere to land.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { getAllBins } from '../../lib/bins'
import { SITE } from '../../lib/site'
import { breadcrumbSchema, serviceSchema } from '../../lib/schema'
import Reveal from '../../../components/ui/Reveal'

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
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[14px] font-semibold text-white">
            <Link href="/" className="hover:underline">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/waste/" className="hover:underline">Waste collection</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">Bin sizes</span>
          </nav>
          <h1 className="max-w-4xl text-[2.1rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">
            Commercial bin sizes and costs
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            Right bin, right frequency. Commercial waste is priced per lift, not per kilo. That single
            fact decides most of what you pay: a bin emptied half full costs the same as one emptied full.
          </p>
        </div>
      </header>

      {/* Big-number size picker */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bins-pick-heading">
        <div className="mx-auto max-w-site">
          <Reveal>
            <h2 id="bins-pick-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              Pick a bin size
            </h2>
          </Reveal>
          <Reveal stagger as="ul" className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {bins.map((b) => (
              <li key={b.slug}>
                <Link href={`/waste/bins/${b.slug}/`} className="group block">
                  <span className="inline-flex items-baseline gap-2 text-display-lg font-black text-brand group-hover:text-brand-dark">
                    {b.litres}L
                    <ArrowRight size={22} aria-hidden="true" className="self-center transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="mt-3 block max-w-[40ch] text-lg leading-relaxed text-ink">{b.cardBlurb}</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Comparison table on paper */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bins-table-heading">
        <div className="mx-auto max-w-site">
          <Reveal>
            <h2 id="bins-table-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              Bin sizes compared
            </h2>
          </Reveal>

          {/* Phones: one short entry per bin instead of a sideways-scrolling table. */}
          <Reveal stagger as="ul" className="mt-10 space-y-8 md:hidden">
            {bins.map((b) => (
              <li key={b.slug}>
                <Link href={`/waste/bins/${b.slug}/`} className="inline-flex min-h-[44px] items-center text-2xl font-black text-brand underline underline-offset-4 hover:text-brand-dark">
                  {b.litres}L
                </Link>
                <p className="text-lg leading-relaxed text-ink">
                  Holds {b.bagEquivalent}. About {b.dimensions.height} × {b.dimensions.width} × {b.dimensions.depth} mm (H×W×D), {b.wheels} wheels.
                </p>
              </li>
            ))}
          </Reveal>

          <Reveal className="mt-10 hidden overflow-x-auto rounded-3xl bg-white md:block">
            <table className="w-full text-left">
              <caption className="sr-only">Commercial bin sizes compared</caption>
              <thead>
                <tr className="bg-brand-soft text-ink">
                  <th scope="col" className="px-5 py-4 font-bold">Bin</th>
                  <th scope="col" className="px-5 py-4 font-bold">Holds</th>
                  <th scope="col" className="px-5 py-4 font-bold">Approx. size (H×W×D)</th>
                  <th scope="col" className="px-5 py-4 font-bold">Wheels</th>
                </tr>
              </thead>
              <tbody className="text-ink">
                {bins.map((b) => (
                  <tr key={b.slug} className="border-t border-line">
                    <th scope="row" className="px-5 py-4 font-bold">
                      <Link href={`/waste/bins/${b.slug}/`} className="text-brand underline underline-offset-2 hover:text-brand-dark">
                        {b.litres}L
                      </Link>
                    </th>
                    <td className="px-5 py-4">{b.bagEquivalent}</td>
                    <td className="px-5 py-4">
                      {b.dimensions.height} × {b.dimensions.width} × {b.dimensions.depth} mm
                    </td>
                    <td className="px-5 py-4">{b.wheels}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-8 max-w-[65ch] leading-relaxed text-ink">
            Dimensions are approximate and vary slightly between manufacturers. Collection typically
            costs £5–£30 per bin per lift depending on size, frequency and waste type. See{' '}
            <Link href="/blog/commercial-waste-collection-cost/" className="font-semibold text-brand underline underline-offset-2">
              commercial waste collection costs
            </Link>
            , or work out your own figure with the{' '}
            <Link href="/waste/bin-cost-calculator/" className="font-semibold text-brand underline underline-offset-2">
              bin cost calculator
            </Link>.
          </p>
        </div>
      </section>
    </main>
  )
}
