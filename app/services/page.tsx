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
import { ArrowRight } from 'lucide-react'
import Reveal from '../../components/ui/Reveal'
import PlaceBand from '../../components/ui/PlaceBand'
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
      `Compare business energy, insurance, waste and broadband in one place. Independent, whole-of-market, one named advisor.`,
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

// Restyled 6 Nov 2026 to the new design. Accent classes are named tokens
// (broadband's old one-off purple is now brand blue).
const services = [
  {
    title: 'Business energy',
    href: '/energy/',
    blurb:
      `Compare business gas and electricity from ${SUPPLIER_COUNT}+ UK suppliers, and get off deemed or out-of-contract rates before they cost you.`,
    points: ['Whole-of-market benchmark', 'Renewal-date tracking', 'No price cap on business energy, so we watch it for you'],
  },
  {
    title: 'Business insurance',
    href: '/insurance/',
    blurb:
      "Public liability, employers' liability, professional indemnity and commercial cover, compared on price and what's actually covered.",
    points: ['Legally-required cover checked', 'Right limit for your contracts', 'Re-benchmarked at renewal'],
  },
  {
    title: 'Waste collection',
    href: '/waste/',
    blurb:
      'Right-size your bins and collections so you stop paying for lifts you don’t need, with your Duty of Care handled correctly.',
    points: ['General, recycling & hazardous', 'Duty of Care compliant', 'Flexible collection frequency'],
  },
  {
    title: 'Business broadband',
    href: '/broadband/',
    blurb:
      'Business fibre, leased lines and connectivity compared: the right speed and SLA for how your business actually works.',
    points: ['Broadband vs leased line', 'Guaranteed fix-time SLAs', 'Minimal-downtime switching'],
  },
]

const differentiators = [
  {
    title: 'One named advisor',
    desc: 'The same person handles every renewal across every service. No call-centre queue, no repeating yourself.',
  },
  {
    title: 'Free to use',
    desc: 'The comparison and the benchmark cost you nothing, and there is nothing to sign until you choose to switch.',
  },
  {
    title: 'Independent & whole-of-market',
    desc: `We don't sell energy, insurance or anything else. We compare ${SUPPLIER_COUNT}+ providers and tell you if your current deal is already fair.`,
  },
]

const steps = [
  { title: 'Send us a recent bill', desc: 'One bill per service tells us your rates, usage and renewal dates. No long forms.' },
  { title: 'We benchmark the market', desc: 'We compare your rates against the whole market and show you what businesses like yours actually pay.' },
  { title: 'You decide: switch or stay', desc: 'If your deal is already competitive, we tell you. If not, we handle the switch end to end.' },
]

const guides = [
  { href: '/blog/business-energy-rates/', title: 'Business Energy Rates 2026: What UK Businesses Are Paying Per kWh' },
  { href: '/blog/business-insurance-guide/', title: 'Business Insurance in the UK: Cover, Cost and Claims Explained' },
  { href: '/blog/commercial-waste-collection-cost/', title: 'How Much Does Commercial Waste Collection Cost in the UK?' },
  { href: '/blog/business-broadband-vs-leased-line/', title: 'Business Broadband vs Leased Line: Cost, Speed and Which You Need' },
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

      <main className="bg-white">
        {/* Hero */}
        <section className="bg-brand text-white pt-[68px] lg:pt-[80px]">
          <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-20">
            <h1 className="text-[1.65rem] leading-[1.05] tracking-tight font-black sm:text-display-lg">
              Compare business energy, insurance, waste &amp; broadband in one place
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
              {SITE.name} is an independent, whole-of-market broker for UK businesses.
              We benchmark your business overheads across {SUPPLIER_COUNT}+ suppliers,
              handle the switch, and put the same named advisor on every renewal.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact/" className="btn-primary text-base px-7 py-[18px]">
                Get my free benchmark review
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href="#services-hub" className="btn-ghost-light text-base px-7 py-[18px]">
                See the four services
              </a>
            </div>
          </div>
        </section>

        <PlaceBand photo="market-place-bolton" />

        {/* Services: one wide row each, text only, separated by space */}
        <section id="services-hub" className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28 scroll-mt-20" aria-labelledby="services-hub-heading">
          <div className="mx-auto max-w-site">
            <h2 id="services-hub-heading" className="max-w-3xl text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              Four business costs, one place to compare them
            </h2>

            <Reveal stagger className="mt-14 space-y-16 lg:mt-20 lg:space-y-20">
              {services.map(svc => (
                <article
                  key={svc.href}
                  className="grid gap-6 lg:grid-cols-[42%_1fr] lg:gap-0"
                >
                  <div className="lg:pr-12">
                    <h3 className="text-display-md font-black text-ink">
                      <Link href={svc.href} className="hover:text-brand">{svc.title}</Link>
                    </h3>
                  </div>
                  <div className="flex flex-col gap-6">
                    <p className="max-w-[60ch] text-lg leading-relaxed text-ink">{svc.blurb}</p>
                    <ul className="list-disc space-y-2 pl-5 text-lg text-ink marker:text-ink-subtle">
                      {svc.points.map(p => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                    <Link href={svc.href} className="btn-blue self-start">
                      Compare {svc.title.toLowerCase()}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Why one broker: full-width brand field, three columns of text */}
        <section className="photo-band photo-interchange px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white" aria-labelledby="why-one-heading">
          <div className="mx-auto max-w-site">
            <h2 id="why-one-heading" className="max-w-3xl text-[1.75rem] leading-tight font-black sm:text-display-lg">
              Why use one broker for everything
            </h2>
            <Reveal stagger as="ul" className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
              {differentiators.map(d => (
                <li key={d.title}>
                  <h3 className="text-2xl font-black">{d.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white">{d.desc}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* How it works: heading left, ordered list right */}
        <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="how-heading">
          <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <h2 id="how-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              How it works
            </h2>
            <Reveal stagger as="ol" className="space-y-10">
              {steps.map(s => (
                <li key={s.title}>
                  <h3 className="text-2xl font-black text-ink">{s.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-ink">{s.desc}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Guides — internal-linking bridge into the blog's per-service pillar
            posts. This is the site's #2 authority page (after the homepage)
            and previously linked to nothing outside the four service pages
            themselves — nothing routed its authority into /blog at all. */}
        <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="guides-heading">
          <div className="mx-auto max-w-site">
            <h2 id="guides-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              A cost guide for each service
            </h2>
            <Reveal stagger as="ul" className="mt-12 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {guides.map(g => (
                <li key={g.href}>
                  <Link href={g.href} className="inline-flex min-h-[44px] items-center text-xl font-bold leading-snug text-ink underline decoration-line underline-offset-4 hover:text-brand hover:decoration-brand">
                    {g.title}
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CTA: full-width soft brand field */}
        <section className="bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-site">
            <h2 className="max-w-3xl text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              See what your business should be paying
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink">
              Send us a recent bill for any of the four and we&rsquo;ll benchmark it against the
              market. Whether or not you switch through us, you&rsquo;ll know exactly where you stand.
            </p>
            <Link href="/contact/" className="btn-blue mt-8">
              Get in touch
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
