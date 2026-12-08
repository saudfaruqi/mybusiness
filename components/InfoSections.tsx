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
import { HOMEPAGE_FAQS } from '../app/lib/faqs'
import { SITE, SUPPLIER_COUNT } from '../app/lib/site'
import { PHOTOS } from '../app/lib/photos'
import Reveal from './ui/Reveal'
import PanoramaStrip from './ui/PanoramaStrip'
import HowItWorks from './home/HowItWorks'
import FaqRows from './home/FaqRows'
import { ArrowRight } from 'lucide-react'

// Set to false until you can evidence the number with real records.
const SHOW_CUSTOMER_COUNT = true
const CUSTOMER_COUNT = '2,000+'


export default function InfoSections() {
  const town = PHOTOS['farnworth-library']

  return (
    <>
      {/* 1. How it works: the scroll-drawn line */}
      <HowItWorks />

      {/* 2. Independence and the numbers (9 Dec 2026): a light band with the
          statement on the left and three number cards on the right. Replaced
          a dark photo band that sat straight after the navy how-it-works. */}
      <section className="bg-sand px-5 py-16 sm:px-8 sm:py-24 lg:py-28" aria-labelledby="paid-heading">
        <div className="mx-auto grid max-w-site items-center gap-10 lg:grid-cols-[40%_1fr] lg:gap-14">
          <Reveal>
            <h2 id="paid-heading" className="max-w-[16ch] text-display-lg font-black leading-[1.02] text-ink">
              Independent and whole of market
            </h2>
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-ink-muted">
              We are not tied to any supplier. We compare the whole panel and recommend what suits your
              business, then the same advisor looks after it at every renewal.
            </p>
          </Reveal>
          <Reveal stagger as="ul" className={`grid gap-4 ${SHOW_CUSTOMER_COUNT ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {[
              ...(SHOW_CUSTOMER_COUNT ? [{ n: CUSTOMER_COUNT, l: 'UK businesses helped' }] : []),
              { n: `${SUPPLIER_COUNT}+`, l: 'suppliers on the panel' },
              { n: 'One', l: 'named advisor for every renewal' },
            ].map((x, i) => (
              <li
                key={x.l}
                className={`flex min-h-[180px] flex-col justify-between rounded-3xl p-6 sm:min-h-[220px] sm:p-7 ${
                  i === 0 ? 'bg-brand-deep text-white' : 'bg-white text-ink'
                }`}
              >
                <p className={`text-[clamp(2.1rem,2.9vw,3rem)] font-black leading-none tracking-[-0.03em] ${i === 0 ? 'text-cream' : 'text-brand-deep'}`}>
                  {x.n}
                </p>
                <p className={`mt-6 text-[17px] leading-snug ${i === 0 ? 'text-white/85' : 'text-ink-muted'}`}>{x.l}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. About: the patch, with the photograph as a drop capital */}
      <section className="bg-white px-5 py-16 sm:py-24 sm:px-8 lg:py-36" aria-labelledby="about-heading">
        <h2 id="about-heading" className="sr-only">Who we are</h2>
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[16%_1fr] lg:gap-12">
          <ul className="order-2 grid grid-cols-2 gap-4 text-[15px] text-ink sm:grid-cols-4 lg:order-1 lg:grid-cols-1 lg:content-start lg:gap-6">
            <li><span className="block font-bold">Clients</span>All over the UK</li>
            <li><span className="block font-bold">Visits</span>North West, in person</li>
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
              <span className="font-bold">We work with businesses all over the UK</span>. Most of it happens by
              phone and email, so it makes no difference where your premises are.
            </p>
            <p className="mt-6 text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.35] tracking-[-0.01em] text-ink-muted">
              Every client gets one advisor, the same person at every renewal, who already knows the account.
            </p>
            <Link href="/about/" className="link-arrow mt-8 min-h-[44px] text-lg">About us</Link>
          </Reveal>
        </div>
      </section>

      {/* A wide view of Bolton between the about and FAQ sections. */}
      <PanoramaStrip photo="rivington-pike" />

      {/* 4. FAQ: numbered rows that open one at a time (9 Dec 2026). The
          answers stay in the page when closed, so the FAQPage schema still
          describes visible content. */}
      <section className="bg-paper px-5 py-16 sm:py-24 sm:px-8 lg:py-32" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[36%_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="faq-heading" className="text-display-lg font-black leading-[1.02] text-ink">
              Questions business owners ask.
            </h2>
            <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-ink-muted">
              Got one that is not here? Call {SITE.phone} and ask the advisor.
            </p>
          </div>
          <FaqRows faqs={HOMEPAGE_FAQS} />
        </div>
      </section>

      {/* 5. Closing call to action, a big navy card (9 Dec 2026). */}
      <section className="bg-paper px-5 pb-16 sm:px-8 sm:pb-24 lg:pb-32" aria-labelledby="cta-heading">
        <div className="relative mx-auto max-w-site overflow-hidden rounded-[28px] bg-brand-deep px-6 py-16 text-center text-white sm:px-12 sm:py-24">
          <h2 id="cta-heading" className="relative mx-auto max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[-0.03em]">
            Renewal coming up? Let&apos;s sort it.
          </h2>
          <p className="relative mx-auto mt-6 max-w-[44ch] text-lg leading-relaxed text-white/85">
            Send one bill. Your advisor checks it against {SUPPLIER_COUNT}+ suppliers and calls you within 2 working hours. Free, and no obligation.
          </p>
          <div className="relative mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a href="#quote-form" className="btn-primary px-7 text-base">
              Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="inline-flex min-h-[44px] items-center font-bold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">
              Or call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
