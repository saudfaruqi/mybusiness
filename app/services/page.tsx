// app/services/page.tsx
//
// SERVER COMPONENT — no 'use client'. Fully server-rendered (no GSAP/state
// needed), so the whole page is in the initial HTML for crawlers and is fast.
//
// WHY THIS PAGE EXISTS
//  1. A single hub that names all four services, targeting the head/brand
//     terms the individual pages don't ("business utility broker UK",
//     "compare business energy insurance waste broadband", "one broker").
//  2. Internal-linking hub: it links to every service page in-content, which
//     strengthens their crawl/indexing and passes relevance between them.

import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap, Shield, Recycle, Wifi, UserCheck, ScrollText, PhoneOff, ArrowRight, Check } from 'lucide-react'
import { SITE, SUPPLIER_COUNT, OG_IMAGE } from '../lib/site'
import { serviceSchema, breadcrumbSchema } from '../lib/schema'

const PATH = '/services'

export const metadata: Metadata = {
  title: 'Business Cost Comparison Services',
  description:
    `One independent UK broker for business energy, insurance, waste and broadband. Whole-of-market comparison from ${SUPPLIER_COUNT}+ suppliers.`,
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'One Broker for Every Business Utility | mybusinessdeals',
    description:
      `Compare business energy, insurance, waste and broadband in one place. Independent, whole-of-market, paid by suppliers — never by you.`,
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

const services = [
  {
    title: 'Business energy',
    href: '/energy',
    icon: Zap,
    accent: '#00A876',
    iconBg: '#ECFDF5',
    blurb:
      'Compare business gas and electricity from 30+ UK suppliers, and get off deemed or out-of-contract rates before they cost you.',
    points: ['Whole-of-market benchmark', 'Renewal-date tracking', 'No price cap on business energy — we watch it for you'],
  },
  {
    title: 'Business insurance',
    href: '/insurance',
    icon: Shield,
    accent: '#0057C2',
    iconBg: '#E0ECFB',
    blurb:
      "Public liability, employers' liability, professional indemnity and commercial cover — compared on price and what's actually covered.",
    points: ['Legally-required cover checked', 'Right limit for your contracts', 'Re-benchmarked at renewal'],
  },
  {
    title: 'Waste collection',
    href: '/waste',
    icon: Recycle,
    accent: '#D9631A',
    iconBg: '#FFF7ED',
    blurb:
      'Right-size your bins and collections so you stop paying for lifts you don’t need — with your Duty of Care handled correctly.',
    points: ['General, recycling & hazardous', 'Duty of Care compliant', 'Flexible collection frequency'],
  },
  {
    title: 'Business broadband',
    href: '/broadband',
    icon: Wifi,
    accent: '#7C3AED',
    iconBg: '#F3E8FF',
    blurb:
      'Business fibre, leased lines and connectivity compared — the right speed and SLA for how your business actually works.',
    points: ['Broadband vs leased line', 'Guaranteed fix-time SLAs', 'Minimal-downtime switching'],
  },
]

const differentiators = [
  {
    icon: UserCheck,
    title: 'One named advisor',
    desc: 'The same person handles every renewal across every service. No call-centre queue, no repeating yourself.',
  },
  {
    icon: ScrollText,
    title: 'Paid by suppliers, never you',
    desc: 'Our comparison is free. We earn a commission from the supplier only when you switch — disclosed to you in writing before you sign.',
  },
  {
    icon: PhoneOff,
    title: 'Independent & whole-of-market',
    desc: `We don't sell energy, insurance or anything else. We compare ${SUPPLIER_COUNT}+ providers and tell you if your current deal is already fair.`,
  },
]

const steps = [
  { n: '01', title: 'Send us a recent bill', desc: 'One bill per service tells us your rates, usage and renewal dates. No long forms.' },
  { n: '02', title: 'We benchmark the market', desc: 'We compare your rates against the whole market and show you what businesses like yours actually pay.' },
  { n: '03', title: 'You decide — switch or stay', desc: 'If your deal is already competitive, we tell you. If not, we handle the switch end to end.' },
]

export default function Page() {
  const schema = [
    serviceSchema({
      name: 'Business utility comparison',
      description:
        'Independent, whole-of-market comparison of business energy, insurance, waste collection and broadband for UK businesses.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Services', path: PATH },
    ]),
  ]

  return (
    <>
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <main className="bg-[#F5F5F2]">
        {/* Hero */}
        <section className="bg-[#0057C2] px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-16 lg:pb-20">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFB547] mb-5">
              One broker, every utility
            </p>
            <h1 className="text-4xl lg:text-6xl font-black text-white leading-[1.03] tracking-tight mb-6">
              Compare business energy, insurance, waste &amp;{' '}
              <span className="text-[#F0EDD5]">broadband</span> in one place
            </h1>
            <p className="text-base lg:text-lg text-white/85 max-w-2xl mb-4 leading-relaxed">
              {SITE.name} is an independent, whole-of-market broker for UK businesses.
              We benchmark your business overheads across {SUPPLIER_COUNT}+ suppliers,
              handle the switch, and put the same named advisor on every renewal.
            </p>
            <p className="text-sm text-white/70 max-w-2xl mb-10">
              Independent. Whole-of-market. Paid by suppliers — never by you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#FFB547] text-[#1A1A2E] font-black text-sm uppercase tracking-wider px-8 py-4 rounded-full hover:bg-[#e8a030] transition-colors"
            >
              Get my free benchmark review
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Services grid */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 lg:py-20" aria-labelledby="services-hub-heading">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">What we compare</p>
              <h2 id="services-hub-heading" className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E]">
                Four business costs, one place to compare them
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map(svc => {
                const Icon = svc.icon
                return (
                  <div
                    key={svc.href}
                    className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border-b-4 flex flex-col"
                    style={{ borderBottomColor: svc.accent }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="flex items-center justify-center w-11 h-11 rounded-xl"
                        style={{ backgroundColor: svc.iconBg, color: svc.accent }}
                      >
                        <Icon size={20} strokeWidth={2.2} aria-hidden="true" />
                      </div>
                      <h3 className="font-black text-lg text-[#1A1A2E]">{svc.title}</h3>
                    </div>
                    <p className="text-sm text-[#4A4A5E] leading-relaxed mb-5">{svc.blurb}</p>
                    <ul className="space-y-2 mb-6">
                      {svc.points.map(p => (
                        <li key={p} className="flex items-start gap-2 text-sm text-[#4A4A5E]">
                          <Check size={16} className="mt-0.5 shrink-0" style={{ color: svc.accent }} aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={svc.href}
                      className="mt-auto inline-flex items-center gap-2 text-sm font-black uppercase tracking-wide"
                      style={{ color: svc.accent }}
                    >
                      Compare {svc.title.toLowerCase()}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Why one broker */}
        <section className="bg-[#0057C2] px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Why use one broker for everything
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {differentiators.map(d => {
                const Icon = d.icon
                return (
                  <div key={d.title} className="bg-white rounded-2xl p-6 sm:p-8 text-center">
                    <div className="flex justify-center mb-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#E0ECFB] flex items-center justify-center text-[#0057C2]">
                        <Icon size={22} aria-hidden="true" />
                      </div>
                    </div>
                    <h3 className="font-bold text-base mb-3 text-[#1A1A2E]">{d.title}</h3>
                    <p className="text-sm text-[#4A4A5E] leading-relaxed">{d.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Process</p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E]">How it works</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map(s => (
                <div key={s.n} className="bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#FFB547]">
                  <span className="block text-6xl font-black text-[#E0ECFB] leading-none mb-4 select-none">{s.n}</span>
                  <h3 className="font-bold text-base mb-3 text-[#1A1A2E]">{s.title}</h3>
                  <p className="text-sm text-[#4A4A5E] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guides — internal-linking bridge into the blog's per-service pillar
            posts. This is the site's #2 authority page (after the homepage)
            and previously linked to nothing outside the four service pages
            themselves — nothing routed its authority into /blog at all. */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 lg:py-20 bg-[#F5F5F2]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Guides</p>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E]">
                A cost guide for each service
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link href="/blog/business-energy-rates" className="group block bg-white rounded-2xl border border-[#E5E5E0] p-6 hover:border-[#0057C2] transition-colors duration-200">
                <p className="text-xs font-bold uppercase tracking-widest text-[#00A876] mb-3">Energy</p>
                <p className="font-bold text-sm text-[#1A1A2E] leading-snug group-hover:text-[#0057C2] transition-colors duration-200">
                  Business Energy Rates 2026: What UK Businesses Are Paying Per kWh
                </p>
              </Link>
              <Link href="/blog/business-insurance-guide" className="group block bg-white rounded-2xl border border-[#E5E5E0] p-6 hover:border-[#0057C2] transition-colors duration-200">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0057C2] mb-3">Insurance</p>
                <p className="font-bold text-sm text-[#1A1A2E] leading-snug group-hover:text-[#0057C2] transition-colors duration-200">
                  Business Insurance in the UK: Cover, Cost and Claims Explained
                </p>
              </Link>
              <Link href="/blog/commercial-waste-collection-cost" className="group block bg-white rounded-2xl border border-[#E5E5E0] p-6 hover:border-[#0057C2] transition-colors duration-200">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D9631A] mb-3">Waste</p>
                <p className="font-bold text-sm text-[#1A1A2E] leading-snug group-hover:text-[#0057C2] transition-colors duration-200">
                  How Much Does Commercial Waste Collection Cost in the UK?
                </p>
              </Link>
              <Link href="/blog/business-broadband-vs-leased-line" className="group block bg-white rounded-2xl border border-[#E5E5E0] p-6 hover:border-[#0057C2] transition-colors duration-200">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0057C2] mb-3">Broadband</p>
                <p className="font-bold text-sm text-[#1A1A2E] leading-snug group-hover:text-[#0057C2] transition-colors duration-200">
                  Business Broadband vs Leased Line: Cost, Speed and Which You Need
                </p>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-4xl mx-auto text-center bg-white rounded-3xl p-10 sm:p-14 border-t-4 border-[#FFB547]">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E] mb-4">
              See what your business should be paying
            </h2>
            <p className="text-sm text-[#4A4A5E] max-w-lg mx-auto mb-8 leading-relaxed">
              Send us a recent bill for any of the four and we&rsquo;ll benchmark it against the
              market. Whether or not you switch through us, you&rsquo;ll know exactly where you stand.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0057C2] text-white font-black text-sm uppercase tracking-wider px-8 py-4 rounded-full hover:bg-[#003E8A] transition-colors"
            >
              Get in touch
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}