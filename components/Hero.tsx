'use client'

// components/Hero.tsx
//
// SEO + CONTENT CHANGES
//  1. H1 now carries the primary keyword. "Cut through the noise. Get better
//     deals." is good brand copy but contains no term anyone searches for —
//     it's been demoted to the eyebrow so you keep the voice and gain the
//     ranking signal.
//  2. Sub-headline now leads with the differentiator (whole-of-market,
//     named advisor) instead of "all in one place", which is parity with
//     Bionic's offer, not a differentiator.
//  3. <img> → next/image with priority: this is your LCP element. Raw <img>
//     with no dimensions causes layout shift and ships an unoptimised PNG.
//  4. GSAP no longer hides the H1 behind opacity:0. Googlebot renders but
//     does not scroll — animating text in from invisible risks your primary
//     heading being captured empty. Text is visible by default; motion only
//     enhances, and respects prefers-reduced-motion.

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import Image from 'next/image'
import { CircleCheck, ArrowRight, Zap } from 'lucide-react'
import Link from 'next/link'

const services = ['Energy', 'Insurance', 'Waste', 'Broadband']

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  useGSAP(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      // Enhance only — never start content at opacity 0.
      gsap.from('.hero-bg', { scale: 1.15, duration: 2, ease: 'power2.out' })
      gsap.from('.hero-rise', {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
      })
    }

    const interval = setInterval(() => {
      setActiveIdx(i => (i + 1) % services.length)
    }, 2500)
    return () => clearInterval(interval)
  }, { scope: containerRef })

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero.png"
          alt="UK business owner reviewing utility bills"
          fill
          priority
          sizes="100vw"
          className="hero-bg object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full py-20">
        <div className="max-w-3xl">
          <p className="hero-rise text-xs font-bold uppercase tracking-[0.3em] text-[#FFB547] mb-5">
            mybusinessdeals · Independent UK broker
          </p>

          <h1 className="hero-rise text-4xl lg:text-6xl font-black text-white leading-[1.02] tracking-tight mb-6">
            Compare business energy, insurance,{' '}
            <span className="text-[#F0EDD5]">waste &amp; broadband</span>
          </h1>

          <p className="hero-rise text-lg lg:text-xl text-white/90 max-w-xl mb-4 font-medium leading-relaxed">
            Independent and whole-of-market
          </p>
          <p className="hero-rise text-sm text-white/70 max-w-xl mb-10">
            One named advisor. Same person at every renewal. No call centre.
          </p>

          <div className="hero-rise flex flex-wrap gap-3 mb-12">
            {services.map((svc, i) => (
              <button
                key={svc}
                type="button"
                aria-pressed={activeIdx === i}
                className={`relative px-5 py-2 rounded-full border transition-all duration-500 overflow-hidden ${
                  activeIdx === i
                    ? 'bg-[#FFB547] border-[#FFB547] text-[#1A1A2E] scale-105'
                    : 'bg-white text-[#1A1A2E] border-gray-200 hover:border-[#FFB547]'
                }`}
                onClick={() => setActiveIdx(i)}
              >
                <span className="relative z-10 text-xs font-bold tracking-widest flex items-center gap-2">
                  {activeIdx === i && <CircleCheck size={14} aria-hidden="true" />}
                  {svc}
                </span>
              </button>
            ))}
          </div>

          <div className="hero-rise flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => scrollTo('quote-form')}
              className="group relative bg-[#0057C2] text-white px-10 py-5 rounded-sm font-bold text-sm tracking-widest overflow-hidden transition-transform active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-3">
                Get my free benchmark review
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="group-hover:translate-x-2 transition-transform"
                />
              </span>
              <div className="absolute inset-0 bg-[#003E8A] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>
            <button
              onClick={() => scrollTo('how-it-works')}
              className="px-10 py-5 rounded-sm border-2 border-white/40 text-white font-bold text-sm tracking-widest hover:bg-white hover:text-[#1A1A2E] transition-colors"
            >
              How it works
            </button>
          </div>
          <Link
            href="/energy/instant-quote/"
            className="hero-rise group mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/30 transition-colors hover:bg-white hover:text-[#1A1A2E]"
          >
            <Zap size={16} aria-hidden="true" className="text-[#FFB547]" />
            Business energy? See live prices in 3 minutes
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}