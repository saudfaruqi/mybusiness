// app/energy/instant-quote/page.tsx  (server component)
//
// THE WEBSITE QUOTE FORM: five short steps, then live business energy prices.
//
// SOFT LAUNCH: this page is deliberately hidden while the first 10–20 quotes
// are checked by hand. It is noindex/nofollow, it is NOT in app/sitemap.ts,
// and nothing on the site links to it yet. To launch publicly:
//   1. remove the `robots` block below,
//   2. add '/energy/instant-quote' to LAST_UPDATED in app/sitemap.ts,
//   3. link to it from the energy page and the hero.
//
// The form itself lives in components/quote/WebsiteQuoteForm.tsx and talks to
// the CRM (lead-crm-api on Heroku). It only works while the CRM's
// "Website quotes" switch is on; with it off the form shows the call-us card.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ChevronRight, ShieldCheck, Clock, BadgePoundSterling } from 'lucide-react'
import WebsiteQuoteForm from '../../../components/quote/WebsiteQuoteForm'
import { SITE, OG_IMAGE } from '../../lib/site'

const PATH = '/energy/instant-quote'

export const metadata: Metadata = {
  title: 'Business Energy Prices in Minutes',
  description:
    'Find your meters by postcode and see live business electricity and gas prices from UK suppliers in a few minutes. Free, no obligation.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Business energy prices in minutes | mybusinessdeals',
    description: 'Find your meters by postcode and see live business energy prices from UK suppliers.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

const POINTS = [
  { icon: Clock, text: 'Takes about 3 minutes' },
  { icon: BadgePoundSterling, text: 'Free, with no obligation' },
  { icon: ShieldCheck, text: 'Prices straight from UK suppliers' },
]

export default function InstantQuotePage() {
  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      <header className="bg-[#0057C2] px-4 pt-28 pb-10 sm:px-6 lg:pt-36 lg:pb-14">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/energy" className="hover:text-white">Business energy</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Get prices</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Live prices</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            See your business energy prices
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            We find your meters from your postcode, check them with the suppliers, and show you real prices
            you can lock in. No forms to post, no waiting for a callback.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 text-sm font-semibold text-white/90">
                <Icon size={16} className="text-[#FFB547]" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="px-4 py-10 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-3xl">
          <WebsiteQuoteForm />
          <p className="mt-6 text-center text-xs leading-relaxed text-[#4A4A5E]">
            My Business Deals is a trading name of My Energy Deals Ltd (company 15509088). See our{' '}
            <Link href="/privacy" className="font-bold text-[#0057C2] underline">privacy policy</Link>.
          </p>
        </div>
      </section>
    </main>
  )
}
