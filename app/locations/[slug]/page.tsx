// app/locations/[slug]/page.tsx  (server component)
//
// Location page template.
//
// The regional network content (DNO, gas network, local authority, postcode
// districts) is real and verified, and each page's localColour names actual
// estates, parades and occupiers and ties them to a utility cost consequence.
// That combination is what makes these local pages rather than doorway pages.
//
// REDESIGN (6 Nov 2026): the local detail (localColour) is the lead section
// at large reading size, the regional networks get a full-width brand field,
// and key trades are linked tiles using each trade's own name and blurb.
// Visible breadcrumbs render the same trail as the JSON-LD.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Phone } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../../components/ui/Breadcrumbs'
import Reveal from '../../../components/ui/Reveal'
import PlaceBand from '../../../components/ui/PlaceBand'
import { getTradeBySlug } from '../../lib/trades'
import RelatedLinks from '../../../components/RelatedLinks'
import LeadCaptureBanner from '../../../components/LeadCaptureBanner'
import { getAllLocations, getLocationBySlug } from '../../lib/locations'
import { relatedFor } from '../../lib/internal-links'
import { SITE, OG_IMAGE, SUPPLIER_COUNT } from '../../lib/site'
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
  const trades = loc.keyTrades
    .map((t) => getTradeBySlug(t))
    .filter((t): t is NonNullable<ReturnType<typeof getTradeBySlug>> => Boolean(t))

  // One trail drives both the visible breadcrumb and the JSON-LD.
  const trail: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Locations', path: '/locations' },
    { name: loc.name, path: `/locations/${loc.slug}` },
  ]

  const faqs = [
    {
      q: `Who is the electricity distribution network operator for ${loc.name}?`,
      a: `${loc.dno}. The DNO owns and maintains the local network and sets part of your standing charge and distribution costs. It is the same whichever supplier you buy from, so if a quote looks unusually cheap on the standing charge, check what has been left out rather than assuming a better network deal.`,
    },
    {
      q: `Does a broker in ${loc.name} get better rates than going direct?`,
      a: `Not automatically, but usually yes in practice. Suppliers offer brokers rates not published to the public because brokers bring them volume, and comparing a wide panel rather than one or two suppliers is how most businesses find a better deal.`,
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
    breadcrumbSchema(trail),
    faqSchema(faqs),
  ]

  return (
    <main className="min-h-svh bg-white">
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={trail} className="mb-8" />
          <h1 className="max-w-5xl text-[2rem] font-black leading-[1.05] tracking-[-0.03em] sm:text-display-xl">
            Business energy, waste and insurance in {loc.name}
          </h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">{loc.description}</p>
          <p className="mt-4 text-white">
            {loc.county} · {loc.postcodeAreas.join(', ')}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#quote-form" className="btn-primary">
              Get my free benchmark <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="btn-ghost-light">
              <Phone size={16} aria-hidden="true" /> {SITE.phone}
            </a>
          </div>
        </div>
      </header>

      {/* A real photograph of Bolton, shown only on the Bolton page: other
          towns must never show a Bolton photo as if it were their own. */}
      {loc.slug === 'bolton' && <PlaceBand photo="bolton-outdoor-market" />}

      {/* The local detail, given room */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="local-heading">
        <div className="mx-auto max-w-site">
          <h2 id="local-heading" className="max-w-4xl text-display-lg font-black text-ink">
            Working with {loc.name} businesses
          </h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-20">
            <p className="max-w-[65ch] text-xl leading-[1.75] text-ink sm:text-[1.375rem]">{loc.localColour}</p>
            <p className="text-lg leading-relaxed text-ink lg:pt-2">
              We are an independent broker, not a supplier. We compare {SUPPLIER_COUNT}+ suppliers across energy,
              waste collection, insurance and connectivity, for businesses all over the UK. Our office is at {SITE.address.street},{' '}
              {SITE.address.locality}, {SITE.address.postcode}.
            </p>
          </div>
        </div>
      </section>

      {/* Regional networks: full-width brand field */}
      <section className="photo-band photo-townhall px-5 sm:px-8 py-14 sm:py-20 lg:py-24 text-white" aria-labelledby="networks-heading">
        <div className="mx-auto max-w-site">
          <div className="max-w-2xl">
            <h2 id="networks-heading" className="text-display-md font-black">The local networks behind your bill</h2>
            <p className="mt-5 text-lg leading-relaxed text-white">
              Part of what you pay is set by the regional networks rather than by your supplier.
              These are the same for every business in {loc.name}, whoever you buy from.
            </p>
          </div>
          <dl className="mt-12 grid gap-3 sm:grid-cols-3">
            {([
              ['Electricity network', loc.dno],
              ['Gas network', loc.gasNetwork],
              ['Local authority', loc.council],
            ] as const).map(([k, v]) => (
              <div key={k} className="rounded-3xl bg-brand-dark p-6 sm:p-8">
                <dt className="text-white">{k}</dt>
                <dd className="mt-2 text-2xl font-black leading-tight sm:text-3xl">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-[65ch] text-lg leading-relaxed text-white">
            Covering {loc.postcodeAreas.join(', ')} and surrounding areas. Commercial waste is a
            Duty of Care obligation on you as the producer regardless of who collects it. You
            must be able to produce waste transfer notes on request.
          </p>
        </div>
      </section>

      {/* Key trades as linked tiles */}
      {trades.length > 0 && (
        <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="trades-heading">
          <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <h2 id="trades-heading" className="text-display-md font-black text-ink">Common trades in {loc.name}</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                Each of these has a cost profile of its own. If yours is here, start with the trade
                page. It will be more useful than a general comparison.
              </p>
              <Link href="/trades/" className="link-arrow mt-6 min-h-[44px]">
                All trades <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Reveal stagger as="ul" className="space-y-3">
              {trades.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={`/trades/${t.slug}/`}
                    className="group flex items-start justify-between gap-6 rounded-3xl bg-paper p-6 sm:p-7 transition-colors hover:bg-brand-soft"
                  >
                    <span>
                      <span className="block text-xl font-black text-ink">{t.name}</span>
                      <span className="mt-2 block text-lg leading-relaxed text-ink">{t.cardBlurb}</span>
                    </span>
                    <ArrowRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-brand transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* FAQ: matches the FAQPage schema above */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="loc-faq-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="loc-faq-heading" className="text-display-md font-black text-ink">
              {loc.name}: frequently asked questions
            </h2>
            <div className="mt-8 rounded-3xl bg-white p-6">
              <p className="font-bold text-ink">Rather talk it through?</p>
              <p className="mt-1 text-ink-muted">Monday to Friday, 9am to 5pm.</p>
              <a href={`tel:${SITE.phoneE164}`} className="btn-blue mt-5">
                <Phone size={16} aria-hidden="true" /> {SITE.phone}
              </a>
            </div>
          </div>
          <Reveal stagger step={60} className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group rounded-3xl bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  {/* Plus drawn in CSS, not an icon or a glyph, so the FAQ list does not read as icon cards */}
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-paper text-brand transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    <span className="relative block h-4 w-4 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-current before:content-[''] after:absolute after:left-1/2 after:top-0 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-current after:content-['']" />
                  </span>
                </summary>
                <p className="px-5 pb-6 sm:px-6 text-[17px] leading-relaxed text-ink">{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <LeadCaptureBanner />
      <RelatedLinks links={related} heading="Compare your costs" />
    </main>
  )
}
