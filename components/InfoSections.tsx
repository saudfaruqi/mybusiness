// components/InfoSections.tsx
//
// Homepage middle, "printed report" direction (6 Nov 2026):
//  1. How it works: three plain steps, with the real ways to send a bill.
//     (A decorative squares diagram was tried and removed: it said nothing.)
//  2. A full-width brand-blue page: independence, with the three numbers set
//     as text beneath it. No commission wording (owner's instruction).
//  3. About: a square photograph floated like a drop capital inside a
//     paragraph. We work UK-wide from Farnworth, Bolton.
//  4. FAQ: large questions left, answers beside, all open. Text comes from
//     lib/faqs.ts so it always matches the FAQPage schema.

import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { HOMEPAGE_FAQS } from '../app/lib/faqs'
import { SITE, SUPPLIER_COUNT } from '../app/lib/site'
import { PHOTOS } from '../app/lib/photos'
import Reveal from './ui/Reveal'
import PanoramaStrip from './ui/PanoramaStrip'

// Set to false until you can evidence the number with real records.
const SHOW_CUSTOMER_COUNT = true
const CUSTOMER_COUNT = '2,000+'

const steps = [
  {
    who: 'You',
    name: 'Send us one recent bill',
    text: 'A photo or PDF is fine. It shows us your supplier, rates, usage and contract end date, so there are no long forms.',
    detail: `Email ${SITE.email} or call ${SITE.phone}`,
  },
  {
    who: 'We',
    name: 'Check it against the market',
    text: `We compare what you pay with what ${SUPPLIER_COUNT}+ suppliers would charge your business today, line by line.`,
    detail: 'An advisor calls you within 2 working hours',
  },
  {
    who: 'You',
    name: 'Decide, with the facts in front of you',
    text: 'You get the result in writing. If your current deal is already good, we tell you. Switch or stay, it is your call.',
    detail: 'Nothing to sign until you choose',
  },
]

