// app/blog/category/[category]/page.tsx  (server component)
//
// Written for Next.js 15 (async params). On Next 14, change the `params`
// types from `Promise<{ category: string }>` to `{ category: string }` and remove `await`.

import type { Metadata } from 'next'
import { OG_IMAGE } from '../../../lib/site'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import {
  SITE_URL,
  getAllCategorySlugs,
  getCategory,
  getPostsByCategory,
  readingTime,
  formatDate,
} from '../../../lib/posts'

type Params = Promise<{ category: string }>

export function generateStaticParams() {
  return getAllCategorySlugs().map((category) => ({ category }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) return {}
  const url = `${SITE_URL}/blog/category/${category}/`
  return {
    // Bare category name — NOT `${cat.name} | mybusinessdeals`.
    //
    // app/layout.tsx declares `title: { template: "%s | mybusinessdeals" }`,
    // so Next appends the brand to whatever a page returns. Adding it here
    // too produced "Guides | mybusinessdeals | mybusinessdeals" live on
    // every one of these five pages. The template does it; the page must not.
    title: cat.name,
    description: cat.description,
    alternates: { canonical: url },
    // NOINDEX, FOLLOW — deliberate.
    //
    // These pages render 163–211 words. Five of them on a 26-page site meant
    // roughly a fifth of the domain was thin content, which drags on
    // site-wide quality assessment while ranking for nothing.
    //
    // `follow` is kept so they still pass crawl equity through to the posts.
    //
    // They are excluded from sitemap.xml by NOINDEXED_PREFIXES in
    // app/sitemap.ts. Until October 2026 this comment claimed lib/posts.ts
    // handled that; it did not, blogSitemapEntries() emitted them anyway,
    // and Search Console reported five pages "Excluded by 'noindex' tag"
    // because we were submitting URLs we had asked it to ignore.
    //
    // FLIP THIS BACK when a category has 5+ posts AND a real 300+ word
    // intro written for it — and remove the prefix from NOINDEXED_PREFIXES
    // in app/sitemap.ts in the SAME commit. Changing one without the other
    // is what caused the bug above.
    robots: { index: false, follow: true },
    openGraph: {
    images: [OG_IMAGE],
      title: `${cat.name} | mybusinessdeals`,
      description: cat.description,
      url,
      type: 'website',
    },
  }
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) notFound()

  const posts = getPostsByCategory(category)

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      <section className="bg-[#0057C2] px-6 pt-28 pb-14 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{cat.name}</span>
          </nav>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">{cat.name}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">{cat.description}</p>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <h2 className="text-lg font-black leading-tight tracking-tight text-[#1A1A2E]">{post.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A4A5E]">{post.description}</p>
                <div className="mt-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[#4A4A5E]/60">
                  <span>{formatDate(post.updatedAt)}</span>
                  <span>·</span>
                  <span>{readingTime(post)} min</span>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/blog" className="mt-10 inline-block text-sm font-bold text-[#0057C2] hover:underline">
            ← All guides
          </Link>
        </div>
      </section>
    </main>
  )
}
