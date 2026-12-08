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
import { ArrowRight, Phone } from 'lucide-react'
import { SITE, SUPPLIER_COUNT } from '../app/lib/site'
import { PHOTOS } from '../app/lib/photos'
import RenewalPanel from './home/RenewalPlanner'
import RotatingWord from './ui/RotatingWord'

gsap.registerPlugin(useGSAP)

const photo = PHOTOS['swan-lane-mill']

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

          <div className="hero-rise mt-7 flex flex-wrap sm:mt-9 items-center gap-x-7 gap-y-4">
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

          <ul className="hero-rise mt-8 grid sm:mt-11 max-w-[32rem] grid-cols-3 gap-4 sm:gap-6">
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

        {/* Photograph column with the planner on it. */}
        <div className="relative px-5 pb-8 sm:px-8 sm:pb-10 lg:p-0">
          <div className="relative h-[200px] overflow-hidden sm:h-[320px] lg:absolute lg:inset-0 lg:h-auto">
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
          {/* In normal flow on desktop and centred on the photograph, so the hero
              grows to fit the card when the timeline opens instead of the card
              running up under the fixed header. */}
          <div className="hero-panel relative z-10 -mt-12 sm:-mt-24 lg:mt-0 lg:flex lg:h-full lg:items-center lg:px-12 lg:py-14">
            {/* taste-skill-ignore: the planner genuinely floats over the photograph */}
            <div className="rounded-2xl shadow-[0_30px_60px_-24px_rgba(0,20,60,0.55)] lg:w-full lg:max-w-[400px]">
              <RenewalPanel />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
