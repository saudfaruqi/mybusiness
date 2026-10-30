// app/partner/page.tsx
//
// SERVER COMPONENT — no 'use client'. Same fix as about: the page
// was 'use client' at the top level, so it had no metadata of its own and
// was inheriting the homepage's title/description — a duplicate-content
// signal against a page that should be ranking for "referral partner
// programme" type searches. Interactive content moved to PartnerClient.tsx;
// this file owns metadata + schema.

import type { Metadata } from 'next'
import PartnerClient from './PartnerClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { breadcrumbSchema, faqSchema } from './../lib/schema'
import { PARTNER_FAQS } from './../lib/faqs'

const PATH = '/partner'

export const metadata: Metadata = {
  title: 'Referral Partner: Earn 50% Commission',
  description:
    'Refer UK business clients for energy, insurance, waste and broadband and earn 50% of every deal we close. Free to join, full CRM visibility on every lead.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Referral Partner Programme | mybusinessdeals',
    description:
      'Refer UK business clients and earn 50% of every deal we close. Free to join, full CRM visibility on every lead.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Partner programme', path: PATH },
    ]),
    faqSchema(PARTNER_FAQS),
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
      <PartnerClient />
    </>
  )
}