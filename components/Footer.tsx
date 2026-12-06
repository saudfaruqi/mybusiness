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

const linkCls = 'inline-flex min-h-[36px] items-center text-[15px] text-white transition-colors hover:text-amber'

export function Footer() {
  const a = SITE.address
  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto max-w-site px-5 pb-10 pt-12 sm:px-8 lg:pt-16">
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
          <a href="#main" className="text-[15px] underline underline-offset-4 hover:text-amber">Back to top</a>
        </div>

        {/* The way to get in touch is the headline. */}
        <div className="mt-20 lg:mt-28">
          <p className="text-lg text-white">Paying too much? Find out in one call.</p>
          <a
            href={`tel:${SITE.phoneE164}`}
            className="mt-2 block whitespace-nowrap text-[clamp(2.6rem,10.5vw,9.5rem)] font-black leading-[0.95] tracking-[-0.04em] text-white transition-colors hover:text-amber"
          >
            {SITE.phone}
          </a>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            <a href={`mailto:${SITE.email}`} className="font-bold underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">{SITE.email}</a>
            <Link href="/contact/" className="font-bold underline decoration-amber decoration-2 underline-offset-4 hover:text-amber">Get a quote</Link>
          </div>
        </div>

        {/* Links */}
        <div className="mt-20 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:mt-24">
          {columns.map(col => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="text-[15px] font-bold text-white underline decoration-amber decoration-2 underline-offset-[6px]">{col.title}</h2>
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
            Google saw them as unimportant. A site-wide row fixes that. */}
        <div className="mt-14 space-y-4 text-[15px] text-white">
          {[
            { title: 'Areas we cover', links: getAllLocations().map(l => ({ name: l.name, path: `/locations/${l.slug}/` })) },
            { title: 'Supplier renewals', links: getAllSuppliers().map(s => ({ name: s.name, path: `/energy/suppliers/${s.slug}/` })) },
          ].map(row => (
            <nav key={row.title} aria-label={row.title}>
              <h2 className="inline font-bold">{row.title}:</h2>{' '}
              <ul className="inline">
                {row.links.map((l, i) => (
                  <li key={l.path} className="inline">
                    {i > 0 && <span aria-hidden="true"> · </span>}
                    <Link href={l.path} className="underline-offset-4 hover:text-amber hover:underline">{l.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Meta row */}
        <div className="mt-16 bg-brand-dark p-5 text-[15px] leading-relaxed text-white sm:p-6">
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
