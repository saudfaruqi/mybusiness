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

import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'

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

// Layout (9 Dec 2026): one large navy card showing one quote at a time, with
// name chips underneath to switch, after a reference the owner liked. It
// rotates by itself every 7 seconds until someone clicks a chip.
export default function Testimonials() {
  const published = TESTIMONIALS.filter(t => t.consent)
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto || published.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI(n => (n + 1) % published.length), 7000)
    return () => window.clearInterval(t)
  }, [auto, published.length])

  // No permissioned testimonials yet: render nothing rather than fake proof.
  if (!published.length) return null
  const t = published[i]

  return (
    <section className="bg-white px-5 py-14 sm:px-8 sm:py-20 lg:py-28" aria-labelledby="reviews-heading">
      <h2 id="reviews-heading" className="sr-only">What clients say</h2>
      <div className="mx-auto max-w-site rounded-[28px] bg-brand-deep px-6 py-14 text-center text-white sm:px-14 sm:py-20">
        <figure key={i} className="mx-auto max-w-[40ch] animate-[fadeUp_.6s_cubic-bezier(.16,1,.3,1)]">
          <div className="flex justify-center gap-0.5" aria-label={`${t.stars} out of 5 stars`}>
            {[...Array(t.stars)].map((_, j) => (
              <Star key={j} size={16} fill="#F0EDD5" className="text-brass" strokeWidth={0} aria-hidden="true" />
            ))}
          </div>
          <blockquote className="mt-5 text-[clamp(1.3rem,2.4vw,2rem)] font-medium leading-[1.3] tracking-[-0.01em]">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6 text-[15px] text-white/75">
            {t.business}, {t.location} · {t.service}
          </figcaption>
        </figure>
        {published.length > 1 && (
          <div className="mt-9 flex flex-wrap justify-center gap-2">
            {published.map((p, n) => (
              <button
                key={p.name}
                type="button"
                onClick={() => { setI(n); setAuto(false) }}
                aria-pressed={n === i}
                className={`min-h-[40px] rounded-full px-4 text-[14px] font-bold transition-colors ${
                  n === i ? 'bg-brass text-brand-deep' : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
