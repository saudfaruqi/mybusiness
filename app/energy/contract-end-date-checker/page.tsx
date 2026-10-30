// app/energy/contract-end-date-checker/page.tsx  (server component)
//
// Highest-intent tool of the three. Somebody entering a contract end date is
// about to renew — the same audience the outbound calling list targets,
// arriving inbound instead of being dialled.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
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
    a: 'Generally you can agree a new contract up to about six months before your current one ends, with the new supply starting on your existing end date — no early termination charge, because you are not leaving early. Switching mid-term usually does trigger a charge. The date that matters is your contract end date, not the date your renewal letter arrives.',
  },
  {
    q: 'What are deemed rates and why do they cost so much?',
    a: 'Deemed or out-of-contract rates are what you pay when no contract is in place — after one ends, or when you move into premises without agreeing terms. They commonly run 33–45p per kWh for electricity against 23–30p on a negotiated fixed contract, because the supplier is pricing the risk of a customer who could leave at any moment. There is no notice period on deemed rates, so you can move as soon as a new contract is agreed.',
  },
  {
    q: 'Where do I find my contract end date?',
    a: 'It is usually on your bill, and always on your original welcome letter or contract. If you cannot find either, ring your supplier and ask — they are required to tell you. Write it down somewhere you will see it six months before it lands, because missing it is the single most common avoidable cost in business energy.',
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
            <span className="text-white/80">Contract end date checker</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Free tool</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Business energy contract end date checker
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">
            Most businesses that end up on deemed rates did not choose them — they missed a date.
            Enter yours and see exactly when your switching window opens, when notice is due, and
            what waiting would cost.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <ContractEndDateChecker />

          <div className="mt-12">
            <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1A1A2E]">
              Switching windows: common questions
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