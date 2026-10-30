// app/blog/page.tsx  (server component)
import type { Metadata } from 'next'
import { OG_IMAGE } from '../lib/site'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import {
  SITE_URL,
  getAllPosts,
  getFeaturedPost,
  getAllCategorySlugs,
  getCategory,
  readingTime,
  formatDate,
} from '../lib/posts'

export const metadata: Metadata = {
  // Plain title strings are run through the root layout's template
  // ("%s | mybusinessdeals"), so the suffix must NOT be repeated here —
  // it was previously baked into this string, producing a doubled
  // "... | mybusinessdeals | mybusinessdeals" title tag on every visit.
  title: 'Business Energy Insights & Guides',
  description:
    'Straight-talking guides to UK business energy: current rates, contract renewals, deemed rates and how brokers are paid.',
  alternates: { canonical: `${SITE_URL}/blog/` },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Business Cost Guides | mybusinessdeals',
    description:
      'Guides to UK business energy rates, contracts and broker commission — from an independent, whole-of-market broker.',
    url: `${SITE_URL}/blog/`,
    type: 'website',
  },
}

export default function BlogIndexPage() {
  const posts = getAllPosts()
  const featured = getFeaturedPost()
  const categories = getAllCategorySlugs()
  const rest = posts.filter((p) => p.slug !== featured?.slug)

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {/* Header */}
      <section className="bg-[#0057C2] px-6 pt-28 pb-14 lg:pt-36 lg:pb-20">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-white/60">Insights</p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl">
            Business energy, explained without the jargon
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Current rates, renewals, and the bits of the market other brokers would rather you did not read.
            No hard sell — just what UK business owners actually need to know.
          </p>
        </div>
      </section>

      {/* Category chips */}
      <section className="border-b border-[#E8E8E5] bg-white px-6 py-5">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2">
          <span className="rounded-full bg-[#1A1A2E] px-4 py-2 text-xs font-bold tracking-wide text-white">
            All
          </span>
          {categories.map((slug) => (
            <Link
              key={slug}
              href={`/blog/category/${slug}`}
              className="rounded-full border border-[#E8E8E5] bg-white px-4 py-2 text-xs font-bold tracking-wide text-[#4A4A5E] transition-colors hover:border-[#0057C2] hover:text-[#0057C2]"
            >
              {getCategory(slug)?.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="px-6 pt-12">
          <div className="mx-auto max-w-6xl">
            <Link
              href={`/blog/${featured.slug}`}
              className="group block overflow-hidden rounded-2xl border-l-4 border-[#FFB547] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-10"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-full bg-[#FFB547] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#1A1A2E]">
                  Featured
                </span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#4A4A5E]">
                  {getCategory(featured.category)?.name}
                </span>
              </div>
              <h2 className="max-w-3xl text-2xl font-black leading-tight tracking-tight text-[#1A1A2E] sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4A4A5E]">{featured.description}</p>
              <div className="mt-6 flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-[#4A4A5E]/70">
                <span>{formatDate(featured.updatedAt)}</span>
                <span>·</span>
                <span>{readingTime(featured)} min read</span>
                <span className="ml-auto inline-flex items-center gap-1 text-[#0057C2]">
                  Read guide
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl">
          {rest.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="mb-3 text-[10px] font-black uppercase tracking-widest text-[#0057C2]">
                    {getCategory(post.category)?.name}
                  </span>
                  <h3 className="text-lg font-black leading-tight tracking-tight text-[#1A1A2E]">{post.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A4A5E]">{post.description}</p>
                  <div className="mt-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[#4A4A5E]/60">
                    <span>{formatDate(post.updatedAt)}</span>
                    <span>·</span>
                    <span>{readingTime(post)} min</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-[#4A4A5E]">More guides coming soon.</p>
          )}
        </div>
      </section>
    </main>
  )
}