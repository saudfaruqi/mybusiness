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
//
// REDESIGN (6 Nov 2026): plain house style. Brand-blue header (clears the
// fixed nav), destinations as a plain list of large links, pill buttons.

import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from './lib/site'
import Reveal from '../components/ui/Reveal'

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
    <main className="bg-white">
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="nf-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-20 lg:py-24">
          <h1 id="nf-heading" className="max-w-3xl text-display-xl font-black">
            Page not found
          </h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">
            Error 404. The link may be old or the address mistyped.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${SITE.phoneE164}`} className="btn-primary text-base px-7 py-[18px]">
              Call {SITE.phone}
            </a>
            <Link href="/" className="btn-ghost-light text-base px-7 py-[18px]">
              Go to the homepage
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 sm:px-8 py-12 sm:py-16 lg:py-24" aria-labelledby="nf-popular-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-16">
        <Reveal>
          <h2 id="nf-popular-heading" className="text-display-md font-black text-ink">Where most people are heading</h2>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink">
            If a link on another site or in an email brought you here, tell us where you found it at{' '}
            <a href={`mailto:${SITE.email}`} className="font-semibold text-brand underline underline-offset-4">{SITE.email}</a>{' '}
            so we can put it right.
          </p>
        </Reveal>
        <Reveal stagger step={60} as="ul" className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {DESTINATIONS.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="group block">
                <span className="block text-2xl font-black text-brand group-hover:text-brand-dark">
                  {d.label} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                </span>
                <span className="mt-1 block text-lg leading-relaxed text-ink">{d.text}</span>
              </Link>
            </li>
          ))}
        </Reveal>
        </div>
      </section>
    </main>
  )
}
