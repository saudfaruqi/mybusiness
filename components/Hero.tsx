'use client'

// components/Hero.tsx
//
// Homepage hero (third pass, 6 Nov 2026).
//  • Split: brand-blue copy column on the left, a full-height photograph of
//    Bolton on the right running to the edge of the screen, with the renewal
//    planner sitting on the photograph.
//  • Phone: copy, then the photograph, with the planner overlapping it.
//  • Text is never hidden for animation: everything paints on first render
//    and is only nudged into place. The photo is the LCP image, so it loads
//    eagerly with high priority.
//  • No gradients, badges or labels above the heading.

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ArrowRight, Phone, Check } from 'lucide-react'
import { SITE, SUPPLIER_COUNT } from '../app/lib/site'
import { PHOTOS } from '../app/lib/photos'
import RenewalPanel from './home/RenewalPlanner'

gsap.registerPlugin(useGSAP)

const photo = PHOTOS['swan-lane-mill']

const facts = [
  `${SUPPLIER_COUNT}+ suppliers compared`,
  'No fee to you',
  'One named advisor',
]

export default function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Position only. Nothing starts invisible.
    gsap.from('.hero-rise', { y: 26, duration: 0.9, ease: 'expo.out', stagger: 0.06 })
    gsap.from('.hero-panel', { y: 40, duration: 1.1, ease: 'expo.out', delay: 0.15 })
    gsap.fromTo('.hero-photo', { scale: 1.06 }, { scale: 1, duration: 2.2, ease: 'power2.out' })
  }, { scope: root })

  return (
    <section
      ref={root}
      className="bg-brand pt-[68px] text-white lg:pt-[80px]"
      aria-labelledby="hero-heading"
    >
      <div className="grid lg:min-h-[min(calc(100svh-80px),860px)] lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy column, aligned to the site's content edge on wide screens. */}
        <div className="flex flex-col justify-center px-5 pb-12 pt-10 sm:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))] lg:pr-16">
          <h1
            id="hero-heading"
            className="hero-rise text-[clamp(2.3rem,3.9vw,3.85rem)] font-black leading-[1.02] tracking-[-0.035em]"
          >
            Compare business energy, insurance, waste &amp; broadband
          </h1>
          <p className="hero-rise mt-6 max-w-[42ch] text-lg leading-relaxed sm:text-xl">
            An independent UK broker. One named advisor checks your bills against {SUPPLIER_COUNT}+ suppliers
            and looks after every renewal.
          </p>

          <div className="hero-rise mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#quote-form" className="btn-primary px-7 text-base">
              Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href={`tel:${SITE.phoneE164}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-lg font-bold underline decoration-amber decoration-2 underline-offset-4 hover:text-amber"
            >
              <Phone size={18} aria-hidden="true" /> {SITE.phone}
            </a>
          </div>

          <ul className="hero-rise mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[15px] font-semibold sm:text-base">
            {facts.map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber text-ink">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Photograph column with the planner on it. */}
        <div className="relative px-5 pb-10 sm:px-8 lg:p-0">
          <div className="relative h-[240px] overflow-hidden sm:h-[320px] lg:absolute lg:inset-0 lg:h-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo.src1400}
              srcSet={`${photo.src800} 800w, ${photo.src1400} 1400w`}
              sizes="(min-width: 1024px) 48vw, 100vw"
              width={photo.w}
              height={photo.h}
              alt={photo.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="hero-photo h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <div className="hero-panel relative z-10 -mt-14 sm:-mt-24 lg:absolute lg:bottom-10 lg:left-10 lg:right-auto lg:mt-0 lg:w-[min(440px,calc(100%-5rem))]">
            {/* taste-skill-ignore: the planner genuinely floats over the photograph */}
            <div className="shadow-[0_30px_60px_-24px_rgba(0,20,60,0.55)]">
              <RenewalPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
