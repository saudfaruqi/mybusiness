// components/LegalPage.tsx
//
// Shared shell for /privacy, /terms and /complaints so the legal pages stay
// visually consistent and readable. Deliberately a SERVER component — no
// interactivity, no GSAP, so the content is in the initial HTML and fully
// crawlable. Legal pages are a trust signal; let Google index them.

import Link from 'next/link'
import { SITE } from '../app/lib/site'

export function LegalPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string
  intro?: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {/* Header */}
      <section className="bg-[#0057C2] pt-28 pb-14 px-6">
        <div className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-4">
            <Link
              href="/"
              className="text-xs font-bold uppercase tracking-[0.25em] text-white/80 hover:text-white transition-colors"
            >
              ← Home
            </Link>
          </nav>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white mb-4">
            {title}
          </h1>
          {intro && (
            <p className="text-base text-white/90 leading-relaxed max-w-2xl">
              {intro}
            </p>
          )}
          <p className="text-xs font-bold uppercase tracking-widest text-[#FFB547] mt-6">
            Last updated: {updated}
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="px-6 py-14">
        <article className="max-w-3xl mx-auto legal-body">
          {children}
        </article>
      </section>

      {/* Contact footer */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 border-l-4 border-[#FFB547]">
          <h2 className="text-xl font-black text-[#1A1A2E] mb-3">
            Questions about this policy?
          </h2>
          <p className="text-sm text-[#4A4A5E] leading-relaxed mb-4">
            Get in touch and we&apos;ll come back to you.
          </p>
          <ul className="text-sm text-[#4A4A5E] space-y-1">
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="text-[#0057C2] font-bold hover:underline"
              >
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${SITE.phoneE164}`}
                className="text-[#0057C2] font-bold hover:underline"
              >
                {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* Scoped typography — keeps long legal copy readable without pulling in
          a plugin. Uses the brand palette and WCAG-safe contrast. */}
      <style>{`
        .legal-body h2 {
          font-size: 1.5rem; font-weight: 900; color: #1A1A2E;
          margin-top: 2.75rem; margin-bottom: 0.875rem; letter-spacing: -0.01em;
          scroll-margin-top: 100px;
        }
        .legal-body h2:first-child { margin-top: 0; }
        .legal-body h3 {
          font-size: 1.0625rem; font-weight: 700; color: #1A1A2E;
          margin-top: 1.75rem; margin-bottom: 0.5rem;
        }
        .legal-body p, .legal-body li {
          font-size: 0.9375rem; line-height: 1.75; color: #4A4A5E;
        }
        .legal-body p { margin-bottom: 1rem; }
        .legal-body ul, .legal-body ol { margin: 0 0 1.25rem 1.25rem; }
        .legal-body ul { list-style: disc; }
        .legal-body ol { list-style: decimal; }
        .legal-body li { margin-bottom: 0.5rem; padding-left: 0.25rem; }
        .legal-body strong { color: #1A1A2E; font-weight: 700; }
        .legal-body a { color: #0057C2; font-weight: 600; text-decoration: underline; }
        .legal-body a:hover { text-decoration: none; }
        .legal-body table {
          width: 100%; border-collapse: collapse; margin: 0 0 1.5rem;
          font-size: 0.875rem;
        }
        .legal-body th {
          text-align: left; background: #E0ECFB; color: #1A1A2E;
          font-weight: 700; padding: 0.625rem 0.875rem;
          border: 1px solid #C9DDF5;
        }
        .legal-body td {
          padding: 0.625rem 0.875rem; border: 1px solid #E3E8F2;
          color: #4A4A5E; vertical-align: top;
        }
        .legal-body hr {
          border: 0; border-top: 1px solid #E3E8F2; margin: 2.5rem 0;
        }
      `}</style>
    </main>
  )
}