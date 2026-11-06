'use client'

// components/ui/Reveal.tsx
//
// One scroll-reveal for the whole site, replacing per-component GSAP
// ScrollTrigger set-ups that each did the same "rise 30px" animation.
//
// Rules carried over from the old components:
//  • Content is never hidden. The CSS in globals.css only offsets it and dims
//    it slightly, so Googlebot and no-JS visitors always see full content.
//  • prefers-reduced-motion turns it off entirely.
//
// Usage: <Reveal>…</Reveal>, or <Reveal stagger> to reveal direct children
// one after another.

import { Children, cloneElement, isValidElement, useEffect, useRef, type ReactElement, type ReactNode } from 'react'

let observer: IntersectionObserver | null = null

function getObserver() {
  if (observer || typeof window === 'undefined') return observer
  observer = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in')
          observer?.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

function enableMotion() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  document.documentElement.classList.add('motion-ok')
  return true
}

type Props = {
  children: ReactNode
  as?: 'div' | 'section' | 'ul' | 'ol' | 'li' | 'article'
  className?: string
  /** Reveal each direct child in turn rather than the wrapper as one block. */
  stagger?: boolean
  /** Delay step between children when staggering, in ms. */
  step?: number
  delay?: number
  id?: string
}

export default function Reveal({ children, as = 'div', className, stagger, step = 90, delay = 0, id }: Props) {
  const ref = useRef<HTMLElement>(null)

  // Runs after every render (no dependency list) so elements that are
  // swapped in later, by state changes or a code reload, are still observed.
  // Elements already revealed are skipped.
  useEffect(() => {
    const root = ref.current
    if (!root || !enableMotion()) return
    const io = getObserver()
    if (!io) return
    const targets = (stagger ? Array.from(root.querySelectorAll(':scope > [data-reveal]')) : [root])
      .filter(t => !t.classList.contains('is-in'))
    targets.forEach(t => io.observe(t))
    return () => targets.forEach(t => io.unobserve(t))
  })

  const Tag = as as 'div'

  if (stagger) {
    let i = 0
    return (
      <Tag ref={ref as React.Ref<HTMLDivElement>} className={className} id={id}>
        {Children.map(children, child => {
          if (!isValidElement(child)) return child
          const d = delay + i++ * step
          const el = child as ReactElement<{ style?: React.CSSProperties; 'data-reveal'?: string }>
          return cloneElement(el, {
            'data-reveal': '',
            style: { ...(el.props.style || {}), ['--reveal-delay' as string]: `${d}ms` },
          })
        })}
      </Tag>
    )
  }

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      id={id}
      data-reveal=""
      style={delay ? ({ ['--reveal-delay' as string]: `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  )
}