export default function InfoSections() {
  const town = PHOTOS['farnworth-library']

  return (
    <>
      {/* 1. How it works */}
      <section id="how-it-works" className="bg-paper px-5 py-14 sm:py-20 sm:px-8 lg:py-32" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[38%_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="how-heading" className="text-display-lg font-black text-ink">How it works</h2>
            <p className="mt-5 max-w-[38ch] text-lg leading-relaxed text-ink">
              Three steps. You only do the first one, and it takes about as long as finding the bill.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent('My bill for a benchmark review')}`}
                className="btn-blue"
              >
                Email us your bill <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a href="#quote-form" className="link-arrow min-h-[44px]">Or fill in the form</a>
            </div>
          </div>

          <Reveal stagger as="ol" className="grid gap-3">
            {steps.map((st, i) => (
              <li key={st.name} className="grid grid-cols-[auto_1fr] gap-4 bg-white p-5 sm:gap-7 sm:p-8">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-base font-black text-white sm:h-14 sm:w-14 sm:text-2xl"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <p className="text-[15px] font-bold text-brand">{st.who}</p>
                  <h3 className="mt-1 text-xl font-black leading-tight text-ink sm:text-2xl">{st.name}</h3>
                  <p className="mt-2 max-w-[52ch] text-base leading-relaxed text-ink sm:mt-3 sm:text-lg">{st.text}</p>
                  <p className="mt-3 flex items-start gap-2 text-[14px] font-semibold text-ink sm:mt-4 sm:text-[15px]">
                    <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-energy" />
                    {st.detail}
                  </p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 2. Colour page: independence and the numbers */}
      <section className="photo-band photo-townhall px-5 py-16 sm:py-24 text-white sm:px-8 lg:py-36" aria-labelledby="paid-heading">
        <div className="mx-auto max-w-site">
          <Reveal>
            <h2 id="paid-heading" className="max-w-[18ch] text-display-lg font-black">
              Independent and whole of market
            </h2>
            <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-white">
              We are not tied to any supplier. We compare the whole panel and recommend what suits your
              business, then the same advisor looks after it at every renewal.
            </p>
          </Reveal>
          <Reveal stagger as="ul" className="mt-10 grid grid-cols-3 gap-4 sm:mt-16 sm:gap-10">
            {SHOW_CUSTOMER_COUNT && (
              <li>
                <p className="text-[1.6rem] font-black leading-none text-brass sm:text-display-lg">{CUSTOMER_COUNT}</p>
                <p className="mt-2 text-[14px] leading-snug text-white sm:mt-1 sm:text-lg">UK businesses helped</p>
              </li>
            )}
            <li>
              <p className="text-[1.6rem] font-black leading-none text-brass sm:text-display-lg">{SUPPLIER_COUNT}+</p>
              <p className="mt-2 text-[14px] leading-snug text-white sm:mt-1 sm:text-lg">suppliers on the panel</p>
            </li>
            <li>
              <p className="text-[1.6rem] font-black leading-none text-brass sm:text-display-lg">One</p>
              <p className="mt-2 text-[14px] leading-snug text-white sm:mt-1 sm:text-lg">named advisor for every renewal</p>
            </li>
          </Reveal>
        </div>
      </section>

      {/* 3. About: the patch, with the photograph as a drop capital */}
      <section className="bg-white px-5 py-16 sm:py-24 sm:px-8 lg:py-36" aria-labelledby="about-heading">
        <h2 id="about-heading" className="sr-only">Who we are</h2>
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[16%_1fr] lg:gap-12">
          <ul className="order-2 grid grid-cols-2 gap-4 text-[15px] text-ink sm:grid-cols-4 lg:order-1 lg:grid-cols-1 lg:content-start lg:gap-6">
            <li><span className="block font-bold">Clients</span>All over the UK</li>
            <li><span className="block font-bold">Office</span>Farnworth, Bolton</li>
            <li><span className="block font-bold">Open</span>Mon to Fri, 9 to 5</li>
            <li><span className="block font-bold">Phone</span><a href={`tel:${SITE.phoneE164}`} className="underline underline-offset-2 hover:text-brand">{SITE.phone}</a></li>
          </ul>
          <Reveal className="order-1 lg:order-2">
            <p className="text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.35] tracking-[-0.01em] text-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={town.src800}
                width={town.w}
                height={town.h}
                alt={town.alt}
                loading="lazy"
                decoding="async"
                className="float-left mr-[0.5em] mt-[0.2em] h-[4.6em] w-[4.6em] object-cover"
              />
              <span className="font-bold">We work with businesses all over the UK</span>, from our office in Farnworth,
              Bolton. Most of it happens by phone and email, so it makes no difference where your premises are.
            </p>
            <p className="mt-6 text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.35] tracking-[-0.01em] text-ink-muted">
              Every client gets one advisor, the same person at every renewal, who already knows the account.
            </p>
            <Link href="/about/" className="link-arrow mt-8 min-h-[44px] text-lg">About us</Link>
          </Reveal>
        </div>
      </section>

      {/* A wide view of Bolton between the about and FAQ sections. */}
      <PanoramaStrip photo="winter-hill-panorama" />

      {/* 4. FAQ: visible content that the FAQPage schema describes */}
      <section className="bg-paper px-5 py-16 sm:py-24 sm:px-8 lg:py-36" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="faq-heading" className="text-[clamp(1.5rem,2.6vw,2.5rem)] font-bold leading-[1.1] text-ink-muted">
            Business energy, answered
          </h2>
          <dl className="mt-10 grid gap-10 sm:mt-14 sm:gap-16 lg:mt-20 lg:gap-20">
            {HOMEPAGE_FAQS.map(faq => (
              <Reveal key={faq.q} className="grid gap-4 lg:grid-cols-12">
                <dt className="text-[clamp(1.5rem,2.6vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-ink lg:col-span-6">
                  {faq.q}
                </dt>
                <dd className="max-w-[44ch] text-lg leading-relaxed text-ink lg:col-span-5 lg:col-start-8 lg:pt-2">
                  {faq.a}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
