// components/RelatedLinks.tsx
//
// Renders the computed link block from lib/internal-links.ts.
//
// Deliberately uses descriptive anchor text ("Compare commercial waste
// collection") rather than "Read more" or "Click here. Anchor text is a
// ranking signal and generic anchors throw it away.

import Link from 'next/link'
import { ArrowRight, Zap, Recycle, Shield, Wifi, Store, MapPin, Trash2, BookOpen, Calculator, Quote } from 'lucide-react'
import type { InternalLink, LinkKind } from '../app/lib/internal-links'

// Typed as Record<LinkKind, …> rather than inferred, so adding a new
// LinkKind without an icon fails the build instead of failing at runtime.
const ICONS: Record<LinkKind, typeof Zap> = {
  service: Zap,
  trade: Store,
  location: MapPin,
  supplier: Zap,
  bin: Trash2,
  guide: BookOpen,
  cover: Shield,
  tool: Calculator,
  story: Quote,
}

const SERVICE_ICONS: Record<string, typeof Zap> = {
  '/energy': Zap,
  '/waste': Recycle,
  '/insurance': Shield,
  '/broadband': Wifi,
}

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
    <section className="border-t border-[#E8E8E5] bg-white px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E]">{heading}</h2>
        {intro && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A4A5E]">{intro}</p>}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => {
            const Icon = SERVICE_ICONS[l.href] ?? ICONS[l.kind]
            return (
              <Link
                key={l.href}
                href={l.href}
                className="group flex flex-col rounded-2xl border border-[#E8E8E5] bg-[#F5F5F2] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0057C2] hover:shadow-md"
              >
                <Icon size={18} className="mb-3 text-[#0057C2]" aria-hidden="true" />
                <span className="text-sm font-black leading-snug text-[#1A1A2E] group-hover:text-[#0057C2]">
                  {l.label}
                </span>
                {l.context && (
                  <span className="mt-2 text-xs leading-relaxed text-[#4A4A5E]">{l.context}</span>
                )}
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-[#0057C2]">
                  View
                  <ArrowRight
                    size={11}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}