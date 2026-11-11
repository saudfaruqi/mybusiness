// app/insurance/page.tsx
//
// SERVER COMPONENT — no 'use client'. This is what lets the page export its
// own metadata. Your existing page.tsx started with 'use client', which in
// the App Router makes `export const metadata` impossible — so this page was
// inheriting the homepage title and description and competing with it for
// the same terms.
//
// TO WIRE THIS UP:
//   1. Rename your current app/insurance/page.tsx  ->  app/insurance/InsuranceClient.tsx
//      (keep 'use client' at the top of that file)
//   2. Rename its component:  export default function InsuranceClient() { ... }
//   3. Its imports move up one level: '../lib/x' becomes '../lib/x' still
//      works because the file stays in the same folder — no change needed.
//   4. Save this file as the new app/insurance/page.tsx
//   5. Apply the fixes in SERVICE-PAGES.md to InsuranceClient.tsx
//
// The FAQ accordion in InsuranceClient.tsx must render INSURANCE_FAQS from
// lib/faqs.ts — the schema below describes it, and Google requires the
// marked-up questions to be visible on the page.

import type { Metadata } from 'next'
import InsuranceClient from './InsuranceClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { serviceSchema, breadcrumbSchema, faqSchema } from './../lib/schema'
import { INSURANCE_FAQS } from './../lib/faqs'

const PATH = '/insurance'

export const metadata: Metadata = {
  title: 'Compare Business Insurance Quotes UK',
  description:
    "Compare UK business insurance quotes for public liability, employers' liability, professional indemnity, contents and cyber. Free, via our FCA-authorised partner.",
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Compare Business Insurance Quotes UK | mybusinessdeals',
    description:
      "Compare UK business insurance quotes for public liability, employers' liability, professional indemnity, contents and cyber. Free, via our FCA-authorised partner.",
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    serviceSchema({
      name: 'Business insurance comparison',
      description:
        'Independent comparison of UK business insurance including public liability, employers liability, professional indemnity, fleet, property and cyber cover.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business insurance', path: PATH },
    ]),
    faqSchema(INSURANCE_FAQS),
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
      <InsuranceClient />
    </>
  )
}