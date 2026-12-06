// components/blog/PostBody.tsx
// Renders the typed ContentBlock[] from lib/posts.ts. No dependencies.
// Inline formatting supported inside text: **bold** and [label](/href).
//
// REDESIGN (6 Nov 2026): long-form reading type (17px / 1.8) in full ink,
// colour tokens instead of hex, display-size H2s, tone-only callouts, CTA on
// the shared button classes. Heading ids are unchanged: the TOC and HowTo schema rely on them.

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { type ContentBlock, slugify } from '../../app/lib/posts'
import Reveal from '../ui/Reveal'

/** Canonical trailing-slash form for internal links (next.config trailingSlash). */
function withSlash(href: string): string {
  const [pathAndQuery, hash] = href.split('#')
  const [path, query] = pathAndQuery.split('?')
  const last = path.split('/').pop() ?? ''
  const p = !path || path.endsWith('/') || last.includes('.') ? path : `${path}/`
  return `${p}${query ? `?${query}` : ''}${hash !== undefined ? `#${hash}` : ''}`
}

/* Inline parser: **bold** and [label](href) → React nodes (no dangerouslySetInnerHTML) */
function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  let key = 0
  let m: RegExpExecArray | null

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index))
    if (m[1] !== undefined && m[2] !== undefined) {
      const raw = m[2]
      const internal = raw.startsWith('/')
      const href = internal ? withSlash(raw) : raw
      nodes.push(
        internal ? (
          <Link key={key++} href={href} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            {m[1]}
          </Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">
            {m[1]}
          </a>
        ),
      )
    } else if (m[3] !== undefined) {
      nodes.push(
        <strong key={key++} className="font-bold text-ink">
          {m[3]}
        </strong>,
      )
    }
    last = pattern.lastIndex
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

// Tone only: no side rules or outlines (house rules, 6 Nov 2026).
const CALLOUT_STYLES = {
  info: 'bg-brand-soft',
  tip: 'bg-energy-soft',
  warning: 'bg-brass-soft',
} as const

const P = 'mb-6 text-[17px] leading-[1.8] text-ink'
const LI = 'flex gap-3 text-[17px] leading-[1.75] text-ink'

export default function PostBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    // Each block eases in as it scrolls into view. step 0: no cumulative
    // delay down a long article. Text is never hidden (see Reveal.tsx).
    <Reveal stagger step={0} className="mbd-post">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={i} className={P}>
                {renderInline(block.text)}
              </p>
            )

          case 'heading': {
            const id = slugify(block.text)
            if (block.level === 3) {
              return (
                <h3 key={i} id={id} className="mt-10 mb-3 scroll-mt-28 text-xl sm:text-2xl font-black tracking-tight text-ink">
                  {block.text}
                </h3>
              )
            }
            return (
              <h2 key={i} id={id} className="mt-20 mb-5 scroll-mt-28 text-[1.375rem] font-black leading-tight tracking-tight text-ink first:mt-0 sm:text-display-md">
                {block.text}
              </h2>
            )
          }

          case 'list':
            return block.ordered ? (
              <ol key={i} className="mb-7 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className={LI}>
                    <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-soft text-[13px] font-black text-brand" aria-hidden="true">
                      {j + 1}
                    </span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={i} className="mb-7 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className={LI}>
                    <span className="mt-[0.7em] h-1.5 w-1.5 flex-none rounded-full bg-brand" aria-hidden="true" />
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            )

          case 'table':
            return (
              <figure key={i} className="my-10">
                <div className="max-w-full overflow-x-auto rounded-2xl bg-white">
                  <table className="w-full border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="bg-brand text-white">
                        {block.headers.map((h, j) => (
                          <th key={j} scope="col" className="px-4 py-3.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, r) => (
                        <tr key={r} className={r % 2 ? 'bg-paper' : 'bg-white'}>
                          {row.map((cell, c) => (
                            <td
                              key={c}
                              className={`px-4 py-3.5 border-t border-line ${c === 0 ? 'font-bold text-ink' : 'text-ink'}`}
                            >
                              {renderInline(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {block.caption && (
                  <figcaption className="mt-3 text-[13px] leading-relaxed text-ink-subtle">{block.caption}</figcaption>
                )}
              </figure>
            )

          case 'callout': {
            const s = CALLOUT_STYLES[block.variant ?? 'info']
            return (
              <aside key={i} className={`my-10 rounded-3xl p-6 sm:p-8 ${s}`}>
                {block.title && (
                  <p className="mb-2 text-lg font-black text-ink">
                    {block.title}
                  </p>
                )}
                <p className="text-base leading-[1.75] text-ink">{renderInline(block.text)}</p>
              </aside>
            )
          }

          case 'keyTakeaways':
            return (
              <div key={i} className="-mx-5 my-10 bg-ink px-5 py-8 sm:mx-0 sm:rounded-3xl sm:p-8">
                <p className="mb-5 text-xl font-black text-white">Key takeaways</p>
                <ul className="space-y-3.5">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-3 text-base leading-[1.65] text-white">
                      <Check size={18} className="mt-1 flex-none text-brass" strokeWidth={2.5} aria-hidden="true" />
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )

          case 'quote':
            return (
              <blockquote key={i} className="my-12">
                <p className="text-2xl font-bold leading-snug text-ink">
                  {renderInline(block.text)}
                </p>
                {block.cite && <cite className="mt-3 block text-sm not-italic text-ink-muted">{block.cite}</cite>}
              </blockquote>
            )

          case 'cta':
            return (
              <div key={i} className="-mx-5 my-12 bg-brand px-5 py-10 text-center sm:mx-0 sm:rounded-3xl sm:p-10">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">{block.heading}</h3>
                  {block.text && (
                    <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white">{block.text}</p>
                  )}
                  <Link href={block.href.startsWith('/') ? withSlash(block.href) : block.href} className="btn-primary group mt-7">
                    {block.buttonLabel}
                    <ArrowRight size={17} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )

          case 'divider':
            // Space, not a hairline (house rules).
            return <div key={i} aria-hidden="true" className="h-10" />

          default:
            return null
        }
      })}
    </Reveal>
  )
}
