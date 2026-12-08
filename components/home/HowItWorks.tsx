'use client'

// components/home/HowItWorks.tsx
//
// "From your bill to your new contract, step by step." (9 Dec 2026, after a
// reference the owner liked.) A navy page with one glowing cream line that
// draws itself as you scroll and lights each stop as it reaches it.
//  • Desktop: the line snakes down the middle, steps alternate left and right.
//  • Phone: the line runs down the left, steps sit to its right.
//  • Reduced motion: the line is drawn in full and every stop is lit.
// All step text is in the page from the start; only the line and the stop
// highlights animate.

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, FileText, Search, Scale, Repeat, BellRing } from 'lucide-react'
import { SITE, SUPPLIER_COUNT } from '../../app/lib/site'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const steps = [
  {
    icon: FileText,
    who: 'You',
    name: 'Send us one recent bill',
    text: 'A photo or PDF is fine. It shows your supplier, rates, usage and contract end date, so there are no long forms.',
  },
  {
    icon: Search,
    who: 'We',
    name: `Check it against ${SUPPLIER_COUNT}+ suppliers`,
    text: 'We compare what you pay with what the market would charge your business today, line by line. An advisor calls you within 2 working hours.',
  },
  {
    icon: Scale,
    who: 'You',
    name: 'Decide with the facts in front of you',
    text: 'You get the result in writing. If your current deal is already good, we tell you. Nothing to sign until you choose.',
  },
  {
    icon: Repeat,
    who: 'We',
    name: 'Handle the switch',
    text: 'We deal with the old and new supplier for you. No gap in supply and nothing to fit.',
  },
  {
    icon: BellRing,
    who: 'We',
    name: 'Watch your renewal date',
    text: 'The same advisor comes back well before your contract ends, so you never roll onto out-of-contract rates.',
  },
]

