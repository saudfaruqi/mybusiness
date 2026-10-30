// app/energy/page.tsx
//
// SERVER COMPONENT — no 'use client'. This is what lets the page export its
// own metadata. Your existing page.tsx started with 'use client', which in
// the App Router makes `export const metadata` impossible — so this page was
// inheriting the homepage title and description and competing with it for
// the same terms.
//
// TO WIRE THIS UP:
//   1. Rename your current app/energy/page.tsx  ->  app/energy/EnergyClient.tsx
//      (keep 'use client' at the top of that file)
//   2. Rename its component:  export default function EnergyClient() { ... }
//   3. Its imports move up one level: '../lib/x' becomes '../lib/x' still
//      works because the file stays in the same folder — no change needed.
//   4. Save this file as the new app/energy/page.tsx
//   5. Apply the fixes in SERVICE-PAGES.md to EnergyClient.tsx
//
// The FAQ accordion in EnergyClient.tsx must render ENERGY_FAQS from
// lib/faqs.ts — the schema below describes it, and Google requires the
// marked-up questions to be visible on the page.

import type { Metadata } from 'next'
import EnergyClient from './EnergyClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { serviceSchema, breadcrumbSchema, faqSchema } from './../lib/schema'
import { ENERGY_FAQS } from './../lib/faqs'

const PATH = '/energy'

export const metadata: Metadata = {
  title: 'Compare Business Energy Rates',
  description:
    'Compare business gas and electricity rates from 30+ UK suppliers. Independent whole-of-market broker.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Compare Business Energy Rates | mybusinessdeals',
    description:
      'Compare business gas and electricity rates from 30+ UK suppliers. Independent whole-of-market broker.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    serviceSchema({
      name: 'Business energy comparison',
      description:
        'Independent comparison of business gas and electricity contracts from over 30 UK suppliers, including deemed and out-of-contract rate reviews.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business energy', path: PATH },
    ]),
    faqSchema(ENERGY_FAQS),
  ]

  return (
    <>
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <EnergyClient />
    </>
  )
}