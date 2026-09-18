'use client'

// app/complaints/ComplaintsClient.tsx
//
// WHAT CHANGED AND WHY
//
// 1. ESCALATION ROUTES — the substantive fix. The old page sent EVERY
//    complaint to the Energy Ombudsman. That is wrong for four of your five
//    services: the Energy Ombudsman has no jurisdiction over insurance,
//    , broadband or waste complaints, so those customers would be
//    turned away after waiting 8 weeks. Routes are now per service, and each
//    one is gated on a membership flag you must set truthfully.
//
// 2. NO UNVERIFIED SCHEME CLAIMS — every escalation route only renders if the
//    corresponding flag in ESCALATION is set to true. Publishing a redress
//    route you do not belong to is worse than publishing none: the customer
//    waits, then gets refused, then complains about that too.
//
// 3. TIMESCALES — "as quickly as possible" is not a commitment. Added a
//    definite final-response timescale and a deadlock route.
//
// 4. WHAT TO INCLUDE — added, so complaints arrive complete and you are not
//    trading emails to establish basic facts.
//
// 5. ICO ROUTE — added for data protection complaints. Your privacy policy
//    points here, so this page has to cover it.
//
// 6. Technical: next/image with a contrast scrim (the old hero had two empty
//    <div className="absolute" /> leftovers and no scrim, so cream text sat
//    on an unknown photo); GSAP no longer starts content at opacity 0;
//    heading hierarchy h2 -> h3; phone formatted as 0161 470 2343 to match
//    the rest of the site; contact details read from lib/site.ts.

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Mail, Phone, Globe, MapPin, ChevronRight, ShieldCheck,
  Clock, Users, ExternalLink, FileText,
} from 'lucide-react'
import { SITE } from './../lib/site'

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────────────────────────────────────
// ⚠️ SET THESE TRUTHFULLY. A route only appears if its flag is true.
// Do not enable one "to look complete" — an unusable route is a complaint
// waiting to happen and, for energy, a compliance issue.
// ─────────────────────────────────────────────────────────────────────────────
const ESCALATION = {
  // Energy broker ADR. Named in lib/site.ts (SITE.adrScheme). This renders
  // the escalation route microbusiness customers are entitled to.
  energy: Boolean(SITE.adrScheme),

  // FOS covers FCA-regulated firms. Only true if you are FCA authorised or an
  // appointed representative for these introductions. If you are not, the
  // customer complains to the insurer or lender directly — which the fallback
  // text below explains.
  // FOS covers FCA-regulated firms. We are an introducer, not FCA authorised
  // and not an appointed representative — insurance is placed through our
  // FCA-authorised partner, and the customer contracts directly with them.
  // So FOS escalation runs through the insurer, which the fallback text
  // below explains. Set true only if My Energy Deals Ltd becomes authorised
  // or an appointed representative in its own right.
  financialServices: false,

  // Communications ADR (Ombudsman Services: Communications, or CISAS).
  // Membership is normally held by the provider, not the broker.
  // Communications ADR membership (Ombudsman Services: Communications, or
  // CISAS) is held by the connectivity provider, not by an introducing
  // broker. The customer escalates through their provider.
  communications: false,

  // There is no ombudsman for commercial waste. Left here for clarity.
  waste: false,
}

const contactMethods = [
  {
    icon: FileText,
    title: 'Online form',
    desc: 'Send us the details through our contact form, including how you would like the complaint resolved.',
    action: 'Go to contact page',
    href: '/contact/',
    external: false,
  },
  {
    icon: Mail,
    title: 'Email us',
    desc: 'Send your complaint and any supporting documents to our customer service team.',
    action: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    icon: Phone,
    title: 'Call us',
    desc: 'Speak to our team directly. We will make a written record of what you tell us.',
    action: SITE.phone,
    href: `tel:${SITE.phoneE164}`,
    external: false,
  },
]

const steps = [
  {
    number: '01',
    icon: Clock,
    title: 'We acknowledge',
    desc: 'We confirm we have received your complaint within 2 working days and tell you who is handling it.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'We investigate',
    desc: 'We review what happened, speak to anyone involved, and keep you updated at least every 10 working days.',
  },
  {
    number: '03',
    icon: Users,
    title: 'We respond',
    desc: 'We aim to give you a final written response within 4 weeks, and no later than 8 weeks.',
  },
]

