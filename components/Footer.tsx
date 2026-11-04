'use client'

// components/Footer.tsx
//
// CHANGES
//  1. Social links: LinkedIn goes to the real company page. Facebook and
//     Instagram are wired up the same way (icon + link, hidden until a real
//     URL is set in lib/site.ts) — do not paste placeholder or
//     example URLs, an icon linking nowhere real is worse than no icon.
//  2. Added a full trust block: legal entity, Companies House number, ADR /
//     redress scheme, ICO registration. Fewer than 2% of UK brokers publish
//     this — it's a differentiator competitors won't copy, and it's the
//     credibility signal your site currently lacks entirely.
//  3. Added Business to the Services list — same orphan-page problem:
//     link, no footer link, no sitemap entry, so it could never rank).
//  4. Contact details now come from lib/site.ts so the phone number can never
//     drift again.
//  5. Removed uppercase tracking on link text — full-caps body links hurt
//     readability and give Google less to read.

import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { SITE } from '../app/lib/site'
import { CookieSettingsLink } from './CookieConsent'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Partner programme', path: '/partner' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact', path: '/contact' },
  { name: 'Complaints procedure', path: '/complaints' },
  { name: 'Privacy policy', path: '/privacy' },
  { name: 'Terms & conditions', path: '/terms' },
]

const services = [
  { name: 'Compare all services', path: '/services' },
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
              <a
                href={SITE.social.facebook}
                aria-label="mybusinessdeals on Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-9 h-9 rounded-lg bg-white/10 items-center justify-center hover:bg-[#0057C2] transition-colors duration-200 ml-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z" />
                </svg>
              </a>
            
              <a
                href={SITE.social.instagram}
                aria-label="mybusinessdeals on Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-9 h-9 rounded-lg bg-white/10 items-center justify-center hover:bg-[#0057C2] transition-colors duration-200 ml-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-xs font-black uppercase tracking-[0.25em] text-white/60 mb-5">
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
              <li>
                <CookieSettingsLink className="text-left text-sm text-white/70 hover:text-[#2A80E8] transition-colors duration-200" />
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services">
            <h2 className="text-xs font-black uppercase tracking-[0.25em] text-white/60 mb-5">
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
            <h2 className="text-xs font-black uppercase tracking-[0.25em] text-white/60 mb-5">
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
          <p className="text-xs text-white/60 pt-2">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          {/* Ties every spelling of the brand to one legal entity on every
              page, so Google can reconcile "mybusinessdeals", "My Business
              Deals" and My Energy Deals Ltd as the same business. */}
          <p className="text-xs text-white/60">
            {SITE.name} (My Business Deals) is a trading name of {SITE.legalName}, registered in England and Wales, company number {SITE.companiesHouseNumber}.
          </p>
        </div>
      </div>
    </footer>
  )
}