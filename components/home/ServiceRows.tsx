'use client'

// components/home/ServiceRows.tsx
//
// "What we compare" as an expanding list (9 Dec 2026, after a reference the
// owner liked): one big row per service. Hover (desktop) or tap opens a row
// to show a line of detail and its tags; one row is open at a time and the
// first starts open. Every row is a real link to the service page, so the
// homepage still links to each one for crawlers.

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type Row = { name: string; href: string; line: string; tags: string[] }

export default function ServiceRows({ rows }: { rows: Row[] }) {
  const [open, setOpen] = useState(0)

  return (
    <ul className="grid gap-2">
      {rows.map((r, i) => {
        const isOpen = open === i
        return (
          <li key={r.href} className={`rounded-3xl px-5 transition-colors duration-300 sm:px-8 ${isOpen ? 'bg-paper' : ''}`} onMouseEnter={() => setOpen(i)}>
            <div className="grid grid-cols-[1fr_auto] items-start gap-x-4 py-6 sm:gap-x-8 sm:py-8">
              <div>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-expanded={isOpen}
                  className={`text-left text-[clamp(1.75rem,4.2vw,3.5rem)] font-black leading-[1.05] tracking-[-0.03em] transition-colors duration-300 ${
                    isOpen ? 'text-ink' : 'text-ink/35 hover:text-ink/70'
                  }`}
                >
                  {r.name}
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-ink">{r.line}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {r.tags.map(t => (
                        <li key={t} className="rounded-full bg-brand-soft px-3 py-1 text-[14px] font-semibold text-brand-deep">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <Link
                href={r.href}
                aria-label={`${r.name}: compare prices`}
                className={`mt-1 flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 sm:h-14 sm:w-14 ${
                  isOpen ? 'bg-brand-deep text-white' : 'bg-paper text-ink hover:bg-brand-soft'
                }`}
              >
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
