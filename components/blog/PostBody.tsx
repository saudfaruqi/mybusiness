// components/blog/PostBody.tsx
// Renders the typed ContentBlock[] from lib/posts.ts. No dependencies.
// Inline formatting supported inside text: **bold** and [label](/href).

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { type ContentBlock, slugify } from '../../app/lib/posts'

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
      const href = m[2]
      const internal = href.startsWith('/')
      nodes.push(
        internal ? (
          <Link key={key++} href={href} className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2 hover:decoration-[#0057C2]">
            {m[1]}
          </Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2 hover:decoration-[#0057C2]">
            {m[1]}
          </a>
        ),
      )
    } else if (m[3] !== undefined) {
      nodes.push(
        <strong key={key++} className="font-bold text-[#1A1A2E]">
          {m[3]}
        </strong>,
      )
    }
    last = pattern.lastIndex
  }
  if (last < text.length) nodes.push(text.slice(last))
  return nodes
}

const CALLOUT_STYLES = {
  info: { border: '#0057C2', bg: '#E0ECFB', label: '#0057C2' },
  tip: { border: '#00C48C', bg: '#ECFDF5', label: '#047857' },
  warning: { border: '#FFB547', bg: '#FFF7ED', label: '#B45309' },
} as const

export default function PostBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="mbd-post">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={i} className="mb-5 text-[15px] sm:text-base leading-[1.75] text-[#4A4A5E]">
                {renderInline(block.text)}
              </p>
            )

          case 'heading': {
            const id = slugify(block.text)
            if (block.level === 3) {
              return (
                <h3 key={i} id={id} className="mt-8 mb-3 scroll-mt-28 text-lg sm:text-xl font-bold tracking-tight text-[#1A1A2E]">
                  {block.text}
                </h3>
              )
            }
            return (
              <h2 key={i} id={id} className="mt-12 mb-4 scroll-mt-28 text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A2E]">
                {block.text}
              </h2>
            )
          }

          case 'list':
            return block.ordered ? (
              <ol key={i} className="mb-6 space-y-2.5 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-[15px] sm:text-base leading-[1.7] text-[#4A4A5E]">
                    <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[#E0ECFB] text-xs font-black text-[#0057C2]">
                      {j + 1}
                    </span>
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul key={i} className="mb-6 space-y-2.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-[15px] sm:text-base leading-[1.7] text-[#4A4A5E]">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[#0057C2]" />
                    <span>{renderInline(item)}</span>
                  </li>
                ))}
              </ul>
            )

          case 'table':
            return (
              <figure key={i} className="my-8">
                <div className="overflow-x-auto rounded-2xl border border-[#E8E8E5]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="bg-[#0057C2] text-white">
                        {block.headers.map((h, j) => (
                          <th key={j} className="px-4 py-3 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, r) => (
                        <tr key={r} className={r % 2 ? 'bg-[#F5F5F2]' : 'bg-white'}>
                          {row.map((cell, c) => (
                            <td
                              key={c}
                              className={`px-4 py-3 border-t border-[#E8E8E5] ${c === 0 ? 'font-bold text-[#1A1A2E]' : 'text-[#4A4A5E]'}`}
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
                  <figcaption className="mt-2 text-xs text-[#4A4A5E]/70">{block.caption}</figcaption>
                )}
              </figure>
            )

          case 'callout': {
            const s = CALLOUT_STYLES[block.variant ?? 'info']
            return (
              <div
                key={i}
                className="my-8 rounded-2xl p-5 sm:p-6"
                style={{ backgroundColor: s.bg, borderLeft: `4px solid ${s.border}` }}
              >
                {block.title && (
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.15em]" style={{ color: s.label }}>
                    {block.title}
                  </p>
                )}
                <p className="text-[15px] leading-[1.7] text-[#1A1A2E]">{renderInline(block.text)}</p>
              </div>
            )
          }

          case 'keyTakeaways':
            return (
              <div key={i} className="my-8 rounded-2xl bg-[#1A1A2E] p-6 sm:p-8">
                <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-[#FFB547]">Key takeaways</p>
                <ul className="space-y-3">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-[1.6] text-white/90">
                      <Check size={18} className="mt-0.5 flex-none text-[#FFB547]" strokeWidth={2.5} />
                      <span>{renderInline(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )

          case 'quote':
            return (
              <blockquote key={i} className="my-8 border-l-4 border-[#FFB547] pl-5">
                <p className="text-lg font-medium italic leading-relaxed text-[#1A1A2E]">
                  {renderInline(block.text)}
                </p>
                {block.cite && <cite className="mt-2 block text-xs not-italic text-[#4A4A5E]">— {block.cite}</cite>}
              </blockquote>
            )

          case 'cta':
            return (
              <div key={i} className="my-10 rounded-2xl bg-[#0057C2] p-8 text-center">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">{block.heading}</h3>
                {block.text && (
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/80">{block.text}</p>
                )}
                <Link
                  href={block.href}
                  className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFB547] px-8 py-4 text-sm font-bold tracking-wider text-[#1A1A2E] transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  {block.buttonLabel}
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            )

          case 'divider':
            return <hr key={i} className="my-10 border-t border-[#E8E8E5]" />

          default:
            return null
        }
      })}
    </div>
  )
}