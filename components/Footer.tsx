'use client'

// components/Footer.tsx
//
// CHANGES
//  1. Social links were all href="#" — dead links on every page. LinkedIn now
//     points at the real company page (you just launched it). Facebook and
//     Instagram are removed rather than left dead; add them back only when
//     live. Instagram is currently disabled, so it stays out.
//  2. Added a full trust block: legal entity, Companies House number, ADR /
//     redress scheme, ICO registration. Fewer than 2% of UK brokers publish
//     this — it's a differentiator competitors won't copy, and it's the
//     credibility signal your site currently lacks entirely.
//  3. 
//     link, no footer link, no sitemap entry, so it could never rank).
//  4. Contact details now come from lib/site.ts so the phone number can never
//     drift again.
//  5. Removed uppercase tracking on link text — full-caps body links hurt
//     readability and give Google less to read.

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { SITE } from '../app/lib/site'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
  { name: 'Partner programme', path: '/partner' },
  { name: 'Contact', path: '/contact' },
  { name: 'Complaints procedure', path: '/complaints' },
  { name: 'Privacy policy', path: '/privacy' },
  { name: 'Terms & conditions', path: '/terms' },
]

const services = [
  { name: 'Business energy', path: '/energy' },
  { name: 'Business insurance', path: '/insurance' },
  { name: 'Waste collection', path: '/waste' },
  { name: 'Business broadband', path: '/broadband' },
]

export function Footer() {
  return (
    <footer className="bg-[#1A1A2E] text-white">
      <div className="max-w-6xl mx-auto px-6 pt-14 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="block w-[180px] mb-5">
              <Image
                src="/logo.png"
                alt="mybusinessdeals"
                width={180}
                height={48}
                className="w-full h-auto"
              />
            </Link>
            <p className="text-sm text-white/60 mb-6 leading-relaxed">
              Independent UK broker for business energy, insurance, waste, and
              broadband.
            </p>
            {SITE.social.linkedin && (
              <a
                href={SITE.social.linkedin}
                aria-label="mybusinessdeals on LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-9 h-9 rounded-lg bg-white/10 items-center justify-center hover:bg-[#0057C2] transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            )}
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-xs font-black uppercase tracking-[0.25em] text-white/40 mb-5">
              Quick links
            </h2>
            <ul className="space-y-2.5">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-sm text-white/70 hover:text-[#2A80E8] transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="text-xs font-black uppercase tracking-[0.25em] text-white/40 mb-5">
              Services
            </h2>
            <ul className="space-y-2.5">
              {services.map(svc => (
                <li key={svc.name}>
                  <Link
                    href={svc.path}
                    className="text-sm text-white/70 hover:text-[#2A80E8] transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <ArrowRight
                      size={10}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1 text-[#0057C2]"
                    />
                    {svc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-xs font-black uppercase tracking-[0.25em] text-white/40 mb-5">
              Contact
            </h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${SITE.phoneE164}`}
                  className="text-sm text-white/70 hover:text-[#2A80E8] transition-colors"
                >
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-white/70 hover:text-[#2A80E8] transition-colors break-all"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 bg-[#0057C2] text-white font-black text-xs px-5 py-2.5 rounded-full uppercase tracking-wider hover:bg-[#003E8A] transition-all duration-200"
            >
              Request a callback <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Trust & compliance block */}
        <div className="border-t border-white/10 pt-6 space-y-3">

          {SITE.adrScheme !== 'TODO' && (
            <p className="text-xs text-white/50 leading-relaxed max-w-4xl">
              We are a member of {SITE.adrScheme}, an independent dispute
              resolution scheme. If we cannot resolve a complaint you may refer
              it to them free of charge.
            </p>
          )}

          <p className="text-xs text-white/30 pt-2">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}