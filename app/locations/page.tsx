// app/locations/page.tsx  (server component)
//
// Location hub. Lists every town we cover and pushes crawl equity into each
// location page below it.
//
// REDESIGN (6 Nov 2026): plain brand hero with breadcrumbs (same trail as the
// JSON-LD), then towns grouped by county: county heading left, town links
// right.

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../components/ui/Breadcrumbs'
import Reveal from '../../components/ui/Reveal'
import { getAllLocations } from '../lib/locations'
import { SITE } from '../lib/site'
import { breadcrumbSchema, serviceSchema } from '../lib/schema'

const PATH = '/locations'

// One trail drives both the visible breadcrumb and the JSON-LD.
const TRAIL: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Locations', path: PATH },
]

export const metadata: Metadata = {
  title: 'Where We Work',
  description:
    'Local business energy, waste, insurance and broadband comparison across Greater Manchester and Lancashire. Independent broker based in Bolton.',
  alternates: { canonical: `${SITE.url}${PATH}/` },
}

export default function LocationsHub() {
  const locations = getAllLocations()
  // Group by county, keeping the data file's order.
  const counties = Array.from(new Set(locations.map((l) => l.county))).map((county) => ({
    county,
    towns: locations.filter((l) => l.county === county),
  }))
  const schema = [
    serviceSchema({
      name: 'Local business utility comparison',
      description:
        'Business energy, waste, insurance and broadband comparison for businesses across Greater Manchester and Lancashire.',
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
          <h1 className="max-w-4xl text-display-xl font-black">Where we work</h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">
            We are based at {SITE.address.street}, {SITE.address.locality}, and we work with
            businesses across Greater Manchester and Lancashire. We broker nationally. These are
            the areas where we also turn up in person.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#towns" className="btn-primary">
              Find your town <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="btn-ghost-light">
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </header>

      <div id="towns" className="scroll-mt-24">
        {counties.map((c, idx) => (
          <section
            key={c.county}
            className={`${idx % 2 ? 'bg-white' : 'bg-paper'} px-5 sm:px-8 py-12 sm:py-16 lg:py-24`}
            aria-labelledby={`county-${idx}`}
          >
            <div className="mx-auto grid max-w-site gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
              <div>
                <h2 id={`county-${idx}`} className="text-display-md font-black text-ink">{c.county}</h2>
                <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-ink">
                  {c.towns.length} {c.towns.length === 1 ? 'town' : 'towns'}. Each town page covers the local
                  electricity and gas networks, the council&apos;s trade waste rules and the trades that cluster there.
                </p>
              </div>
              <Reveal stagger step={40} as="ul" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {c.towns.map((l) => (
                  <li key={l.slug}>
                    <Link
                      href={`/locations/${l.slug}/`}
                      className={`group flex min-h-[72px] items-center justify-between gap-4 rounded-3xl px-6 py-5 transition-colors hover:bg-brand-soft ${
                        idx % 2 ? 'bg-paper' : 'bg-white'
                      }`}
                    >
                      <span>
                        <span className="block text-xl font-black text-ink">{l.name}</span>
                        <span className="mt-0.5 block text-ink-muted">{l.postcodeAreas.join(', ')}</span>
                      </span>
                      <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
