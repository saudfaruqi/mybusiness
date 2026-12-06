'use client'

// app/about/AboutClient.tsx
//
// REDESIGN (6 Nov 2026), plain house style.
//  • No photo on the critical path: the H1 is the LCP element.
//  • H1 shortened to two lines (owner's rule: every heading fits in two
//    lines on a phone). Was "We Built This Because Business Deserves Better."
//  • The per-element GSAP "rise on scroll" timelines are replaced with the
//    shared <Reveal>. Nothing starts at opacity 0 any more.
//  • No eyebrows, badges, gradients, orbs, shadows or icon-card rows.
//    Surfaces are separated by background tone only.
//  • Company / registration details are no longer repeated here (owner's
//    decision, 6 Nov 2026): the footer carries the single disclosure line.
//  • Figures and claims unchanged. Em-dashes in the copy replaced.

import Link from 'next/link'
import { ArrowRight, Phone } from 'lucide-react'
import { SITE } from '../lib/site'
import Reveal from '../../components/ui/Reveal'
import PlaceBand from '../../components/ui/PlaceBand'

const stats = [
  { value: '2,000+', label: 'UK businesses helped' },
  { value: '30+', label: 'Suppliers compared' },
  { value: '5 min', label: 'Average quote time' },
]

const values = [
  { title: 'Honesty first', desc: "We'll always tell you what's best for your business, even if it means saying 'actually, your current deal isn't that bad.' We're here for the long game." },
  { title: 'Speed that matters', desc: "Business doesn't wait around. We don't either. Quotes come back quickly and we call you back fast, without leaving you in a queue." },
  { title: 'Genuinely helpful', desc: "We don't use sales scripts or pushy tactics. You get straight advice from people who know their stuff." },
]

const quickFacts = [
  { q: 'Who we are', a: 'A small team of former business owners who got tired of overpaying.' },
  { q: 'What we do', a: "We compare business energy, insurance, waste and broadband against the market." },
  { q: "Where we're based", a: 'Farnworth, Bolton. We work with businesses across the North West and the rest of the UK.' },
]

const story = [
  "mybusinessdeals was started by people who had run businesses of their own, and had overpaid for energy and chased insurance quotes like everyone else.",
  "So we compare the four bills most businesses dread renewing: energy, insurance, waste collection and broadband. You get the answer in plain English and decide for yourself whether to switch.",
  // "and lenders" removed Sept 2026. Google's AI Overview read that one word
  // and generated a fifth service line — "Finance: connects businesses with
  // vetted lenders and funding options" — attributed to this site. Business
  // finance is not an activated line, and /privacy/ and /terms/ both state we
  // are not a lender. Do not reintroduce the word outside those disclaimers.
  "We compare a whole-of-market panel of UK suppliers, and the same advisor looks after your account at every renewal.",
  "We are based in Farnworth, Bolton, and work with businesses across the UK.",
]

const services = [
  { label: 'Energy', href: '/energy/' },
  { label: 'Insurance', href: '/insurance/' },
  { label: 'Waste', href: '/waste/' },
  { label: 'Broadband', href: '/broadband/' },
]

// Substantiable signals only. The old block rendered 'FCA', 'BIBA' and
// 'ISO 27001' badges the business does not hold. Implying FCA authorisation
// you do not hold is a criminal offence under FSMA 2000, and unheld standards
// badges breach the CAP Code. Add a real badge only once it actually exists.
const trustPoints = [
  'Independent and whole-of-market',
  'One named advisor, every renewal',
]

export default function AboutClient() {
  return (
    <main className="min-h-svh bg-white">
      {/* Hero: full-width type on the brand field, numbers on a darker band */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="about-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-20 lg:py-28">
          <h1 id="about-heading" className="max-w-4xl text-display-xl font-black">
            About mybusinessdeals
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white">
            An independent broker in Farnworth, Bolton, comparing business energy, insurance, waste and broadband against the market.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact/" className="btn-primary text-base px-7 py-[18px]">
              Get in touch <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#our-story" className="btn-ghost-light text-base px-7 py-[18px]">
              Our story
            </a>
          </div>
        </div>
        <div className="bg-brand-dark">
          <dl className="mx-auto grid max-w-site grid-cols-3 gap-4 px-5 sm:px-8 py-8 sm:py-10">
            {stats.map(s => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-sm font-semibold text-white">{s.label}</dt>
                <dd className="order-1 text-display-md font-black text-brass">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The town we work from (a place photograph, not our office) */}
      <PlaceBand photo="farnworth-library" />

      {/* Story: heading left, the story right, quick facts below it */}
      <section id="our-story" className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="story-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="story-heading" className="text-display-lg font-black text-ink lg:sticky lg:top-28 lg:self-start">
            Our story
          </h2>
          <div>
            <Reveal stagger className="max-w-[65ch] space-y-5">
              {story.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-xl leading-relaxed text-ink' : 'text-lg leading-relaxed text-ink'}>{p}</p>
              ))}
            </Reveal>
            <dl className="-mx-5 mt-12 grid gap-px overflow-hidden sm:mx-0 sm:grid-cols-2 sm:rounded-3xl">
              {quickFacts.map(f => (
                <div key={f.q} className="bg-paper p-6">
                  <dt className="text-lg font-black text-ink">{f.q}</dt>
                  <dd className="mt-1.5 leading-relaxed text-ink">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* What we compare: big type links on a soft brand field */}
      <section className="bg-sand px-5 sm:px-8 py-12 sm:py-16 lg:py-20" aria-labelledby="compare-heading">
        <div className="mx-auto max-w-site">
          <h2 id="compare-heading" className="text-xl font-black text-ink">What we compare</h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 lg:grid-cols-4">
            {services.map(svc => (
              <li key={svc.label}>
                <Link
                  href={svc.href}
                  className="group inline-flex min-h-[44px] items-center gap-3 text-display-md font-black text-brand hover:text-brand-dark"
                >
                  {svc.label}
                  <ArrowRight size={24} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Values: one row per value, title left, text right */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="values-heading">
        <div className="mx-auto max-w-site">
          <h2 id="values-heading" className="text-display-lg font-black text-ink">Our values</h2>
          <Reveal stagger as="ul" className="mt-12 space-y-10 lg:space-y-14">
            {values.map(v => (
              <li key={v.title} className="grid gap-3 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <h3 className="text-display-md font-black text-ink">{v.title}</h3>
                <p className="text-lg leading-relaxed text-ink lg:pt-2">{v.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Why businesses trust us: substantiable signals only */}
      <section className="photo-band photo-churchgate px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white" aria-labelledby="trust-heading">
        <div className="mx-auto max-w-site">
          <h2 id="trust-heading" className="max-w-3xl text-display-lg font-black">Why businesses trust us</h2>
          <Reveal stagger as="ul" className="mt-10 space-y-3">
            {trustPoints.map(item => (
              <li key={item} className="text-display-md font-black text-brass">{item}</li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-24" aria-labelledby="cta-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h2 id="cta-heading" className="text-display-lg font-black text-ink">
              Ready to get a better deal?
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink">
              Whether you know exactly what you need or you&apos;re just starting to look around, we&apos;re here to help.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href="/contact/" className="btn-primary text-base px-7 py-[18px]">
              Get in touch <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={`tel:${SITE.phoneE164}`} className="btn-ghost text-base px-7 py-[18px]">
              <Phone size={17} aria-hidden="true" /> {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
