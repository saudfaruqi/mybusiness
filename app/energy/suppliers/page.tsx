// app/energy/suppliers/page.tsx  (server component)
//
// Supplier hub, nested UNDER /energy rather than at the site root.
//
// That nesting is deliberate. Bionic runs guides at /business-energy/guides/…
// so every child page reinforces the money page above it. The existing blog
// sits at /blog/… detached from /energy — we are not migrating those (the
// leased-line post ranks at 14 and a URL change would risk it), but every new
// cluster is nested from the start.
//
// REDESIGN (6 Nov 2026): plain brand hero with breadcrumbs (same trail as the
// JSON-LD), a split "why no prices" section, then supplier tiles on paper.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../../components/ui/Breadcrumbs'
import Reveal from '../../../components/ui/Reveal'
import { getAllSuppliers } from '../../lib/suppliers'
import { SITE } from '../../lib/site'
import { breadcrumbSchema, serviceSchema } from '../../lib/schema'

const PATH = '/energy/suppliers'

// One trail drives both the visible breadcrumb and the JSON-LD.
const TRAIL: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Business energy', path: '/energy' },
  { name: 'Suppliers', path: PATH },
]

export const metadata: Metadata = {
  title: 'UK Business Energy Suppliers Compared',
  description:
    'How the main UK business energy suppliers handle contracts, renewals and deemed rates — and which type of business each one actually suits.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
}

export default function SuppliersHub() {
  const suppliers = getAllSuppliers()
  const schema = [
    serviceSchema({
      name: 'Business energy supplier comparison',
      description:
        'Independent comparison of UK business energy suppliers, their contract mechanics and which businesses they suit.',
      path: PATH,
    }),
    breadcrumbSchema(TRAIL),
  ]

  return (
    <main className="min-h-svh bg-paper">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={TRAIL} className="mb-8" />
          <h1 className="max-w-4xl text-display-xl font-black">UK business energy suppliers</h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">
            We place contracts with these suppliers, so what follows is how they behave in practice
            (contract mechanics, renewal handling and who they suit) rather than a summary of
            their marketing.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/energy/instant-quote/" className="btn-primary">
              See live business energy prices <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href="#supplier-list" className="btn-ghost-light">
              Browse suppliers
            </a>
          </div>
        </div>
      </header>

      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-24" aria-labelledby="no-prices-heading">
        <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <h2 id="no-prices-heading" className="text-display-md font-black text-ink">
            Why there are no prices on these pages
          </h2>
          <Reveal as="div" className="max-w-[65ch]">
          <p className="text-lg leading-relaxed text-ink">
            Business energy is quoted per site, on your consumption, postcode, meter type and
            credit position. There is no public price list to publish, and anyone showing you one
            is showing you a number that will not be your number. What we can tell you is the
            market range, in{' '}
            <Link href="/blog/business-energy-rates/" className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
              current business energy rates
            </Link>
            , and how each supplier&apos;s contracts work.
          </p>
          </Reveal>
        </div>
      </section>

      <section id="supplier-list" className="scroll-mt-24 px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="supplier-list-heading">
        <div className="mx-auto max-w-site">
          <h2 id="supplier-list-heading" className="text-display-lg font-black text-ink">The suppliers</h2>
          <Reveal stagger step={60} as="ul" className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2">
            {suppliers.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/energy/suppliers/${s.slug}/`}
                  className="group flex h-full flex-col rounded-3xl bg-white p-7 sm:p-8 transition-colors hover:bg-brand-soft"
                >
                  <span className="flex items-start justify-between gap-4">
                    <span className="text-2xl font-black leading-tight text-ink">{s.name}</span>
                    <ArrowRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <span className="mt-1 text-ink-muted">{s.relationship}</span>
                  <span className="mt-4 text-lg leading-relaxed text-ink">{s.cardBlurb}</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </main>
  )
}
