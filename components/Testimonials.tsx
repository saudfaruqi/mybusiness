'use client'

// components/Testimonials.tsx
//
// CONTENT CHANGES
//  1. REMOVED "Thousands of UK business owners have already switched and
//     saved." Unsubstantiated and inconsistent with "2,000+" elsewhere.
//  2. Attribution upgraded from initials ("Sarah T.") to full name + business
//     name. Initials-only testimonials read as invented — which is exactly the
//     opposite of what a testimonial is for. A named business with a real
//     saving is worth ten anonymous quotes.
//  3. Added a `consent` field. Never publish a customer name or business name
//     without written permission — keep the email that grants it.
//  4. Added a Trustpilot CTA slot. Once you have real reviews, this section
//     should link to them; third-party reviews outperform self-hosted quotes
//     because visitors know you can't edit them.
//
// ACTION REQUIRED: replace the placeholder entries below with real,
// permissioned testimonials before deploy. If you do not have any yet, set
// TESTIMONIALS to [] — the section hides itself rather than showing invented
// social proof.

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

type Testimonial = {
  quote: string
  name: string
  business: string
  location: string
  service: string
  stars: number
  consent: boolean // written permission on file
}

// Real, permissioned customer quotes only.
//
// The array is intentionally empty and the component renders nothing while it
// is. Do NOT populate it with illustrative or example quotes: fabricated
// testimonials on a live site are misleading advertising under the CPRs, and
// for a broker whose whole pitch is transparency they are the worst possible
// thing to be caught with.
//
// To publish one: get written permission from the customer for the quote,
// their name, business and location, set consent: true, and keep the
// permission on file. The consent flag is enforced below — a testimonial
// without it is filtered out and never renders.
//
// The commented entry below is the shape, not a draft to publish.
const TESTIMONIALS: Testimonial[] = [
  // {
  //   quote: 'Switched our energy in under a week and knocked nearly £3,000 off our annual bills.',
  //   name: 'Sarah Thompson',
  //   business: 'Thompson & Co Retail',
  //   location: 'Manchester',
  //   service: 'Energy',
  //   stars: 5,
  //   consent: true,
  // },
]

export default function Testimonials() {
  const gridRef = useRef<HTMLDivElement>(null)
  const published = TESTIMONIALS.filter(t => t.consent)

  useEffect(() => {
    if (!published.length) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current.children, {
          y: 30,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
        })
      }
    })
    return () => ctx.revert()
  }, [published.length])

  // No permissioned testimonials yet → render nothing rather than fake proof.
  if (!published.length) return null

  return (
    <section className="bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-site">
        <div className="mb-12 sm:mb-16">
          <p className="text-[13px] font-bold uppercase tracking-[0.3em] text-[#2A80E8] mb-3 text-center">
            Real results
          </p>
          <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
            Don&apos;t just take our word for it
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {published.map((t, i) => (
            <figure
              key={i}
              className="group bg-white rounded-3xl p-6 sm:p-8 shadow-card ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div
                className="flex gap-0.5 mb-4"
                aria-label={`${t.stars} out of 5 stars`}
              >
                {[...Array(t.stars)].map((_, j) => (
                  <Star
                    key={j}
                    size={14}
                    fill="#0057C2"
                    className="text-brand"
                    strokeWidth={0}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <Quote size={24} className="text-[#2A80E8] mb-4 opacity-60" aria-hidden="true" />
              <blockquote className="text-sm text-[#4A4A5E] leading-relaxed mb-6">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#1A1A2E]">{t.name}</p>
                  <p className="text-[13px] text-[#4A4A5E]">
                    {t.business}, {t.location}
                  </p>
                </div>
                <span className="text-[13px] font-bold uppercase tracking-wider bg-brand-soft text-brand-deep px-2 py-1 rounded-full shrink-0">
                  {t.service}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Once your Trustpilot profile is live, link it here. */}
        {/* <div className="text-center mt-10">
          <a href="https://uk.trustpilot.com/review/mybusinessdeals.co.uk"
             className="text-sm font-bold text-[#0057C2] underline underline-offset-4"
             target="_blank" rel="noopener noreferrer">
            Read all our reviews on Trustpilot
          </a>
        </div> */}
      </div>
    </section>
  )
}