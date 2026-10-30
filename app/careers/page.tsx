// app/careers/page.tsx
//
// SERVER COMPONENT — no 'use client'. Same pattern as partner and about:
// this file owns metadata and schema, CareersClient.tsx owns the form.
//
// JobPosting schema is the point of this page beyond the form. Google surfaces
// JobPosting in a dedicated jobs experience, which is free distribution for a
// role that currently only exists on Indeed and DWP Find a Job. Two of the
// three UK job-search surfaces read this markup.
//
// employmentType SELF_EMPLOYED and the explicit commission-only wording are
// deliberate: the schema has to match the page, and the page has to match the
// actual deal. Do not add baseSalary — there isn't one, and inventing one to
// win a rich result is a misrepresentation.

import type { Metadata } from 'next'
import CareersClient from './CareersClient'
import { SITE, OG_IMAGE } from './../lib/site'
import { breadcrumbSchema, faqSchema, absUrl } from './../lib/schema'

const PATH = '/careers'

// Refresh datePosted when the roles are re-advertised. Google drops a
// JobPosting from the jobs experience once it looks stale, and a posting
// dated months back reads as a role nobody is really hiring for.
const DATE_POSTED = '2026-09-22'
const VALID_THROUGH = '2027-03-31'

export const metadata: Metadata = {
  title: 'Sales Jobs UK: Field Sales & Telesales',
  // The snippet is the first promise an applicant sees in search results, so
  // it has to match the form exactly. As of 12 Oct 2026: name, phone and
  // email required, CV optional. If the form changes, change this line too.
  description:
    'Self-employed field sales and telesales roles across the UK. 50% of net commission, around £500 a deal. Apply in a minute — CV optional.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Field Sales & Telesales Roles | mybusinessdeals',
    description:
      'Self-employed, commission only, UK-wide. 50% of net commission with full rate visibility in the CRM. Apply in a minute, CV optional.',
    url: `${SITE.url}${PATH}/`,
    type: 'website',
  },
}

const CAREERS_FAQS = [
  {
    q: 'What do I need to apply?',
    a: 'Your name, phone number and email address. A CV helps if you have one, but it is optional and there is no cover letter — we call you back and the conversation does the rest.',
  },
  {
    q: 'Is there a basic salary?',
    a: 'No. Both roles are self-employed and commission only. You take 50% of the net commission on every deal you generate, which averages around £500 on a typical £1,000 commission to the business.',
  },
  {
    q: 'When do I get paid?',
    a: 'Commission is paid after the deal completes and the commission clears, which is weeks rather than days. If you need money this month, this is not the right role to take.',
  },
  {
    q: 'Do I need my own leads?',
    a: 'No. You get access to the CRM and the renewal data, including contract end dates, so you are working a real list rather than guessing. What you do with it is up to you.',
  },
  {
    q: 'Can I see what the business earns on a deal?',
    a: 'Yes. Every rate and every commission figure is visible to you in the CRM. Nothing sits behind a manager.',
  },
  {
    q: 'Do I need sales experience?',
    a: 'It helps, but it is not essential. We have people who came from trades and from customer service. What matters more is whether you can keep going when nine out of ten say no.',
  },
  {
    q: 'Is this employment?',
    a: 'No. You would be self-employed and responsible for your own tax and National Insurance. You set your own hours.',
  },
]

export default function Page() {
  const jobPosting = (title: string, description: string, id: string) => ({
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    '@id': absUrl(`${PATH}#${id}`),
    title,
    description,
    datePosted: DATE_POSTED,
    validThrough: VALID_THROUGH,
    employmentType: ['CONTRACTOR', 'PART_TIME', 'FULL_TIME'],
    hiringOrganization: {
      '@type': 'Organization',
      name: SITE.name,
      sameAs: SITE.url,
      logo: `${SITE.url}/logo.png`,
    },
    jobLocationType: 'TELECOMMUTE',
    applicantLocationRequirements: {
      '@type': 'Country',
      name: 'United Kingdom',
    },
    // directApply means the whole application completes on this page without
    // being bounced to a third-party portal. That was already true and is now
    // true in the way Google intends it — three fields, one button.
    directApply: true,
    url: absUrl(PATH),
    // No baseSalary — there isn't one. estimatedSalary describes the
    // commission opportunity honestly without implying a guaranteed floor.
    estimatedSalary: {
      '@type': 'MonetaryAmountDistribution',
      name: 'Commission only',
      currency: 'GBP',
      duration: 'P1D',
      unitText: 'COMMISSION',
    },
  })

  const schema = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Careers', path: PATH },
    ]),
    jobPosting(
      'Self-Employed Field Sales Representative (Commission Only)',
      'Field sales role for a UK business utilities broker. Visit small and medium businesses, review their energy, insurance, waste and broadband costs, and place them on better contracts. Self-employed and commission only: you take 50% of the net commission received, which averages around £500 per deal. CRM access and renewal data with contract end dates are provided, and every rate and commission figure is visible to you. UK based with the right to work in the UK.',
      'field-sales'
    ),
    jobPosting(
      'Self-Employed Telesales / Lead Generator (Commission Only, Remote)',
      'Remote telesales and lead generation for a UK business utilities broker. Work the dialler against a renewal list of UK businesses, qualify contract end dates and book or close comparisons on energy, insurance, waste and broadband. Self-employed and commission only: 50% of the net commission received, roughly £500 on an average deal. CRM and renewal data provided, full visibility of every rate and commission. UK based with the right to work in the UK.',
      'telesales'
    ),
    faqSchema(CAREERS_FAQS),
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
      <CareersClient />
    </>
  )
}