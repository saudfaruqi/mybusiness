// components/ui/Breadcrumbs.tsx
//
// Visible breadcrumb trail. Takes the SAME `trail` array that is passed to
// breadcrumbSchema() in app/lib/schema.ts, so the trail a visitor sees and
// the BreadcrumbList JSON-LD can never drift apart (names and URLs match by
// construction). Define the trail once per page and pass it to both.
//
// Links use the canonical trailing-slash form, matching absUrl() in schema.ts.
// The last item is the current page: rendered as text with aria-current.
//
// Server component, no client JS.

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export type Crumb = { name: string; path: string }

/** Same normalisation as absUrl(), minus the origin. */
export function crumbHref(path: string): string {
  if (!path || path === '/') return '/'
  const [bare, hash] = path.split('#')
  const last = bare.split('/').pop() ?? ''
  const withSlash = last.includes('.') || bare.endsWith('/') ? bare : `${bare}/`
  return `${withSlash}${hash ? `#${hash}` : ''}`
}

export default function Breadcrumbs({
  trail,
  tone = 'light',
  className = '',
}: {
  trail: Crumb[]
  /** 'light' for brand-blue heroes, 'dark' for white/paper backgrounds. */
  tone?: 'light' | 'dark'
  className?: string
}) {
  const light = tone === 'light'
  const linkCls = light
    ? 'text-white underline-offset-4 hover:underline'
    : 'text-ink-muted hover:text-brand'
  const currentCls = light ? 'text-white' : 'text-ink'
  const sepCls = light ? 'text-white' : 'text-ink-muted'

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-1 text-sm font-semibold">
        {trail.map((c, i) => {
          const isLast = i === trail.length - 1
          return (
            <li key={`${c.path}-${i}`} className="flex min-w-0 items-center gap-1">
              {isLast ? (
                <span aria-current="page" className={`${currentCls} line-clamp-1 max-w-[60vw] sm:max-w-md`}>
                  {c.name}
                </span>
              ) : (
                <Link
                  href={crumbHref(c.path)}
                  className={`${linkCls} inline-flex min-h-[44px] items-center rounded-md transition-colors sm:min-h-0 sm:py-1`}
                >
                  {c.name}
                </Link>
              )}
              {!isLast && <ChevronRight size={14} aria-hidden="true" className={sepCls} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
