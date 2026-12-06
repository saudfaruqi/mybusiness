// app/energy/contract-end-date-checker/page.tsx  (server component)
//
// Highest-intent tool of the three. Somebody entering a contract end date is
// about to renew — the same audience the outbound calling list targets,
// arriving inbound instead of being dialled.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import Reveal from '../../../components/ui/Reveal'
import ContractEndDateChecker from '../../../components/calculators/ContractEndDateChecker'
import RelatedLinks from '../../../components/RelatedLinks'
import { SERVICES, supplierHub, tradesHub, guideLink } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema } from '../../lib/schema'

const PATH = '/energy/contract-end-date-checker'

export const metadata: Metadata = {
  title: 'Business Energy Contract End Date Checker',
  description:
    'Check when your business energy switching window opens, when notice is due, and what rolling onto deemed rates would cost you. Free UK tool.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Business Energy Contract End Date Checker | mybusinessdeals',
    description:
      'Find out when you can switch business energy without a penalty, and what deemed rates would cost if you miss the window.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

const FAQS = [
  {
    q: 'When can I switch business energy supplier without a penalty?',
    a: 'Most suppliers will let you agree a new contract up to 12 months before your current one ends, and British Gas and BG Lite up to 18 months, with the new supply starting on your existing end date. There is no early termination charge, because you are not leaving early. Switching mid-term usually does trigger a charge. The date that matters is your contract end date, not the date your renewal letter arrives.',
  },
  {
    q: 'What are deemed rates and why do they cost so much?',
    a: 'Deemed or out-of-contract rates are what you pay when no contract is in place: after one ends, or when you move into premises without agreeing terms. They commonly run 33–45p per kWh for electricity against 23–30p on a negotiated fixed contract, because the supplier is pricing the risk of a customer who could leave at any moment. There is no notice period on deemed rates, so you can move as soon as a new contract is agreed.',
  },
  {
    q: 'Where do I find my contract end date?',
    a: 'It is usually on your bill, and always on your original welcome letter or contract. If you cannot find either, ring your supplier and ask. They are required to tell you. Write it down somewhere you will see it 12 months before it lands, because missing it is the single most common avoidable cost in business energy.',
  },
  {
    q: 'What is a notice period and does it still apply?',
    a: 'Some business energy contracts require you to give notice before the end date if you intend to leave. Ofgem rules have limited automatic rollovers, but notice terms still vary by supplier and contract, so check your principal terms rather than assuming. Missing a notice deadline can mean rolling onto out-of-contract rates even if you had every intention of switching.',
  },
]

export default function ContractEndDateCheckerPage() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'Business Energy Contract End Date Checker',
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
      { name: 'Business energy', path: '/energy' },
      { name: 'Contract end date checker', path: PATH },
    ]),
    faqSchema(FAQS),
  ]

  const related = [
    SERVICES.energy,
    guideLink('when-can-you-switch-business-energy-supplier'),
    guideLink('how-to-switch-business-energy-supplier'),
    supplierHub,
    tradesHub,
  ].filter(Boolean)

  return (
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-16 lg:py-24">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-white/80">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/energy/" className="hover:text-white">Business energy</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-white" aria-current="page">Contract end date checker</span>
          </nav>
          <h1 className="text-[2.1rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">
            Business energy contract end date checker
          </h1>
          <div className="max-w-3xl">
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
              Most businesses that end up on deemed rates did not choose them. They missed a date.
              Enter yours and see exactly when your switching window opens, when notice is due, and
              what waiting would cost.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#calculator" className="btn-primary text-base px-7 py-[18px]">
                Check my dates
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/energy/" className="btn-ghost-light text-base px-7 py-[18px]">
                Compare business energy
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section id="calculator" className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-site">
          <ContractEndDateChecker />
        </div>
      </section>

      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="tool-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="tool-faq-heading" className="text-display-lg font-black text-ink">Switching window questions</h2>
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