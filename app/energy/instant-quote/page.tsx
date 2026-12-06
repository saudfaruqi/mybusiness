// app/energy/instant-quote/page.tsx  (server component)
//
// THE WEBSITE QUOTE FORM: five short steps, then live business energy prices.
//
// PUBLIC since 6 November 2026: indexed, in app/sitemap.ts, and linked from
// the homepage hero and the energy page hero.
//
// The form itself lives in components/quote/WebsiteQuoteForm.tsx and talks to
// the CRM (lead-crm-api on Heroku). It only works while the CRM's
// "Website quotes" switch is on; with it off the form shows the call-us card.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight, Phone } from 'lucide-react'
import WebsiteQuoteForm from '../../../components/quote/WebsiteQuoteForm'
import Reveal from '../../../components/ui/Reveal'
import { SITE, OG_IMAGE } from '../../lib/site'

const PATH = '/energy/instant-quote'

export const metadata: Metadata = {
  title: 'Business Energy Prices in Minutes',
  description:
    'Find your meters by postcode and see live business electricity and gas prices from UK suppliers in a few minutes. Free, no obligation.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Business energy prices in minutes | mybusinessdeals',
    description: 'Find your meters by postcode and see live business energy prices from UK suppliers.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

// What each of the form's five steps asks for, in the form's own words
// (STEP_NAMES in components/quote/WebsiteQuoteForm.tsx).
const STEPS = [
  { name: 'Your energy', text: 'Electricity, gas or both, for your business premises, not your home.' },
  { name: 'Your address', text: 'Your business postcode. We find the meters registered at your address.' },
  { name: 'Your meters', text: 'Choose the meters you want prices for, and we check them with the suppliers.' },
  { name: 'Your business', text: 'A few details about the business and your contract end date. It is on your bill or renewal letter, and prices start from that date.' },
  { name: 'Your details', text: 'Where to send your prices. Then you see real prices you can lock in.' },
]

const POINTS = [
  'Takes about 3 minutes',
  'Free, with no obligation',
  'Prices straight from UK suppliers',
]

export default function InstantQuotePage() {
  return (
    <main className="min-h-svh bg-paper">
      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 pt-14 pb-28 sm:pt-16 lg:pt-20 lg:pb-36">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-[13px] font-semibold text-white/80">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link href="/energy/" className="hover:text-white">Business energy</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-white" aria-current="page">Get prices</span>
          </nav>
          <div className="max-w-3xl">
            <h1 className="text-display-xl font-black">
              See your business energy prices
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
              We find your meters from your postcode, check them with the suppliers, and show you real prices
              you can lock in. No forms to post, no waiting for a callback.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#quote" className="btn-primary text-base px-7 py-[18px]">
                Start my quote <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href={`tel:${SITE.phoneE164}`} className="btn-ghost-light text-base px-7 py-[18px]">
                <Phone size={17} aria-hidden="true" /> Call {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </header>

      <section id="quote" className="relative px-5 sm:px-8 pb-20 lg:pb-28 scroll-mt-24">
        <div className="mx-auto -mt-20 grid max-w-site gap-8 lg:-mt-24 lg:grid-cols-[1fr_320px] lg:gap-10">
          <div className="min-w-0">
            <WebsiteQuoteForm />
          </div>

          <aside className="space-y-4 lg:pt-0">
            <div className="card p-6">
              <p className="text-lg font-black text-ink">What to expect</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-lg text-ink marker:text-brand">
                {POINTS.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-brand-soft p-6">
              <p className="text-lg font-black text-ink">Rather talk it through?</p>
              <p className="mt-1 text-lg text-ink">Speak to an advisor, Monday to Friday, 9am to 5pm.</p>
              <a href={`tel:${SITE.phoneE164}`} className="btn-blue mt-5 w-full">
                <Phone size={16} aria-hidden="true" /> {SITE.phone}
              </a>
            </div>
            <p className="px-1 leading-relaxed text-ink">
              How we use your details: see our{' '}
              <Link href="/privacy/" className="font-bold text-brand underline underline-offset-2">privacy policy</Link>.
            </p>
          </aside>
        </div>
      </section>

      {/* The five steps, in order */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="steps-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-0">
          <Reveal className="lg:pr-12">
            <h2 id="steps-heading" className="text-display-lg font-black text-ink">What the five steps ask</h2>
          </Reveal>
          <Reveal stagger as="ol" className="grid gap-8">
            {STEPS.map((st) => (
              <li key={st.name}>
                <p className="text-xl font-black text-ink">{st.name}</p>
                <p className="mt-2 max-w-[56ch] text-lg leading-relaxed text-ink">{st.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  )
}
