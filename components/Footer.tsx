// components/Footer.tsx
//
// REDESIGN (6 Nov 2026)
//  • The phone number is the closing headline on a full-width brand field.
//  • One company line in the footer (owner's wording, 6 Nov 2026). No
//    commission wording anywhere, and no registration details on pages.
//  • Social icons render only when a real URL is set in lib/site.ts
//    (Facebook and Instagram previously rendered unconditionally).
//  • Server component: no client JS beyond the cookie-settings button.

import Link from 'next/link'
import { SITE } from '../app/lib/site'
import { hasCaseStudies } from '../app/lib/case-studies'
import { getAllLocations } from '../app/lib/locations'
import { getAllSuppliers } from '../app/lib/suppliers'
import { CookieSettingsLink } from './CookieConsent'

const columns = [
  {
    title: 'Services',
    links: [
      { name: 'Compare all services', path: '/services/' },
      { name: 'Business energy', path: '/energy/' },
      { name: 'Business insurance', path: '/insurance/' },
      { name: 'Waste collection', path: '/waste/' },
      { name: 'Business broadband', path: '/broadband/' },
      { name: 'By trade', path: '/trades/' },
      { name: 'Where we work', path: '/locations/' },
    ],
  },
  {
    title: 'Free tools',
    links: [
      { name: 'Live energy prices', path: '/energy/instant-quote/' },
      { name: 'Contract end date checker', path: '/energy/contract-end-date-checker/' },
      { name: 'Bin cost calculator', path: '/waste/bin-cost-calculator/' },
      { name: 'Leased line calculator', path: '/broadband/leased-line-cost-calculator/' },
      { name: 'Energy suppliers', path: '/energy/suppliers/' },
      { name: 'Guides', path: '/blog/' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About us', path: '/about/' },
      // Shown only once a consented story exists; until then /case-studies/ is a 404.
      ...(hasCaseStudies() ? [{ name: 'Case studies', path: '/case-studies/' }] : []),
      { name: 'Partner programme', path: '/partner/' },
      { name: 'Careers', path: '/careers/' },
      { name: 'Contact', path: '/contact/' },
      { name: 'Complaints procedure', path: '/complaints/' },
    ],
  },
]

const socials = [
  {
    name: 'LinkedIn',
    href: SITE.social.linkedin,
  },
  {
    name: 'Facebook',
    href: SITE.social.facebook,
  },
  {
    name: 'Instagram',
    href: SITE.social.instagram,
  },
].filter(s => Boolean(s.href))

const linkCls = 'inline-flex min-h-[36px] items-center text-[15px] text-white transition-colors hover:text-brass'

export function Footer() {
  const a = SITE.address
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-site px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:pt-16">
        {/* Top row: who, where, when */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="grid gap-x-12 gap-y-3 text-[15px] text-white sm:grid-cols-3">
            <Link href="/" aria-label="mybusinessdeals home" className="block w-[150px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo1-305.webp" srcSet="/logo1-305.webp 305w, /logo1-436.webp 436w" sizes="150px"
                alt="mybusinessdeals" width={436} height={80} loading="lazy" decoding="async" className="h-auto w-full" />
            </Link>
            <p>{a.street}<br />{a.locality} {a.postcode}</p>
            <p>Monday to Friday<br />9am to 5pm</p>
          </div>
          <a href="#main" className="text-[15px] underline underline-offset-4 hover:text-brass">Back to top</a>
        </div>

        {/* The way to get in touch is the headline. */}
        <div className="mt-12 sm:mt-20 lg:mt-28">
          <p className="text-lg text-white">Paying too much? Find out in one call.</p>
          <a
            href={`tel:${SITE.phoneE164}`}
            className="mt-2 block whitespace-nowrap text-[clamp(2.6rem,10.5vw,9.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-white transition-colors hover:text-brass"
          >
            {SITE.phone}
          </a>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <a href={`mailto:${SITE.email}`} className="font-bold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">{SITE.email}</a>
            <Link href="/contact/" className="font-bold underline decoration-brass decoration-2 underline-offset-4 hover:text-brass">Get a quote</Link>
          </div>
        </div>

        {/* Links */}
        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 sm:mt-20 sm:grid-cols-3 sm:gap-10 lg:mt-24">
          {columns.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[15px] font-bold text-white underline decoration-brass decoration-2 underline-offset-[6px]">{col.title}</h2>
              <ul className="mt-3 space-y-1">
                {col.links.map(l => (
                  <li key={l.path}>
                    <Link href={l.path} className={linkCls}>{l.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Town and supplier pages were linked only from their own hubs, so
            Google saw them as unimportant. Every page links them from here, as
            two quiet column lists under a divider. */}
        <div className="mt-12 grid gap-0 border-t border-white/20 pt-4 sm:mt-16 sm:pt-8 lg:grid-cols-2 lg:gap-16 lg:pt-12">
          {[
            { title: 'Areas we cover', cols: 'columns-2 sm:columns-3', links: getAllLocations().map(l => ({ name: l.name, path: `/locations/${l.slug}/` })) },
            { title: 'Supplier renewals', cols: 'columns-2', links: getAllSuppliers().map(s => ({ name: s.name, path: `/energy/suppliers/${s.slug}/` })) },
          ].map(row => {
            const list = (
              <ul className={`gap-x-8 ${row.cols}`}>
                {row.links.map(l => (
                  <li key={l.path} className="break-inside-avoid">
                    <Link
                      href={l.path}
                      className="inline-flex min-h-[32px] items-center text-[14px] text-white/80 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )
            return (
              <nav key={row.title} aria-label={row.title}>
                {/* Phones: a closed disclosure, so the footer is not a
                    two-screen list. Wider screens: always open. */}
                <details className="group border-b border-white/15 lg:hidden">
                  <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between text-[15px] font-bold text-white [&::-webkit-details-marker]:hidden">
                    {row.title}
                    <span aria-hidden="true" className="text-xl leading-none transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="pb-4">{list}</div>
                </details>
                <div className="hidden lg:block">
                  <h2 className="text-[15px] font-bold text-white">{row.title}</h2>
                  <div className="mt-4">{list}</div>
                </div>
              </nav>
            )
          })}
        </div>

        {/* Meta row */}
        <div className="mt-10 bg-brand-dark p-5 sm:mt-16 text-[15px] leading-relaxed text-white sm:p-6">
          <p>
            My Energy Deals Ltd, registered in England &amp; Wales (company no. {SITE.companiesHouseNumber}).
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              <li><Link href="/privacy/" className={linkCls}>Privacy policy</Link></li>
              <li><Link href="/terms/" className={linkCls}>Terms</Link></li>
              <li><Link href="/complaints/" className={linkCls}>Complaints</Link></li>
              <li><Link href="/credits/" className={linkCls}>Photo credits</Link></li>
              <li><CookieSettingsLink className={`${linkCls} text-left`} /></li>
              {socials.map(s => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.name}</a>
                </li>
              ))}
            </ul>
            <p>© {new Date().getFullYear()} {SITE.name}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
