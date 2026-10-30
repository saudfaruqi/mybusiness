// app/broadband/page.tsx
//
// SERVER COMPONENT — no 'use client'. This is what lets the page export its
// own metadata. Your existing page.tsx started with 'use client', which in
// the App Router makes `export const metadata` impossible — so this page was
// inheriting the homepage title and description and competing with it for
// the same terms.
//
// TO WIRE THIS UP:
//   1. Rename your current app/broadband/page.tsx  ->  app/broadband/BroadbandClient.tsx
//      (keep 'use client' at the top of that file)
//   2. Rename its component:  export default function BroadbandClient() { ... }
//   3. Its imports move up one level: '../lib/x' becomes '../lib/x' still
//      works because the file stays in the same folder — no change needed.
//   4. Save this file as the new app/broadband/page.tsx
//   5. Apply the fixes in SERVICE-PAGES.md to BroadbandClient.tsx
//
// The FAQ accordion in BroadbandClient.tsx must render BROADBAND_FAQS from
// lib/faqs.ts — the schema below describes it, and Google requires the
// marked-up questions to be visible on the page.

import type { Metadata } from 'next'
import BroadbandClient from './BroadbandClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { serviceSchema, breadcrumbSchema, faqSchema } from './../lib/schema'
import { BROADBAND_FAQS } from './../lib/faqs'

const PATH = '/broadband'

export const metadata: Metadata = {
  title: 'Compare Business Broadband',
  description:
    'Compare business broadband, full fibre and leased lines from UK providers. Independent advice on speed, contention and service levels \u2014 free to use.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Compare Business Broadband | mybusinessdeals',
    description:
      'Compare business broadband, full fibre and leased lines from UK providers. Independent advice on speed, contention and service levels \u2014 free to use.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    serviceSchema({
      name: 'Business broadband comparison',
      description:
        'Independent comparison of UK business broadband, full fibre and dedicated leased line connectivity, including service level and contract term advice.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business broadband', path: PATH },
    ]),
    faqSchema(BROADBAND_FAQS),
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
      <BroadbandClient />
    </>
  )
}