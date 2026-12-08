// components/LatestGuides.tsx
//
// WHY THIS EXISTS
// The homepage (highest-authority page on the site) previously linked to the
// four service pages and nothing else — no path from it into /blog or any
// individual post. Google finds and ranks new pages faster when they're
// linked from the site's strongest page, not just from the footer/nav (which
// carry the same handful of links on every page and dilute evenly rather
// than concentrating authority on what's new). This section sends a direct,
// crawlable <a href> from the homepage into the newest, most keyword-specific
// guides — the ones still stuck on page 5+ of search results.
//
// Server component (no 'use client') — lib/posts.ts is plain data, so this
// can render on the server with zero JS cost.

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import HScroll from './ui/HScroll'
import { getAllPosts, formatDate, readingTime } from '../app/lib/posts'

// Layout (9 Dec 2026): heading row on top, then the eight newest guides as
// rounded cards in a row that scrolls left and right. The newest guide is the navy card; each card lifts on hover and its
// arrow fills.
export default function LatestGuides() {
  const posts = getAllPosts().slice(0, 8)

  return (
    <section className="bg-paper px-5 py-14 sm:py-20 sm:px-8 lg:py-28" aria-labelledby="guides-heading">
      <div className="mx-auto max-w-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="guides-heading" className="text-display-lg font-black leading-[1.02] text-ink">
              Latest guides
            </h2>
            <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-ink-muted">
              What business energy, waste and cover actually cost this year, and how to pay less.
            </p>
          </div>
          <Link
            href="/blog/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-6 font-bold text-ink transition-colors hover:bg-brand-deep hover:text-cream"
          >
            All guides <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 sm:mt-14">
        <HScroll label="Latest guides">
          {posts.map((post, i) => {
            const lead = i === 0
            return (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}/`}
                  className={`group flex h-full min-h-[260px] flex-col rounded-3xl p-6 transition-[transform,background-color] duration-300 hover:-translate-y-1 sm:p-7 ${
                    lead ? 'bg-brand-deep text-white' : 'bg-white text-ink hover:bg-brand-soft'
                  }`}
                >
                  <span className="flex flex-wrap items-center gap-2">
                    {lead && (
                      <span className="whitespace-nowrap rounded-full bg-cream px-3 py-1 text-[13px] font-bold text-brand-deep">Newest</span>
                    )}
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-semibold capitalize ${
                        lead ? 'bg-white/10 text-cream' : 'bg-brand-soft text-brand-deep'
                      }`}
                    >
                      {post.category.replace(/-/g, ' ')}
                    </span>
                  </span>
                  <span className="mt-6 block text-xl font-bold leading-snug sm:text-[1.35rem]">{post.title}</span>
                  <span className="mt-auto flex items-center justify-between gap-3 pt-8">
                    <span className={`whitespace-nowrap text-[14px] ${lead ? 'text-white/70' : 'text-ink-muted'}`}>{formatDate(post.publishedAt)} · {readingTime(post)} min</span>
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        lead ? 'bg-cream text-brand-deep' : 'bg-paper text-ink group-hover:bg-brand-deep group-hover:text-cream'
                      }`}
                    >
                      <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </HScroll>
        </div>
      </div>
    </section>
  )
}
