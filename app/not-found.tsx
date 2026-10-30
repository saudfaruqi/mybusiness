// app/not-found.tsx
//
// Branded "page not found" screen. Added 22 Oct 2026.
//
// The site was showing Next.js's default 404 ("404: This page could not be
// found.") — a bare line of text inside the layout. With `output: 'export'`
// this file is compiled to out/404.html, which LiteSpeed/Hostinger serves for
// any URL that does not exist.
//
// Purpose: turn a dead end into a route back into the site. Every link below
// is to a real, indexable page, and the phone number is the main CTA because
// someone who lands here was looking for something specific.
//
// SEO: noindex (a 404 must never be indexed) and no canonical — the root
// layout's canonical points at the homepage, which on an error page tells
// Google the wrong thing, so it is explicitly removed here.

import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from './lib/site'

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for has moved or no longer exists.',
  robots: { index: false, follow: true },
  alternates: { canonical: null },
}

const DESTINATIONS = [
  { href: '/energy/', label: 'Business energy', text: 'Compare gas and electricity contracts' },
  { href: '/insurance/', label: 'Business insurance', text: 'Public liability, contents and more' },
  { href: '/waste/', label: 'Waste collection', text: 'Commercial bins and collections' },
  { href: '/broadband/', label: 'Broadband & leased lines', text: 'Connectivity for your premises' },
  { href: '/blog/', label: 'Guides', text: 'Prices, contracts and how switching works' },
  { href: '/contact/', label: 'Contact us', text: 'Talk to a named advisor' },
]

export default function NotFound() {
  return (
    <section className="bg-[#F6F8FC]">
      <div className="mx-auto max-w-5xl px-5 pb-16 pt-32 sm:pb-24 sm:pt-40">
        <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0057C2]">
          Error 404
        </p>
        <h1 className="mt-3 text-3xl font-black leading-tight text-[#1A1A2E] sm:text-5xl">
          This page has moved or doesn&rsquo;t exist.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A4A5E] sm:text-lg">
          The link may be out of date, or the address may have a typo. Here&rsquo;s where most
          people are heading — or call us and we&rsquo;ll point you straight to it.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`tel:${SITE.phoneE164}`}
            className="inline-flex items-center justify-center rounded-xl bg-[#0057C2] px-6 py-3.5 text-base font-bold text-white transition hover:bg-[#003E8A]"
          >
            Call {SITE.phone}
          </a>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl border border-[#B9CFEE] bg-white px-6 py-3.5 text-base font-bold text-[#0057C2] transition hover:border-[#0057C2]"
          >
            Go to the homepage
          </Link>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((d) => (
            <li key={d.href}>
              <Link
                href={d.href}
                className="group block h-full rounded-2xl border border-[#E4E8EF] bg-white p-5 transition hover:border-[#0057C2] hover:shadow-sm"
              >
                <span className="block text-base font-extrabold text-[#1A1A2E] group-hover:text-[#0057C2]">
                  {d.label} <span aria-hidden="true">&rarr;</span>
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-[#4A4A5E]">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
