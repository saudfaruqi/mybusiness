'use client'

// components/ui/HScroll.tsx
//
// A row of cards that scrolls left and right: swipe or trackpad on any
// device, plus previous/next buttons that move one card at a time. Cards snap
// into place. The buttons fade out at either end. The track has room above
// and below (py-6, cancelled by -my-6) because a scrolling box clips its
// contents, and the cards lift and cast a shadow on hover.

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function HScroll({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLOListElement>(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  const update = () => {
    const el = track.current
    if (!el) return
    setAtStart(el.scrollLeft < 8)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8)
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const go = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  const btn =
    'flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition-[opacity,background-color,color] hover:bg-brand-deep hover:text-cream disabled:pointer-events-none disabled:opacity-35'

  return (
    <div>
      <ol
        ref={track}
        onScroll={update}
        aria-label={label}
        className="-mx-5 -my-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 py-6 sm:scroll-px-8 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden [&>li]:w-[84%] [&>li]:shrink-0 [&>li]:snap-start sm:[&>li]:w-[46%] lg:[&>li]:w-[31%] xl:[&>li]:w-[28%]"
      >
        {children}
      </ol>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={() => go(-1)} disabled={atStart} aria-label="Previous guides" className={btn}>
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} disabled={atEnd} aria-label="More guides" className={btn}>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