// The line passes through the centre (x=100) at each stop: y = 100, 300, 500, 700, 900.
const PATH =
  'M100 0 L100 100 C175 150,175 250,100 300 C25 350,25 450,100 500 C175 550,175 650,100 700 C25 750,25 850,100 900 L100 1000'

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const lines = gsap.utils.toArray<SVGPathElement>('.hiw-draw')
      const stops = gsap.utils.toArray<HTMLElement>('.hiw-stop')
      const spark = root.current?.querySelector<HTMLElement>('.hiw-spark')
      const guide = root.current?.querySelector<SVGPathElement>('.hiw-guide')
      const svg = guide?.ownerSVGElement
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        lines.forEach(l => {
          l.style.strokeDasharray = 'none'
        })
        stops.forEach(s => s.classList.add('is-lit'))
        if (spark) spark.style.opacity = '0'
        return
      }
      // The spark rides the head of the line. The SVG is stretched
      // (preserveAspectRatio none), so the point is mapped to pixels by hand.
      const total = guide ? guide.getTotalLength() : 0
      const placeSpark = (p: number) => {
        if (!spark || !guide || !svg) return
        const pt = guide.getPointAtLength(total * p)
        const box = svg.getBoundingClientRect()
        const host = spark.parentElement!.getBoundingClientRect()
        spark.style.transform = `translate(${box.left - host.left + (pt.x / 200) * box.width}px, ${box.top - host.top + (pt.y / 1000) * box.height}px)`
        spark.style.opacity = p > 0.005 && p < 0.995 ? '1' : '0'
      }
      // With non-scaling strokes the browser measures dashes in screen
      // pixels (pathLength is ignored), and the stretched SVG makes screen
      // length grow unevenly along the path. So keep a table of on-screen
      // length at each sample and draw exactly up to the spark.
      const N = 240
      let cum: number[] = [0]
      let L = 1
      const measure = () => {
        if (!guide || !svg) return
        const box = svg.getBoundingClientRect()
        cum = [0]
        let prev: { x: number; y: number } | null = null
        for (let k = 0; k <= N; k++) {
          const pt = guide.getPointAtLength((total * k) / N)
          const cur = { x: (pt.x / 200) * box.width, y: (pt.y / 1000) * box.height }
          if (prev) cum.push(cum[cum.length - 1] + Math.hypot(cur.x - prev.x, cur.y - prev.y))
          prev = cur
        }
        L = Math.max(1, cum[N])
        lines.forEach(l => {
          l.removeAttribute('pathLength')
          l.style.strokeDasharray = `${L} ${L}`
        })
      }
      const drawnAt = (p: number) => {
        const f = Math.min(N, Math.max(0, p * N))
        const i = Math.floor(f)
        return i >= N ? cum[N] : cum[i] + (cum[i + 1] - cum[i]) * (f - i)
      }
      measure()
      ScrollTrigger.addEventListener('refresh', measure)
      const state = { p: 0 }
      gsap.to(state, {
        p: 1,
        ease: 'none',
        scrollTrigger: { trigger: '.hiw-track', start: 'top 65%', end: 'bottom 65%', scrub: 0.6 },
        onUpdate: () => {
          lines.forEach(l => (l.style.strokeDashoffset = String(L - drawnAt(state.p))))
          placeSpark(state.p)
          // A stop lights once the head of the line reaches its icon.
          if (!guide || !svg) return
          const headY = svg.getBoundingClientRect().top + (guide.getPointAtLength(total * state.p).y / 1000) * svg.getBoundingClientRect().height
          stops.forEach(s => {
            const icon = s.querySelector<HTMLElement>('.hiw-icon')
            const r = (icon ?? s).getBoundingClientRect()
            s.classList.toggle('is-lit', state.p > 0.005 && headY >= r.top + r.height / 2 - 4)
          })
        },
      })
      return () => ScrollTrigger.removeEventListener('refresh', measure)
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="how-it-works"
      className="relative overflow-hidden bg-brand-deep px-5 py-16 text-white sm:px-8 sm:py-24 lg:py-28"
      aria-labelledby="how-heading"
    >
      <div className="relative mx-auto max-w-site">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="max-w-[40rem]">
            <h2 id="how-heading" className="text-display-lg font-black leading-[1.02]">
              From your bill to your new contract, step by step.
            </h2>
            <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-white/80">
              You only do the first step, and it takes about as long as finding the bill.
            </p>
          </div>
          {/* Start card: fills the space beside the heading on desktop. */}
          <div className="rounded-3xl bg-white/[0.07] p-6 sm:p-7 lg:w-[22rem]">
            <p className="text-[15px] font-bold text-white">Start with step one</p>
            <p className="mt-1 text-[15px] leading-relaxed text-white/70">Send a bill and your advisor does the rest.</p>
            <a
              href={`mailto:${SITE.email}?subject=${encodeURIComponent('My bill for a benchmark review')}`}
              className="btn-primary mt-5 w-full px-6"
            >
              Email us your bill <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#quote-form" className="mt-3 flex min-h-[44px] items-center justify-center font-bold text-white/90 underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
              Or fill in the form
            </a>
          </div>
        </div>

        <div className="hiw-track relative mt-14 sm:mt-20">
          {/* The line: a dotted guide and the drawn line over it. */}
          <svg
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-12 sm:w-14 lg:left-1/2 lg:w-40 lg:-translate-x-1/2"
            viewBox="0 0 200 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="hiw-guide" d={PATH} fill="none" stroke="rgba(240,237,213,0.28)" strokeWidth="2" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" />
            <path
              className="hiw-draw"
              d={PATH}
              fill="none"
              stroke="#F0EDD5"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset="1"
            />
          </svg>
          {/* The spark at the head of the line. */}
          <span
            aria-hidden="true"
            className="hiw-spark pointer-events-none absolute left-0 top-0 z-10 -ml-2 -mt-2 h-4 w-4 rounded-full bg-cream opacity-0 transition-opacity duration-300"
          />

          <ol className="relative grid auto-rows-fr">
            {steps.map((st, i) => {
              const Icon = st.icon
              const right = i % 2 === 1
              return (
                <li
                  key={st.name}
                  className="hiw-stop group grid grid-cols-[48px_1fr] items-center gap-4 py-4 sm:grid-cols-[56px_1fr] sm:gap-6 sm:py-5 lg:grid-cols-[1fr_160px_1fr] lg:gap-0"
                >
                  <div
                    className={`col-start-2 row-start-1 rounded-3xl bg-white/[0.06] p-5 transition-colors duration-500 group-[.is-lit]:bg-white/[0.1] sm:p-7 ${
                      right ? 'lg:col-start-3 lg:ml-8' : 'lg:col-start-1 lg:mr-8'
                    }`}
                  >
                    <p className="text-[15px] font-bold text-white/70 transition-colors duration-500 group-[.is-lit]:text-brass">
                      {st.who === 'You' ? 'You do this' : 'We do this'}
                    </p>
                    <h3 className="mt-2 text-xl font-black leading-tight text-white/85 transition-colors duration-500 group-[.is-lit]:text-white sm:text-2xl">
                      {st.name}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-white/70 transition-colors duration-500 group-[.is-lit]:text-white/90">
                      {st.text}
                    </p>
                  </div>
                  <span
                    className="hiw-icon col-start-1 row-start-1 flex h-12 w-12 items-center justify-center justify-self-start rounded-full border border-white/30 bg-brand-deep text-white/75 transition-[transform,background-color,color,border-color] duration-500 group-[.is-lit]:scale-110 group-[.is-lit]:border-brass group-[.is-lit]:bg-brass group-[.is-lit]:text-brand-deep sm:h-14 sm:w-14 lg:col-start-2 lg:justify-self-center"
                    aria-hidden="true"
                  >
                    <Icon size={22} />
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
