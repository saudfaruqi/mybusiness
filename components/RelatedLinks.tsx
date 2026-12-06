// components/RelatedLinks.tsx
//
// Renders the computed link block from lib/internal-links.ts.
//
// Deliberately uses descriptive anchor text ("Compare commercial waste
// collection") rather than "Read more" or "Click here. Anchor text is a
// ranking signal and generic anchors throw it away.
//
// REDESIGN (6 Nov 2026): split layout, heading left and a list of link rows
// right (tone-separated, no outlines or shadows). hrefs are normalised to
// the canonical trailing-slash form (lib/internal-links.ts stores them
// without).

import Link from 'next/link'
import Reveal from './ui/Reveal'
import { crumbHref } from './ui/Breadcrumbs'
import type { InternalLink } from '../app/lib/internal-links'

export default function RelatedLinks({
  links,
  heading = 'Related',
  intro,
}: {
  links: InternalLink[]
  heading?: string
  intro?: string
}) {
  if (!links.length) return null

  return (
    <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="related-links-heading">
      <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="related-links-heading" className="text-display-lg font-black text-ink">{heading}</h2>
          {intro && <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink">{intro}</p>}
        </div>

        <Reveal stagger step={60} as="ul" className="space-y-3">
          {links.map((l) => {
            return (
              <li key={l.href}>
                <Link
                  href={crumbHref(l.href)}
                  className="group flex items-center gap-5 rounded-3xl bg-paper p-5 sm:p-6 transition-colors hover:bg-brand-soft"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-black leading-snug text-ink">{l.label}</span>
                    {l.context && <span className="mt-1 block text-ink">{l.context}</span>}
                  </span>
                  {/* Arrow set in type: rows of identical icon tiles read as template cards */}
                  <span aria-hidden="true" className="shrink-0 text-2xl font-black text-brand transition-transform duration-300 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </li>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}
