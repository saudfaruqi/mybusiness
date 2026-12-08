'use client'

// components/Hero.tsx
//
// Homepage hero (fourth pass, 9 Dec 2026).
//  • Split: brand-blue copy column on the left; on the right, the 12-second
//    brand loop (components/home/HeroVideo) shown whole, never cropped, on
//    deep navy.
//  • The renewal planner sits in its own band straight under the hero, so the
//    video is not covered and the planner is the first thing people scroll to.
//    The owner compared four layouts on 9 Dec 2026 and picked this one.
//  • Phone: copy, then the video, then the planner.
//  • Text is never hidden for animation: everything paints on first render
//    and is only nudged into place.

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowRight, Phone } from 'lucide-react'
import { SITE, SUPPLIER_COUNT } from '../app/lib/site'
import RenewalPanel from './home/RenewalPlanner'
import RotatingWord from './ui/RotatingWord'
import HeroVideo from './home/HeroVideo'

gsap.registerPlugin(useGSAP)

// Shown as a trust strip: a bold figure over a short label, three across.
const facts = [
  { figure: `${SUPPLIER_COUNT}+`, label: 'suppliers compared' },
  { figure: '£0', label: 'fee to you' },
  { figure: 'One', label: 'named advisor' },
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Position only. Nothing starts invisible.
    gsap.from('.hero-rise', { y: 26, duration: 0.9, ease: 'expo.out', stagger: 0.06 })
    gsap.from('.hero-panel', { y: 40, duration: 1.1, ease: 'expo.out', delay: 0.15 })
  }, { scope: root })

  return (
    <>
      <section
        ref={root}
        className="bg-brand pt-[68px] text-white lg:pt-[80px]"
        aria-labelledby="hero-heading"
      >
        <div className="grid lg:min-h-[min(calc(100svh-80px),760px)] lg:grid-cols-[1fr_1fr]">
          {/* Copy column, aligned to the site's content edge on wide screens. */}
          <div className="flex flex-col justify-center px-5 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-10 lg:py-20 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))] lg:pr-16">
            <h1
              id="hero-heading"
              className="hero-rise text-[clamp(2rem,3.9vw,3.85rem)] font-black leading-[1.02] tracking-[-0.035em]"
            >
              Compare business{' '}
              <RotatingWord
                words={['energy.', 'insurance.', 'waste.', 'broadband.']}
                label="energy, insurance, waste and broadband"
                className="text-cream"
              />
            </h1>
            <p className="hero-rise mt-4 max-w-[42ch] text-[17px] leading-relaxed sm:mt-6 sm:text-xl">
              An independent UK broker. One named advisor checks your bills against {SUPPLIER_COUNT}+ suppliers
              and looks after every renewal.
            </p>

            <div className="hero-rise mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9">
              <a href="#quote-form" className="btn-primary px-7 text-base">
                Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a
                href={`tel:${SITE.phoneE164}`}
                className="inline-flex min-h-[44px] items-center gap-2 text-lg font-bold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
              >
                <Phone size={18} aria-hidden="true" /> {SITE.phone}
              </a>
            </div>

            <ul className="hero-rise mt-8 grid max-w-[32rem] grid-cols-3 gap-4 sm:mt-11 sm:gap-6">
              {facts.map(f => (
                <li key={f.label}>
                  <span className="block text-[1.65rem] font-black leading-none tracking-[-0.02em] text-cream sm:text-[1.9rem]">
                    {f.figure}
                  </span>
                  <span className="mt-2 block text-[14px] leading-snug text-white/85 sm:text-[15px]">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* The brand loop, whole, on deep navy. */}
          <div className="flex items-center bg-brand-deep px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-14">
            <div className="hero-panel w-full overflow-hidden rounded-2xl shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)]">
              <HeroVideo className="block aspect-video w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* The planner, straight under the hero: why it matters on the left,
          the planner itself on the right. */}
      <section className="bg-sand px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="window-heading">
        <div className="mx-auto grid max-w-site items-center gap-10 lg:grid-cols-[1fr_460px] lg:gap-20">
          <div>
            <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-brand">Before you renew</p>
            <h2 id="window-heading" className="mt-3 text-display-md font-black text-ink">
              Don&rsquo;t miss your renewal window.
            </h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ink-muted sm:text-lg">
              Miss it and your supplier can roll you onto out-of-contract rates, which cost more than a fixed deal.
              Pick the month your contract ends and see the dates that matter.
            </p>
            <dl className="mt-8 grid max-w-[34rem] gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
              {[
                { k: '18 months', v: 'Some suppliers can fix this far ahead' },
                { k: '12 months', v: 'Most suppliers can fix this far ahead' },
                { k: '30 days', v: 'Usual notice before your contract ends' },
              ].map(r => (
                <div key={r.k} className="bg-white p-5">
                  <dt className="text-[1.35rem] font-black leading-none tracking-[-0.02em] text-brand-deep">{r.k}</dt>
                  <dd className="mt-2 text-[14px] leading-snug text-ink-muted">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl shadow-lift">
            <RenewalPanel />
          </div>
        </div>
      </section>
    </>
  )
}
