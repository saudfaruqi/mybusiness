'use client'

// components/home/FaqRows.tsx
//
// Numbered FAQ rows; one open at a time, the first open to start. Closed
// answers stay in the DOM (only visually collapsed) so the FAQPage schema
// matches page content.

import { useState } from 'react'
import { Plus } from 'lucide-react'

export default function FaqRows({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(0)
  return (
    <dl className="grid gap-3">
      {faqs.map((f, i) => {
        const isOpen = open === i
        const id = `faq-a-${i}`
        return (
          <div
            key={f.q}
            className={`rounded-2xl transition-colors duration-300 ${isOpen ? 'bg-white' : 'bg-white/60 hover:bg-white'}`}
          >
            <dt>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={id}
                className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7 sm:py-6"
              >
                <span className="flex-1 text-lg font-bold leading-snug text-ink sm:text-xl">{f.q}</span>
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-[transform,background-color,color] duration-300 ${
                    isOpen ? 'rotate-45 bg-brand-deep text-white' : 'bg-paper text-ink'
                  }`}
                  aria-hidden="true"
                >
                  <Plus size={18} />
                </span>
              </button>
            </dt>
            <dd
              id={id}
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[60ch] px-5 pb-6 text-base leading-relaxed text-ink-muted sm:px-7 sm:text-lg">{f.a}</p>
              </div>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
