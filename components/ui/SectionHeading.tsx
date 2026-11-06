// components/ui/SectionHeading.tsx
// Heading + optional intro. `eyebrow` is accepted but deliberately not
// rendered: no labels above headings (house rule, 6 Nov 2026).
// Heading + intro, used at the top of every section so
// spacing and type are identical site-wide.

import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
  id?: string
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  as = 'h2',
  id,
  className = '',
}: Props) {
  void eyebrow
  const H = as
  const center = align === 'center'
  const light = tone === 'light'
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <H
        id={id}
        className={`font-black ${as === 'h1' ? 'text-display-xl' : 'text-display-lg'} ${light ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </H>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? 'text-white' : 'text-ink'}`}>
          {intro}
        </p>
      )}
    </div>
  )
}
