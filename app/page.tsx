// app/page.tsx
//
// Server component (no 'use client') so it can export metadata and inject
// page-level JSON-LD. The animated pieces stay client components underneath.
//
// PATTERN TO REPLICATE on /energy, /insurance, /waste, /broadband
// /about, /partner, /contact: if a page file starts with 'use client', it
// CANNOT export `metadata` — App Router forbids it. Those pages are currently
// inheriting the root title and description, which means every one of them is
// competing with the homepage for the same terms and none has a targeted
// title. Split each into:
//     page.tsx        → server component, exports metadata + schema
//     PageClient.tsx  → 'use client', all the GSAP/interactive JSX

import type { Metadata } from 'next'
import Hero from '../components/Hero'
import Services from '../components/Services'
import FilmSection from '../components/FilmSection'
import InfoSections from '../components/InfoSections'
import LatestGuides from '../components/LatestGuides'
import Testimonials from '../components/Testimonials'
import LeadCaptureBanner from '../components/LeadCaptureBanner'
import ExitIntentPopup from '../components/ExitIntentPopup'
import { SITE, OG_IMAGE } from './lib/site'
import { faqSchema } from './lib/schema'
import { HOMEPAGE_FAQS } from './lib/faqs'

export const metadata: Metadata = {
  // Brand first: Google's site-name system and brand searches both lean on
  // the homepage title, and "Compare Business Energy…" first told it nothing
  // about who the site belongs to.
  // `absolute` bypasses the layout's "%s | mybusinessdeals" template — the
  // brand is already in this title. Keep it under ~55 characters: Google cut
  // the previous 64-character title off at "Insurance ...".
  // The description gives a reason to click (live prices in 3 minutes); at
  // ~140 characters it shows in full. It never names the town (owner, 8 Dec
  // 2026: Farnworth/Bolton is not to be mentioned in descriptions or social).
  title: {
    absolute: 'mybusinessdeals | Business Energy & Insurance Broker',
  },
  description:
    'Compare business energy from 30+ UK suppliers and see live prices in 3 minutes. Insurance, waste and broadband too. Independent UK broker.',
  alternates: { canonical: SITE.url },
  openGraph: {
    title: 'mybusinessdeals | Business Energy & Insurance Broker',
    description: 'Compare business energy from 30+ UK suppliers and see live prices in 3 minutes. Insurance, waste and broadband too. Independent UK broker.',
    url: SITE.url,
    siteName: SITE.name,
    locale: 'en_GB',
    type: 'website',
    images: [OG_IMAGE],
  },
}

export default function Home() {
  return (
    <>
      {/* FAQ schema describes the FAQ block InfoSections renders on this
          page. Both import HOMEPAGE_FAQS from lib/faqs.ts, so the markup and
          the visible content can never drift apart. Never put this in a
          shared layout — schema must match what users see on THIS page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(HOMEPAGE_FAQS)),
        }}
      />
      <main>
        <Hero />
        <Services />
        <InfoSections />
        <FilmSection />
        <Testimonials />
        <LatestGuides />
        <LeadCaptureBanner />
        <ExitIntentPopup />
      </main>
    </>
  )
}