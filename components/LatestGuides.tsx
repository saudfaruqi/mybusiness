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
import { ArrowRight } from 'lucide-react'
import Reveal from './ui/Reveal'
import { getAllPosts, formatDate, readingTime } from '../app/lib/posts'

export default function LatestGuides() {
  const posts = getAllPosts().slice(0, 4)

  return (
    <section className="bg-white px-5 py-14 sm:py-20 sm:px-8 lg:py-32" aria-labelledby="guides-heading">
      <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-0">
        <div className="lg:pr-12">
          <h2 id="guides-heading" className="text-display-lg font-black text-ink">
            Latest guides
          </h2>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-ink">
            What business energy, waste and cover actually cost this year, and how to pay less.
          </p>
          <Link href="/blog/" className="link-arrow mt-5 min-h-[44px]">
            All guides <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <Reveal stagger as="ol" className="grid gap-2">
          {posts.map(post => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}/`}
                className="group grid gap-2 bg-paper p-5 transition-colors hover:bg-brand-soft sm:grid-cols-[1fr_auto] sm:items-end sm:gap-6 sm:p-6"
              >
                <span>
                  <span className="block text-[15px] capitalize text-ink-muted">{post.category.replace(/-/g, ' ')}</span>
                  <span className="mt-1 block text-xl font-bold leading-snug text-ink group-hover:text-brand sm:text-2xl">
                    {post.title}
                  </span>
                </span>
                <span className="text-[15px] text-ink-muted sm:text-right">
                  {formatDate(post.publishedAt)} · {readingTime(post)} min
                </span>
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
