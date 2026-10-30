// app/waste/bin-cost-calculator/page.tsx  (server component)
//
// The calculator itself is a client component; everything around it —
// metadata, schema, FAQs, internal links — is static, so the page still ranks
// on its own. WebApplication schema rather than Article: this is a tool, and
// marking it as one is what gets it treated as a utility result.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import BinCostCalculator from '../../../components/calculators/BinCostCalculator'
import RelatedLinks from '../../../components/RelatedLinks'
import { SERVICES, binHub, tradesHub, guideLink } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema } from '../../lib/schema'

const PATH = '/waste/bin-cost-calculator'

export const metadata: Metadata = {
  title: 'Commercial Waste Cost Calculator',
  description:
    'Work out what your commercial bin collections cost per year, and whether you are paying to move empty space. Free UK bin lift cost calculator.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Commercial Waste Cost Calculator | mybusinessdeals',
    description:
      'Calculate your annual commercial waste collection cost and check whether your bin size and frequency are right-sized.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

const FAQS = [
  {
    q: 'How is commercial waste collection priced?',
    a: 'Per lift, not per kilo. You pay a charge each time a bin is emptied, regardless of how full it is. That is why a half-empty bin emptied weekly is one of the most expensive ways to buy waste collection, and why the fix is usually fewer or smaller lifts rather than a lower price per lift.',
  },
  {
    q: 'What is a good price per bin lift?',
    a: 'Typically £5–£30 per bin per collection depending on size, frequency, waste type and location. But the price per lift is the wrong thing to optimise on its own — a cheap lift on an over-sized bin still costs more than a fair lift on a right-sized one. Aim for a bin that is roughly three-quarters to completely full when it is emptied.',
  },
  {
    q: 'Can I just reduce my collection frequency?',
    a: 'Often yes, and it is usually the single biggest saving available. The constraint is storage space, odour and hygiene — food waste in particular cannot sit indefinitely. Segregating food waste and flattening cardboard usually frees up enough general waste capacity to drop a collection without any of those problems.',
  },
  {
    q: 'What happens if my bin is overflowing?',
    a: 'Most carriers charge for side waste, and some will refuse the collection entirely if the lid will not close. Those charges routinely cost more than simply going up a bin size would have. If your bin is overflowing before every collection, you are under-serviced and paying for it twice.',
  },
]

export default function BinCostCalculatorPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Commercial Waste Cost Calculator',
      url: `${SITE.url}${PATH}/`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Any',
      description: metadata.description,
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
      publisher: { '@id': `${SITE.url}/#organization` },
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Waste collection', path: '/waste' },
      { name: 'Cost calculator', path: PATH },
    ]),
    faqSchema(FAQS),
  ]

  const related = [SERVICES.waste, binHub, guideLink('commercial-waste-collection-cost'), tradesHub, SERVICES.services].filter(Boolean)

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
            <Link href="/waste" className="hover:text-white">Waste collection</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Cost calculator</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Free tool</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Commercial waste cost calculator
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            Commercial waste is priced per lift, not per kilo — so a half-full bin emptied weekly
            costs exactly the same as a full one. This works out what you are paying a year, and how
            much of it is spent moving air.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <BinCostCalculator />

          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1A1A2E]">
              Questions about commercial waste pricing
            </h2>
            <div className="space-y-4">
              {FAQS.map((f, i) => (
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
        </div>
      </section>

      <RelatedLinks links={related as never} heading="Next steps" />
    </main>
  )
}