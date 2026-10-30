// app/waste/page.tsx
//
// SERVER COMPONENT — no 'use client'. This is what lets the page export its
// own metadata. Your existing page.tsx started with 'use client', which in
// the App Router makes `export const metadata` impossible — so this page was
// inheriting the homepage title and description and competing with it for
// the same terms.
//
// TO WIRE THIS UP:
//   1. Rename your current app/waste/page.tsx  ->  app/waste/WasteClient.tsx
//      (keep 'use client' at the top of that file)
//   2. Rename its component:  export default function WasteClient() { ... }
//   3. Its imports move up one level: '../lib/x' becomes '../lib/x' still
//      works because the file stays in the same folder — no change needed.
//   4. Save this file as the new app/waste/page.tsx
//   5. Apply the fixes in SERVICE-PAGES.md to WasteClient.tsx
//
// The FAQ accordion in WasteClient.tsx must render WASTE_FAQS from
// lib/faqs.ts — the schema below describes it, and Google requires the
// marked-up questions to be visible on the page.

import type { Metadata } from 'next'
import WasteClient from './WasteClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { serviceSchema, breadcrumbSchema, faqSchema } from './../lib/schema'
import { WASTE_FAQS } from './../lib/faqs'

const PATH = '/waste'

export const metadata: Metadata = {
  title: 'Compare Commercial Waste Prices',
  description:
    'Compare the best business and commercial waste management prices and deals across the UK — general, recycling, hazardous and clinical waste, and skip hire.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Best Business Waste Management Prices & Deals | mybusinessdeals',
    description:
      'Compare the best business and commercial waste management prices and deals across the UK — general, recycling, hazardous and clinical waste, and skip hire. Duty of Care compliant, registered carriers only.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    serviceSchema({
      name: 'Commercial waste collection comparison',
      description:
        'Independent comparison of commercial waste collection, recycling, hazardous waste, clinical waste and skip hire from registered UK waste carriers.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Waste collection', path: PATH },
    ]),
    faqSchema(WASTE_FAQS),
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
      <WasteClient />
    </>
  )
}