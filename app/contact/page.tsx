// app/contact/page.tsx
//
// SERVER COMPONENT — no 'use client'. Same fix as the other pages: this
// route had no metadata of its own and was inheriting the homepage's
// title/description, which is a particularly bad gap for a contact page —
// it's one of the URLs most likely to be searched directly by brand name
// plus "contact" or "phone number". Interactive content moved to
// ContactClient.tsx; this file owns metadata + schema.

import type { Metadata } from 'next'
import ContactClient from './ContactClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { breadcrumbSchema } from './../lib/schema'

const PATH = '/contact'

export const metadata: Metadata = {
  title: 'Contact Us | Speak to an Advisor',
  description:
    'Get in touch with mybusinessdeals for business energy, insurance, waste or broadband comparisons. Call, WhatsApp, or request a callback — same-day response.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Contact mybusinessdeals',
    description:
      'Get in touch for business energy, insurance, waste or broadband comparisons. Call, WhatsApp, or request a callback.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

export default function Page() {
  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: PATH },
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
      <ContactClient />
    </>
  )
}