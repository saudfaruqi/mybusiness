// app/locations/[slug]/page.tsx  (server component)
//
// Location page template.
//
// The regional network content (DNO, gas network, local authority, postcode
// districts) is real and verified, and each page's localColour names actual
// estates, parades and occupiers and ties them to a utility cost consequence.
// That combination is what makes these local pages rather than doorway pages.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, MapPin, Phone } from 'lucide-react'
import RelatedLinks from '../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../components/LeadCaptureBanner'
import { getAllLocations, getLocationBySlug } from '../../lib/locations'
import { relatedFor } from '../../lib/internal-links'
import { SITE, OG_IMAGE } from '../../lib/site'
import { breadcrumbSchema, faqSchema, serviceSchema } from '../../lib/schema'

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return getAllLocations().map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const loc = getLocationBySlug(slug)
  if (!loc) return {}
  return {
    title: loc.title,
    description: loc.description,
    alternates: { canonical: `${SITE.url}/locations/${loc.slug}/` },
    openGraph: {
    images: [OG_IMAGE], title: loc.title, description: loc.description, url: `${SITE.url}/locations/${loc.slug}/`, type: 'website' },
  }
}

export default async function LocationPage({ params }: { params: Params }) {
  const { slug } = await params
  const loc = getLocationBySlug(slug)
  if (!loc) notFound()

  const related = relatedFor('location', loc.slug)

  const faqs = [
    {
      q: `Who is the electricity distribution network operator for ${loc.name}?`,
      a: `${loc.dno}. The DNO owns and maintains the local network and sets part of your standing charge and distribution costs. It is the same whichever supplier you buy from — so if a quote looks unusually cheap on the standing charge, check what has been left out rather than assuming a better network deal.`,
    },
    {
      q: `Does a broker in ${loc.name} get better rates than going direct?`,
      a: `Not automatically, but usually yes in practice. Suppliers offer brokers rates not published to the public because brokers bring them volume, and comparing a wide panel rather than one or two suppliers is how most businesses find a better deal. We are paid by the supplier, never by you.`,
    },
    {
      q: `Do you have to visit our premises in ${loc.name}?`,
      a: `No. Almost everything can be handled on your bill and meter numbers. But we are based in ${SITE.address.locality} and we do visit businesses across ${loc.county}, which is worth having if you would rather talk it through in person than over email.`,
    },
  ]

  const schema = [
    serviceSchema({
      name: `Business energy and utility comparison in ${loc.name}`,
      description: loc.description,
      path: `/locations/${loc.slug}`,
      areaServed: loc.name,
      serviceType: 'Business utility brokerage',
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Locations', path: '/locations' },
      { name: loc.name, path: `/locations/${loc.slug}` },
    ]),
    faqSchema(faqs),
  ]

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/locations" className="hover:text-white">Locations</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{loc.name}</span>
          </nav>
          <p className="mb-3 flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547]">
            <MapPin size={13} /> {loc.county}
          </p>
          <h1 className="text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Business energy, waste and insurance in {loc.name}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">{loc.description}</p>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-8">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">
              Working with {loc.name} businesses
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-[#4A4A5E]">{loc.localColour}</p>
            <p className="mt-4 text-sm leading-[1.7] text-[#4A4A5E]">
              We are an independent broker, not a supplier. We compare {30}+ suppliers across energy,
              waste collection, insurance and connectivity, and we are paid commission by the
              supplier — never a fee by you. Our office is at {SITE.address.street},{' '}
              {SITE.address.locality}, {SITE.address.postcode}.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E8E8E5] bg-white p-6">
            <h2 className="text-base font-black text-[#1A1A2E]">
              The local networks behind your bill
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4A5E]">
              Part of what you pay is set by the regional networks rather than by your supplier.
              These are the same for every business in {loc.name}, whoever you buy from.
            </p>
            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]">Electricity network</dt>
                <dd className="mt-1 text-sm font-bold text-[#1A1A2E]">{loc.dno}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]">Gas network</dt>
                <dd className="mt-1 text-sm font-bold text-[#1A1A2E]">{loc.gasNetwork}</dd>
              </div>
              <div>
                <dt className="text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]">Local authority</dt>
                <dd className="mt-1 text-sm font-bold text-[#1A1A2E]">{loc.council}</dd>
              </div>
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-[#4A4A5E]">
              Covering {loc.postcodeAreas.join(', ')} and surrounding areas. Commercial waste is a
              Duty of Care obligation on you as the producer regardless of who collects it — you
              must be able to produce waste transfer notes on request.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">
              Common trades in {loc.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A4A5E]">
              Each of these has a cost profile of its own. If yours is here, start with the trade
              page — it will be more useful than a general comparison.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {loc.keyTrades.map((t) => (
                <Link
                  key={t}
                  href={`/trades/${t}`}
                  className="rounded-full border border-[#0057C2] px-4 py-2 text-xs font-bold text-[#0057C2] transition-colors hover:bg-[#0057C2] hover:text-white"
                >
                  {t.replace(/-and-/g, ' & ').replace(/-/g, ' ')}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-2xl font-black tracking-tight text-[#1A1A2E]">
              {loc.name}: frequently asked questions
            </h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <details key={i} className="group rounded-2xl border border-[#E8E8E5] bg-white p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#1A1A2E]">
                    {f.q}
                    <span className="text-[#0057C2] transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-[1.7] text-[#4A4A5E]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <p className="flex items-center gap-2 text-sm font-bold text-[#0057C2]">
            <Phone size={15} /> {SITE.phone}
          </p>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Compare your costs" />
    </main>
  )
}