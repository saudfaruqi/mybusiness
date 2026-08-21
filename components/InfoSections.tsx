'use client'

// components/InfoSections.tsx
//
// CONTENT CHANGES — SUBSTANTIATION
//  1. "5-Star Reviews. Trusted By Thousands" REMOVED. You have no Trustpilot
//     profile and no Google reviews. UK advertising rules (CAP Code) require
//     objective claims to be substantiated, and any prospect who checks finds
//     nothing — which destroys the trust the claim was meant to build.
//     Replaced with claims you can actually evidence today.
//  2. "Access To Thousands Of Suppliers" REMOVED. It directly contradicted
//     "30+ Suppliers Compared" on your own About page, and there are not
//     thousands of UK business energy suppliers — an informed buyer notices.
//  3. "Join 2,000+ Businesses" — kept, but ONLY if you can evidence it.
//     Gated behind a constant so you can switch it off in one line.
//  4. Heading hierarchy fixed: h2 → h3 (was h2 → h4, skipping a level).
//  5. Added a real, visible FAQ section. This is the correct place for FAQ
//     content — schema must describe what users can actually see. Wire
//     faqSchema(HOMEPAGE_FAQS) into the homepage server component.

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ShieldCheck, FileText, UserCheck } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// Set to false until you can evidence the number with real records.
const SHOW_CUSTOMER_COUNT = true
const CUSTOMER_COUNT = '2,000+'

const steps = [
  {
    number: '01',
    title: 'Send us your latest bill',
    desc: 'One bill tells us your supplier, unit rates, consumption and contract end date. No long forms.',
  },
  {
    number: '02',
    title: 'We benchmark the whole market',
    desc: 'We compare your rates against 30+ UK suppliers and show you what the market is actually paying today.',
  },
  {
    number: '03',
    title: 'You see our commission, then decide',
    desc: 'You get the rate and what we earn on it, in writing, before anything is signed. Switch or stay — your call.',
  },
]

// Claims below are all evidenceable. Do not add any you cannot prove.
const whyUs = [
  {
    title: 'Commission in writing, before you sign',
    desc: 'You see exactly what we earn on your contract before you commit to anything. Ask any other broker to do the same.',
    icon: FileText,
  },
  {
    title: 'One named advisor, every renewal',
    desc: "The same person handles your account year after year. No call centre queue, no repeating yourself to a new agent.",
    icon: UserCheck,
  },
  {
    title: 'Independent and whole-of-market',
    desc: "We don't sell energy. We're paid by suppliers only when you switch — never by you — and we compare 30+ of them.",
    icon: ShieldCheck,
  },
]

// Visible on the page AND passed to faqSchema() — the two must always match.
export const HOMEPAGE_FAQS = [
  {
    q: 'Is business energy covered by the Ofgem price cap?',
    a: 'No. The Ofgem price cap applies to domestic customers only. Business energy contracts have no cap, which is why businesses that roll onto deemed or out-of-contract rates can pay significantly more than the negotiated market rate.',
  },
  {
    q: 'What are deemed or out-of-contract rates?',
    a: 'When a fixed business energy contract ends without a new one agreed, your supplier moves you onto deemed or out-of-contract rates. These are typically the most expensive rates a supplier offers. Check your bill for the words "deemed", "variable", "rollover" or "out of contract".',
  },
  {
    q: 'How is mybusinessdeals paid?',
    a: 'We are paid a commission by the supplier when you take out a contract, never by you.',
  },
  {
    q: 'Do I have to switch supplier?',
    a: 'No. A benchmark review shows you what your rate should be against the current market. If your existing deal is competitive we will tell you so. Many of our best outcomes are renegotiated with a customer\u2019s existing supplier.',
  },
  {
    q: 'How long does a business energy switch take?',
    a: 'Most business energy switches complete within two to four weeks of the contract being signed, though timing depends on your supplier and your current contract end date.',
  },
]

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function InfoSections() {
  const stepsRef = useRef<HTMLDivElement>(null)
  const whyGridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      // Motion enhances position only. Content is never hidden from crawlers.
      const rise = (el: Element | null) => {
        if (!el) return
        gsap.from(el, {
          y: 30,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      }
      if (stepsRef.current) rise(stepsRef.current)
      if (whyGridRef.current) rise(whyGridRef.current)
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* How it works */}
      <section id="how-it-works" className="py-16 sm:py-20 px-6" style={{ background: '#0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/60 mb-3 text-center">
              Process
            </p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-white">
              How it works
            </h2>
          </div>
          <div ref={stepsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
            {steps.map((step, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#FFB547] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <span className="block text-6xl sm:text-7xl font-black text-[#E0ECFB] leading-none mb-4 select-none">
                  {step.number}
                </span>
                <h3 className="font-bold text-base mb-3 tracking-tight text-[#1A1A2E]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4A4A5E] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer count — remove entirely if you cannot evidence it */}
      {SHOW_CUSTOMER_COUNT && (
        <section
          className="py-12 sm:py-14 bg-[#F5F5F2]"
          style={{ borderTop: '4px solid #0057C2', borderBottom: '4px solid #0057C2' }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Join {CUSTOMER_COUNT} UK businesses{' '}
              <span className="text-[#0057C2]">getting better deals</span>
            </h2>
          </div>
        </section>
      )}

      {/* Why choose us */}
      <section
        className="py-16 sm:py-20 px-4 lg:px-6"
        style={{ borderBottom: '4px solid #0057C2', background: '#0057C2' }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-white">
              Why choose us
            </h2>
          </div>
          <div ref={whyGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
            {whyUs.map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  className="group bg-white rounded-2xl p-6 sm:p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-[#E0ECFB] flex items-center justify-center transition-all duration-300 group-hover:bg-[#FFB547] text-[#0057C2] group-hover:text-[#1A1A2E]">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-bold text-base mb-4 tracking-tight text-[#1A1A2E]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#4A4A5E] leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ — visible content that the FAQPage schema describes */}
      <section className="py-16 sm:py-20 px-6 bg-[#F5F5F2]">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">
            Common questions
          </p>
          <h2 className="text-center text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E] mb-10">
            Business energy, answered
          </h2>
          <div className="space-y-4">
            {HOMEPAGE_FAQS.map((faq, i) => (
              <details
                key={i}
                className="group bg-white rounded-2xl border-l-4 border-[#0057C2] p-5 sm:p-6"
              >
                <summary className="cursor-pointer font-bold text-base text-[#1A1A2E] list-none flex justify-between items-center gap-4">
                  {faq.q}
                  <span className="text-[#0057C2] shrink-0 transition-transform group-open:rotate-45 text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-[#4A4A5E] leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-8 text-[#1A1A2E]">
            See what your rate should be
          </h2>
          <button
            onClick={() => scrollTo('quote-form')}
            className="group relative text-[#1A1A2E] bg-[#FFB547] font-bold text-sm px-8 sm:px-10 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            <span className="relative z-10">Get your free benchmark review</span>
            <span className="absolute inset-0 bg-[#e8a030] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
          </button>
        </div>
      </section>
    </>
  )
}