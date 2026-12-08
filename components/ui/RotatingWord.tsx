'use client'

// components/ui/RotatingWord.tsx
//
// One word that swaps on a loop: the new word rises in from below while the
// old one leaves upwards. Screen readers and search engines get the full list
// as plain text (`label`); the moving word is aria-hidden. With reduced
// motion the first word simply stays.

import { useEffect, useState } from 'react'

export default function RotatingWord({
  words,
  label,
  interval = 2200,
  className = '',
}: {
  words: string[]
  label: string
  interval?: number
  className?: string
}) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = window.setInterval(() => setI(n => (n + 1) % words.length), interval)
    return () => window.clearInterval(t)
  }, [words.length, interval])

  // The widest word sets the box, so the line never jumps.
  const widest = words.reduce((a, b) => (b.length > a.length ? b : a), '')

  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className={`relative -my-[0.14em] inline-grid overflow-hidden py-[0.14em] align-bottom ${className}`}>
        <span className="invisible col-start-1 row-start-1">{widest}</span>
        {words.map((w, n) => (
          <span
            key={w}
            className="col-start-1 row-start-1 transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(.16,1,.3,1)]"
            style={{
              transform: n === i ? 'translateY(0)' : n === (i - 1 + words.length) % words.length ? 'translateY(-120%)' : 'translateY(120%)',
              opacity: n === i ? 1 : 0,
            }}
          >
            {w}
          </span>
        ))}
      </span>
    </>
  )
}
