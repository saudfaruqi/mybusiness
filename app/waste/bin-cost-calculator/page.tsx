// app/waste/bin-cost-calculator/page.tsx  (server component)
//
// The calculator itself is a client component; everything around it —
// metadata, schema, FAQs, internal links — is static, so the page still ranks
// on its own. WebApplication schema rather than Article: this is a tool, and
// marking it as one is what gets it treated as a utility result.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import Reveal from '../../../components/ui/Reveal'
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
    a: 'Typically £5–£30 per bin per collection depending on size, frequency, waste type and location. But the price per lift is the wrong thing to optimise on its own. A cheap lift on an over-sized bin still costs more than a fair lift on a right-sized one. Aim for a bin that is roughly three-quarters to completely full when it is emptied.',
  },
  {
    q: 'Can I just reduce my collection frequency?',
    a: 'Often yes, and it is usually the single biggest saving available. The constraint is storage space, odour and hygiene, and food waste in particular cannot sit indefinitely. Segregating food waste and flattening cardboard usually frees up enough general waste capacity to drop a collection without any of those problems.',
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
            <span aria-current="page">Cost calculator</span>
          </nav>
          <h1 className="max-w-4xl text-[2.1rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">
            Commercial waste cost calculator
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            Commercial waste is priced per lift, not per kilo, so a half-full bin emptied weekly
            costs exactly the same as a full one. This free tool works out what you are paying a
            year, and how much of it is spent moving air.
          </p>
        </div>
      </header>

      <section className="bg-white px-5 sm:px-8 py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <BinCostCalculator />
        </div>
      </section>

      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="calc-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="calc-faq-heading" className="text-display-lg font-black text-ink">Waste pricing questions</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink">
            Rather talk it through? Speak to an advisor, Monday to Friday, 9am to 5pm, on{' '}
            <a href={`tel:${SITE.phoneE164}`} className="whitespace-nowrap font-bold underline underline-offset-4 hover:text-brand">{SITE.phone}</a>.
          </p>
          <dl className="mt-14 grid gap-12 lg:gap-14">
            {FAQS.map((f) => (
              <Reveal key={f.q} className="grid gap-3 lg:grid-cols-[42%_1fr]">
                <dt className="text-xl font-black leading-snug text-ink lg:pr-12">{f.q}</dt>
                <dd className="max-w-[62ch] text-lg leading-relaxed text-ink">{f.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <RelatedLinks links={related as never} heading="Next steps" />
    </main>
  )
}
