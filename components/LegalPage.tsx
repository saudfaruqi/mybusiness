// components/LegalPage.tsx
//
// Shared shell for /privacy and /terms so the legal pages stay visually
// consistent and readable. Deliberately a SERVER component — no
// interactivity, no GSAP, so the content is in the initial HTML and fully
// crawlable. Legal pages are a trust signal; let Google index them.
//
// REDESIGN (6 Nov 2026), plain house style:
//  • Long-form type: 17px body in full ink, ~68ch measure.
//  • Sticky table of contents on desktop, built from the page's own <h2>s
//    at render time. Each h2 gets a stable id (from its text) so sections
//    can be linked to. No legal text is changed.
//  • No eyebrow-style labels, borders or accent stripes; surfaces are
//    separated by background tone. Tables keep their borders (exempt).

import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react'
import Link from 'next/link'
import { SITE } from '../app/lib/site'
import Reveal from './ui/Reveal'

function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children)
  return ''
}

function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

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
  // Give every top-level h2 an id and collect them for the contents list.
  const toc: { id: string; label: string }[] = []
  const used = new Set<string>()
  const body = Children.map(children, child => {
    if (!isValidElement(child) || child.type !== 'h2') return child
    const el = child as ReactElement<{ id?: string; children?: ReactNode }>
    const label = textOf(el.props.children)
    let id = el.props.id || slug(label) || `section-${toc.length + 1}`
    while (used.has(id)) id = `${id}-x`
    used.add(id)
    toc.push({ id, label })
    return cloneElement(el, { id })
  })

  return (
    <main className="min-h-svh bg-white">
      {/* Header */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="legal-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link href="/" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white hover:underline underline-offset-4">
              ← Home
            </Link>
          </nav>
          <h1 id="legal-heading" className="max-w-3xl text-display-xl font-black">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
              {intro}
            </p>
          )}
          <p className="mt-6 text-sm font-semibold text-white">
            Last updated: {updated}
          </p>
        </div>
      </section>

      {/* Body with contents */}
      <section className="px-5 sm:px-8 py-14 lg:py-20">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
          {toc.length > 2 && (
            <nav aria-label="Contents" className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl bg-paper p-6">
                <p className="mb-3 font-black text-ink">Contents</p>
                <ol className="space-y-1">
                  {toc.map(t => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="block rounded-lg py-1.5 text-sm leading-snug text-ink hover:text-brand">
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>
          )}

          <div className="min-w-0">
            {/* Each block eases in as it scrolls into view (step 0: no
                cumulative delay on long documents). Text is never hidden. */}
            <Reveal stagger step={0} as="article" className="legal-body max-w-[68ch]">
              {body}
            </Reveal>

            {/* Contact footer */}
            <Reveal className="-mx-5 mt-16 max-w-[68ch] bg-paper px-5 py-8 sm:mx-0 sm:rounded-3xl sm:p-8">
              <h2 className="text-xl font-black text-ink">Questions about this policy?</h2>
              <p className="mt-2 leading-relaxed text-ink">
                Get in touch and we&apos;ll come back to you.
              </p>
              <ul className="mt-3 space-y-1">
                <li>
                  <a href={`mailto:${SITE.email}`} className="inline-flex min-h-[44px] items-center font-bold text-brand hover:underline">
                    {SITE.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${SITE.phoneE164}`} className="inline-flex min-h-[44px] items-center font-bold text-brand hover:underline">
                    {SITE.phone}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Scoped typography: keeps long legal copy readable without pulling in
          a plugin. Brand palette values, WCAG-safe contrast. */}
      <style>{`
        .legal-body h2 {
          font-size: clamp(1.4rem, 1vw + 1.1rem, 1.75rem); font-weight: 900; color: #1A1A2E;
          line-height: 1.2; letter-spacing: -0.015em;
          margin-top: 3.5rem; margin-bottom: 1rem;
          scroll-margin-top: 100px;
        }
        .legal-body h2:first-child { margin-top: 0; }
        .legal-body h3 {
          font-size: 1.125rem; font-weight: 800; color: #1A1A2E;
          margin-top: 2rem; margin-bottom: 0.5rem;
        }
        .legal-body p, .legal-body li {
          font-size: 1.0625rem; line-height: 1.75; color: #1A1A2E;
        }
        .legal-body p { margin-bottom: 1.1rem; }
        .legal-body ul, .legal-body ol { margin: 0 0 1.25rem 1.25rem; }
        .legal-body ul { list-style: disc; }
        .legal-body ol { list-style: decimal; }
        .legal-body li { margin-bottom: 0.5rem; padding-left: 0.25rem; }
        .legal-body li::marker { color: #0057C2; }
        .legal-body strong { color: #1A1A2E; font-weight: 700; }
        .legal-body a { color: #0057C2; font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }
        .legal-body a:hover { color: #003E8A; }
        .legal-body table {
          width: 100%; border-collapse: collapse; margin: 0 0 1.5rem;
          font-size: 0.9375rem; display: block; overflow-x: auto;
        }
        .legal-body th {
          text-align: left; background: #E0ECFB; color: #1A1A2E;
          font-weight: 700; padding: 0.625rem 0.875rem;
          border: 1px solid #E5E5E0;
        }
        .legal-body td {
          padding: 0.625rem 0.875rem; border: 1px solid #E5E5E0;
          color: #1A1A2E; vertical-align: top;
        }
        .legal-body hr { border: 0; margin: 2.5rem 0; }
      `}</style>
    </main>
  )
}
