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
import { getAllPosts, formatDate, readingTime } from '../app/lib/posts'

export default function LatestGuides() {
  const posts = getAllPosts().slice(0, 4)

  return (
    <section className="bg-[#F5F5F2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">
              Guides
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1A1A2E]">
              Latest cost &amp; switching guides
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-bold text-[#0057C2] hover:underline flex items-center gap-1.5 shrink-0"
          >
            All guides
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map(post => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block bg-white rounded-2xl border border-[#E5E5E0] p-5 hover:border-[#0057C2] transition-colors duration-200"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#0057C2] mb-3">
                {post.category.replace('-', ' ')}
              </p>
              <h3 className="font-bold text-base text-[#1A1A2E] leading-snug mb-3 group-hover:text-[#0057C2] transition-colors duration-200">
                {post.title}
              </h3>
              <p className="text-xs text-[#4A4A5E] leading-relaxed mb-4 line-clamp-3">
                {post.description}
              </p>
              <p className="text-[11px] text-[#8A8A9A] font-medium">
                {formatDate(post.publishedAt)} · {readingTime(post)} min read
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
