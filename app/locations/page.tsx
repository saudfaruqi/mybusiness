// app/locations/page.tsx  (server component)
//
// Location hub. Lists every town we cover and pushes crawl equity into each
// location page below it.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight, MapPin } from 'lucide-react'
import { getAllLocations } from '../lib/locations'
import { SITE } from '../lib/site'
import { breadcrumbSchema, serviceSchema } from '../lib/schema'

const PATH = '/locations'

export const metadata: Metadata = {
  title: 'Where We Work',
  description:
    'Local business energy, waste, insurance and broadband comparison across Greater Manchester and Lancashire. Independent broker based in Bolton.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
}

export default function LocationsHub() {
  const locations = getAllLocations()
  const schema = [
    serviceSchema({
      name: 'Local business utility comparison',
      description:
        'Business energy, waste, insurance and broadband comparison for businesses across Greater Manchester and Lancashire.',
      path: PATH,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Locations', path: PATH },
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
            <span className="text-white/80">Locations</span>
          </nav>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">Every Bill. Beaten.</p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Where we work
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">
            We are based at {SITE.address.street}, {SITE.address.locality}, and we work with
            businesses across Greater Manchester and Lancashire. We broker nationally — these are
            the areas where we also turn up in person.
          </p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {locations.map((l) => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <MapPin size={18} className="mb-3 text-[#0057C2]" aria-hidden="true" />
                  <h2 className="text-lg font-black leading-tight tracking-tight text-[#1A1A2E]">{l.name}</h2>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[#4A4A5E]">{l.county}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0057C2]">
                    Local costs <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
        </div>
      </section>
    </main>
  )
}