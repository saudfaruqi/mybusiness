// app/complaints/page.tsx
//
// SERVER COMPONENT — your existing page.tsx starts with 'use client', which
// in the App Router makes `export const metadata` impossible. It was
// inheriting the homepage title and description.
//
// TO WIRE UP:
//   1. Rename app/complaints/page.tsx -> app/complaints/ComplaintsClient.tsx
//   2. Replace it with the corrected client file supplied alongside this one
//   3. Save this file as the new app/complaints/page.tsx
//
// ⚠️ READ COMPLAINTS-PAGE.md BEFORE PUBLISHING. The escalation routes on the
// old page were wrong for four of your five services, and the energy route
// depends on a scheme membership you must confirm you actually hold.

import type { Metadata } from 'next'
import ComplaintsClient from './ComplaintsClient'
import { SITE } from './../lib/site'
import { breadcrumbSchema } from './../lib/schema'

export const metadata: Metadata = {
  title: 'Complaints Procedure',
  description:
    'How to make a complaint to mybusinessdeals, what happens next, our timescales, and how to escalate to an independent dispute resolution scheme.',
  alternates: { canonical: `${SITE.url}/complaints` },
  // Not indexed: it stays in the footer for customers (as Ofgem requires), but
  // in Google it was taking the brand search's only sitelink slot.
  robots: { index: false, follow: true },
}

export default function Page() {
  const schema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Complaints procedure', path: '/complaints' },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ComplaintsClient />
    </>
  )
}