const includeInComplaint = [
  'Your name, business name and the best number to reach you on',
  'Which service the complaint relates to — energy, insurance, waste, or broadband',
  'What happened, and roughly when',
  'Who you dealt with, if you know',
  'Any reference numbers, quotes or contract details you have',
  'What you would like us to do to put it right',
]

export default function ComplaintsClient() {
  const contactGridRef = useRef<HTMLDivElement>(null)
  const stepsGridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      // Animate position only — never start content at opacity 0. Googlebot
      // renders but does not scroll.
      const rise = (el: HTMLElement | null) => {
        if (!el) return
        gsap.from(el.children, {
          y: 30, duration: 0.55, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        })
      }
      rise(contactGridRef.current)
      rise(stepsGridRef.current)
    })
    return () => ctx.revert()
  }, [])

  const anyEscalation =
    ESCALATION.energy || ESCALATION.financialServices || ESCALATION.communications

  return (
    <main className="min-h-screen bg-[#F5F5F2]">

      {/* Hero */}
      <section className="relative w-full min-h-[55vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image
          src="/hero.png"
          alt="UK business owner reviewing paperwork at their desk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Contrast scrim — the old version had none, so cream text sat
            directly on the photo and failed WCAG unpredictably. */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/75 via-black/55 to-black/30" />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />

        <div className="relative z-20 max-w-6xl mx-auto w-full pt-24 pb-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFB547] mb-4">
            mybusinessdeals
          </p>
          <h1 className="text-4xl lg:text-7xl font-black text-white leading-[0.98] mb-5 tracking-tight">
            Complaints<br />procedure
          </h1>
          <p className="text-base text-white/90 max-w-2xl leading-relaxed">
            If something has gone wrong, we want to hear about it. This page
            explains how to tell us, what we will do, how long it will take,
            and where to go if you are still not satisfied.
          </p>
        </div>
      </section>

      {/* How to complain */}
      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">
              Step one
            </p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              How to make a complaint
            </h2>
            <p className="text-center text-sm text-[#4A4A5E] mt-4 max-w-xl mx-auto leading-relaxed">
              Use whichever method suits you. There is no charge, and you do
              not need to put it in any particular format.
            </p>
          </div>

          <div ref={contactGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
            {contactMethods.map((method, i) => {
              const Icon = method.icon
              return (
                <div
                  key={i}
                  className="group bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#FFB547] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-5 text-[#0057C2] group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] transition-all duration-300">
                    <Icon size={20} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <h3 className="font-black text-base tracking-tight text-[#1A1A2E] mb-2">
                    {method.title}
                  </h3>
                  <p className="text-sm text-[#4A4A5E] leading-relaxed mb-4">
                    {method.desc}
                  </p>
                  <a
                    href={method.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#0057C2] hover:text-[#003E8A] transition-colors group/link break-all"
                  >
                    {method.action}
                    <ChevronRight
                      size={13}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-200 group-hover/link:translate-x-1"
                    />
                  </a>
                </div>
              )
            })}
          </div>

          {/* What to include — makes complaints arrive complete */}
          <div className="bg-white rounded-2xl p-8 max-w-3xl mx-auto border-l-4 border-[#0057C2]">
            <h3 className="font-black text-lg text-[#1A1A2E] mb-4 tracking-tight">
              What to include
            </h3>
            <p className="text-sm text-[#4A4A5E] leading-relaxed mb-4">
              The more you can tell us up front, the faster we can look into
              it. Where possible please include:
            </p>
            <ul className="space-y-2">
              {includeInComplaint.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-[#4A4A5E] leading-relaxed">
                  <span className="text-[#0057C2] font-black shrink-0" aria-hidden="true">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What happens next */}
      <section
        className="bg-[#F5F5F2] py-16 sm:py-20 px-6"
        style={{ borderTop: '4px solid #0057C2', borderBottom: '4px solid #0057C2' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">
              Process
            </p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              What happens next
            </h2>
            <p className="text-center text-sm text-[#4A4A5E] mt-4 max-w-xl mx-auto leading-relaxed">
              These are commitments, not aspirations. If we miss one, tell us.
            </p>
          </div>

          <div ref={stepsGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div
                  key={i}
                  className="group relative bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#FFB547] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="block text-6xl sm:text-7xl font-black text-[#0057C2] leading-none mb-4 select-none"
                  >
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-4 text-[#0057C2] group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] transition-all duration-300">
                    <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-base mb-3 tracking-tight text-[#1A1A2E]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#4A4A5E] leading-relaxed">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Escalation */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">
              Still not satisfied?
            </p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Escalating your complaint
            </h2>
          </div>

          {/* Senior review */}
          <div className="bg-[#E0ECFB] rounded-2xl p-8 mb-6 border-l-4 border-[#0057C2]">
            <h3 className="font-black text-lg text-[#1A1A2E] mb-2 tracking-tight">
              1. Ask for a senior review
            </h3>
            <p className="text-sm text-[#4A4A5E] leading-relaxed">
              At any point you can ask for your complaint to be reviewed by a
              senior member of our team. Contact us using any method above and
              say you would like it escalated. We will acknowledge that request
              within 2 working days.
            </p>
          </div>

          {/* Independent escalation */}
          <div className="bg-white rounded-2xl p-8 border-2 border-[#0057C2] mb-6">
            <h3 className="font-black text-lg text-[#1A1A2E] mb-3 tracking-tight">
              2. Independent dispute resolution
            </h3>
            <p className="text-sm text-[#4A4A5E] leading-relaxed mb-5">
              If we cannot resolve things between us, you may be able to refer
              the matter to an independent scheme, free of charge. Which scheme
              applies depends on the service your complaint relates to. You can
              normally do this once <strong className="text-[#1A1A2E]">8 weeks</strong> have
              passed, or sooner if we send you a deadlock letter confirming we
              have reached the end of our process.
            </p>

            {/* ENERGY — renders only if you hold a qualifying scheme */}
            {ESCALATION.energy && (
              <div className="bg-[#F5F5F2] rounded-xl p-6 mb-4">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h4 className="font-black text-base text-[#1A1A2E]">
                    Business energy — {SITE.adrScheme}
                  </h4>
                  <span className="bg-[#FFB547] text-[#1A1A2E] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    Independent &amp; free
                  </span>
                </div>
                  <a
                    href={SITE.adrSchemeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0057C2] hover:text-[#003E8A]"
                  >
                    Visit {SITE.adrScheme}
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
              </div>
            )}

            {/* INSURANCE */}
            {ESCALATION.financialServices ? (
              <div className="bg-[#F5F5F2] rounded-xl p-6 mb-4">
                <h4 className="font-black text-base text-[#1A1A2E] mb-3">
                  Insurance — Financial Ombudsman Service
                </h4>
                <p className="text-sm text-[#4A4A5E] leading-relaxed mb-4">
                  Most small businesses can use the Financial Ombudsman
                  Service: those with an annual turnover under £6.5 million
                  that also have either fewer than 50 employees or a balance
                  sheet total under £5 million.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href="https://www.financial-ombudsman.org.uk" target="_blank" rel="noopener noreferrer"
                     className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0057C2] hover:text-[#003E8A]">
                    financial-ombudsman.org.uk <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <a href="tel:08000234567"
                     className="text-sm font-bold text-[#0057C2] hover:text-[#003E8A]">
                    0800 023 4567
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-[#F5F5F2] rounded-xl p-6 mb-4">
                <h4 className="font-black text-base text-[#1A1A2E] mb-2">
                  Insurance
                </h4>
                <p className="text-sm text-[#4A4A5E] leading-relaxed">
                  We introduce you to insurers providers rather
                  than providing those products ourselves. If your complaint is
                  about the product, the policy or the lending decision, it
                  should go to the provider you contracted with — their
                  complaints procedure will tell you how to escalate it,
                  usually to the Financial Ombudsman Service. If your complaint
                  is about <em>our</em> conduct in making the introduction,
                  raise it with us using the methods above.
                </p>
              </div>
            )}

            {/* BROADBAND */}
            {ESCALATION.communications ? (
              <div className="bg-[#F5F5F2] rounded-xl p-6 mb-4">
                <h4 className="font-black text-base text-[#1A1A2E] mb-2">
                  Business broadband — communications ADR
                </h4>
                <p className="text-sm text-[#4A4A5E] leading-relaxed">
                  {/* Dev note (not rendered): name your communications
                      ADR scheme and add contact details before flipping
                      ESCALATION.communications to true above. */}
                  If we cannot resolve a complaint about our conduct to your
                  satisfaction, you may be able to refer it to our
                  communications alternative dispute resolution scheme. Contact
                  us and we will provide the scheme's name and how to reach
                  them.
                </p>
              </div>
            ) : (
              <div className="bg-[#F5F5F2] rounded-xl p-6 mb-4">
                <h4 className="font-black text-base text-[#1A1A2E] mb-2">
                  Business broadband
                </h4>
                <p className="text-sm text-[#4A4A5E] leading-relaxed">
                  Complaints about your connection, service quality or billing
                  should go to your provider. Ofcom-approved ADR schemes are
                  available through them once their own process is exhausted.
                  Complaints about how we handled the comparison or
                  introduction should come to us.
                </p>
              </div>
            )}

            {/* WASTE */}
            <div className="bg-[#F5F5F2] rounded-xl p-6 mb-4">
              <h4 className="font-black text-base text-[#1A1A2E] mb-2">
                Commercial waste
              </h4>
              <p className="text-sm text-[#4A4A5E] leading-relaxed">
                There is no ombudsman scheme for commercial waste. Complaints
                about missed collections, bins or billing should go to your
                waste carrier. If you have concerns about how waste is being
                handled or disposed of, you can contact the{' '}
                <a href="https://www.gov.uk/government/organisations/environment-agency"
                   target="_blank" rel="noopener noreferrer"
                   className="text-[#0057C2] font-bold underline">
                  Environment Agency
                </a>.
              </p>
            </div>

            {/* DATA PROTECTION — referenced from the privacy policy */}
            <div className="bg-[#F5F5F2] rounded-xl p-6">
              <h4 className="font-black text-base text-[#1A1A2E] mb-2">
                Data protection complaints
              </h4>
              <p className="text-sm text-[#4A4A5E] leading-relaxed mb-3">
                If your complaint is about how we have handled your personal
                data, please tell us first so we can put it right. You can also
                complain to the Information Commissioner&apos;s Office at any
                time — you do not have to come to us first.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0057C2] hover:text-[#003E8A]">
                  ico.org.uk/make-a-complaint <ExternalLink size={12} aria-hidden="true" />
                </a>
                <a href="tel:03031231113" className="text-sm font-bold text-[#0057C2] hover:text-[#003E8A]">
                  0303 123 1113
                </a>
              </div>
            </div>
          </div>

          {!anyEscalation && (
            <p className="text-sm text-[#4A4A5E] leading-relaxed bg-[#FAEEDA] rounded-xl p-5 border-l-4 border-[#FFB547]">
              <strong className="text-[#1A1A2E]">Note for the site owner —
              remove this block before publishing.</strong> No independent
              escalation route is currently enabled. Set the flags at the top
              of this file once you have confirmed which schemes you actually
              belong to. See COMPLAINTS-PAGE.md.
            </p>
          )}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#0057C2] py-16 px-6" style={{ borderTop: '4px solid #FFB547' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#FFB547] mb-3">
            Need help?
          </p>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-4">
            Not sure where to start?
          </h2>
          <p className="text-sm text-white/90 leading-relaxed mb-8 max-w-xl mx-auto">
            If you need help making a complaint, or you are not sure whether
            something counts as one, just get in touch. We would rather hear
            about a small problem early than a large one late.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${SITE.email}`}
              className="group relative bg-[#FFB547] text-[#1A1A2E] px-8 py-4 rounded-full font-bold text-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200 inline-flex items-center justify-center gap-2"
            >
              <Mail size={15} aria-hidden="true" />
              <span className="relative z-10 break-all">{SITE.email}</span>
            </a>
            <a
              href={`tel:${SITE.phoneE164}`}
              className="bg-white/15 border border-white/50 text-white px-8 py-4 rounded-full font-bold text-sm tracking-wider hover:bg-white/25 active:scale-95 transition-all duration-200 inline-flex items-center justify-center gap-2"
            >
              <Phone size={15} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}