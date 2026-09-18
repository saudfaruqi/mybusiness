// app/energy/suppliers/page.tsx  (server component)
//
// Supplier hub, nested UNDER /energy rather than at the site root.
//
// That nesting is deliberate. Bionic runs guides at /business-energy/guides/…
// so every child page reinforces the money page above it. The existing blog
// sits at /blog/… detached from /energy — we are not migrating those (the
// leased-line post ranks at 14 and a URL change would risk it), but every new
// cluster is nested from the start.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { getAllSuppliers } from '../../lib/suppliers'
import { SITE } from '../../lib/site'
import { breadcrumbSchema, serviceSchema } from '../../lib/schema'

const PATH = '/energy/suppliers'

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
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Business energy', path: '/energy' },
      { name: 'Suppliers', path: PATH },
    ]),
  ]

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/energy" className="hover:text-white">Business energy</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">Suppliers</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Every Bill. Beaten.</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            UK business energy suppliers
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            We place contracts with these suppliers, so what follows is how they behave in practice
            — contract mechanics, renewal handling and who they suit — rather than a summary of
            their marketing.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 rounded-2xl border-l-4 border-[#FFB547] bg-white p-6">
            <h2 className="text-base font-black text-[#1A1A2E]">Why there are no prices on these pages</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4A5E]">
              Business energy is quoted per site, on your consumption, postcode, meter type and
              credit position. There is no public price list to publish, and anyone showing you one
              is showing you a number that will not be your number. What we can tell you is the
              market range —{' '}
              <Link href="/blog/business-energy-rates" className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2">
                current business energy rates
              </Link>{' '}
              — and how each supplier&apos;s contracts work.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suppliers.map((s) => (
              <Link
                key={s.slug}
                href={`/energy/suppliers/${s.slug}`}
                className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="mb-3 inline-block w-fit rounded-full bg-[#E0ECFB] px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-[#003E8A]">
                  {s.relationship}
                </span>
                <h2 className="text-lg font-black leading-tight tracking-tight text-[#1A1A2E]">{s.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A4A5E]">{s.cardBlurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0057C2]">
                  Read more <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}