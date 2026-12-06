// app/blog/page.tsx  (server component)
//
// REDESIGN (6 Nov 2026): plain brand hero with visible breadcrumbs (matching
// the new BreadcrumbList JSON-LD), categories as a plain text row, the
// featured guide as a full-width ink field, then the rest as text tiles.
// Metadata unchanged.
import type { Metadata } from 'next'
import { OG_IMAGE } from '../lib/site'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../components/ui/Breadcrumbs'
import Reveal from '../../components/ui/Reveal'
import { breadcrumbSchema } from '../lib/schema'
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
      'Guides to UK business energy rates, contracts, insurance, waste and broadband, from an independent, whole-of-market broker.',
    url: `${SITE_URL}/blog/`,
    type: 'website',
  },
}

// One trail drives both the visible breadcrumb and the JSON-LD.
const TRAIL: Crumb[] = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: '/blog/' },
]

export default function BlogIndexPage() {
  const posts = getAllPosts()
  const featured = getFeaturedPost()
  const categories = getAllCategorySlugs()
  const rest = posts.filter((p) => p.slug !== featured?.slug)

  return (
    <main className="min-h-svh bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(TRAIL)) }} />

      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="blog-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={TRAIL} className="mb-8" />
          <h1 id="blog-heading" className="max-w-5xl text-display-xl font-black">
            Business energy and utilities guides
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white">
            Current rates, renewal dates and contract terms, explained for UK business owners.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {featured && (
              <Link href={`/blog/${featured.slug}/`} className="btn-primary">
                Read the featured guide <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
            <Link href="/energy/" className="btn-ghost-light">
              Compare business energy
            </Link>
          </div>
        </div>
      </section>

      {/* Categories: plain text links */}
      <nav aria-label="Guide categories" className="bg-white px-5 sm:px-8 py-5">
        <ul className="mx-auto flex max-w-site flex-wrap items-center gap-x-7 gap-y-1">
          <li>
            <span aria-current="page" className="inline-flex min-h-[44px] items-center font-bold text-ink">
              All guides
            </span>
          </li>
          {categories.map((slug) => (
            <li key={slug}>
              <Link
                href={`/blog/category/${slug}/`}
                className="inline-flex min-h-[44px] items-center font-semibold text-brand hover:text-brand-dark hover:underline underline-offset-4"
              >
                {getCategory(slug)?.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Featured: full-width ink field */}
      {featured && (
        <section className="bg-ink px-5 sm:px-8 py-14 sm:py-20 lg:py-24 text-white" aria-labelledby="featured-heading">
          <Reveal className="mx-auto grid max-w-site gap-10 lg:grid-cols-[1.5fr_0.5fr] lg:items-end">
            <div>
              <h2 id="featured-heading" className="text-display-md font-black">
                <Link href={`/blog/${featured.slug}/`} className="hover:text-brass transition-colors">
                  {/* Short title keeps the heading to two lines; the full title is the guide's H1. */}
                  {featured.seoTitle ?? featured.title}
                </Link>
              </h2>
              <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-white">{featured.description}</p>
              <p className="mt-4 font-semibold text-brass">
                Featured guide in {getCategory(featured.category)?.name}
              </p>
            </div>
            <div className="flex flex-col gap-5 lg:items-end">
              <p className="text-white">
                Updated {formatDate(featured.updatedAt)} · {readingTime(featured)} min read
              </p>
              <Link href={`/blog/${featured.slug}/`} className="btn-primary">
                Read guide <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </section>
      )}

      {/* The rest */}
      <section className="px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="all-guides-heading">
        <div className="mx-auto max-w-site">
          <h2 id="all-guides-heading" className="text-display-md font-black text-ink">All guides</h2>
          {rest.length > 0 ? (
            <Reveal stagger step={60} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
              {rest.map((post) => (
                <article key={post.slug} className="card card-hover group relative flex flex-col p-5 sm:p-8 hover:bg-brand-soft">
                  <h3 className="text-xl font-black leading-tight text-ink sm:text-2xl">
                    <Link href={`/blog/${post.slug}/`} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
                      {post.seoTitle ?? post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-lg leading-relaxed text-ink">{post.description}</p>
                  <p className="mt-6 text-ink-muted">
                    {getCategory(post.category)?.name} · {readingTime(post)} min read · Updated {formatDate(post.updatedAt)}
                  </p>
                </article>
              ))}
            </Reveal>
          ) : (
            <p className="mt-6 text-ink">More guides coming soon.</p>
          )}
        </div>
      </section>
    </main>
  )
}
