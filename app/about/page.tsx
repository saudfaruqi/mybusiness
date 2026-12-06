// app/about/page.tsx
//
// SERVER COMPONENT — no 'use client'. Same bug as had: the page was
// 'use client' at the top level, so `export const metadata` was impossible
// and this page silently inherited the homepage's title/description. That
// means Google was seeing two indexable URLs (/ and /about) competing with
// identical <title> and meta description — a duplicate-content signal that
// actively works against ranking either one well. Interactive content moved
// to AboutClient.tsx; this file owns metadata + schema.

import type { Metadata } from 'next'
import AboutClient from './AboutClient'
import { SITE, SUPPLIER_COUNT, OG_IMAGE } from './../lib/site'
import { breadcrumbSchema } from './../lib/schema'

const PATH = '/about'

export const metadata: Metadata = {
  title: 'About Us: Independent Bolton Broker',
  description:
    `An independent, whole-of-market broker comparing business energy, insurance, waste and broadband from ${SUPPLIER_COUNT}+ UK suppliers.`,
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'About mybusinessdeals | Independent UK Utility Broker',
    description:
      `Independent, whole-of-market broker comparing business energy, insurance, waste and broadband from ${SUPPLIER_COUNT}+ UK suppliers.`,
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About', path: PATH },
    ]),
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
      <AboutClient />
    </>
  )
}