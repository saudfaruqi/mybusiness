// app/blog/category/[category]/page.tsx  (server component)
//
// REDESIGN (6 Nov 2026): plain brand hero, visible breadcrumbs that match
// the BreadcrumbList JSON-LD (added here; the page had none), text tiles.
//
// Written for Next.js 15 (async params). On Next 14, change the `params`
// types from `Promise<{ category: string }>` to `{ category: string }` and remove `await`.

import type { Metadata } from 'next'
import { OG_IMAGE } from '../../../lib/site'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../../../components/ui/Breadcrumbs'
import Reveal from '../../../../components/ui/Reveal'
import { breadcrumbSchema } from '../../../lib/schema'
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
  const others = getAllCategorySlugs().filter((s) => s !== category)

  // One trail drives both the visible breadcrumb and the JSON-LD.
  const trail: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: cat.name, path: `/blog/category/${category}/` },
  ]

  return (
    <main className="min-h-svh bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(trail)) }} />

      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="category-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={trail} className="mb-8" />
          <h1 id="category-heading" className="max-w-4xl text-display-xl font-black">{cat.name}</h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-white">{cat.description}</p>
          <Reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/blog/" className="btn-primary">
              Browse all guides <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/contact/" className="btn-ghost-light">
              Talk to an advisor
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-label={`${cat.name} guides`}>
        <div className="mx-auto max-w-site">
          <Reveal stagger step={60} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <article key={post.slug} className="card card-hover group relative flex flex-col p-5 sm:p-8 hover:bg-brand-soft">
                <h2 className="text-xl font-black leading-tight text-ink sm:text-2xl">
                  <Link href={`/blog/${post.slug}/`} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
                    {/* Short title keeps the card heading to two lines; the full title is the guide's H1. */}
                    {post.seoTitle ?? post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-ink">{post.description}</p>
                <p className="mt-6 text-ink-muted">
                  Updated {formatDate(post.updatedAt)} · {readingTime(post)} min read
                </p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Other categories: split, a plain list with each category's own description */}
      <nav aria-labelledby="other-categories-heading" className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-16">
          <Reveal>
            <h2 id="other-categories-heading" className="text-display-md font-black text-ink">More guide topics</h2>
            <Link href="/blog/" className="link-arrow mt-6 min-h-[44px]">
              <ArrowLeft size={16} aria-hidden="true" /> All guides
            </Link>
          </Reveal>
          {others.length > 0 && (
            <Reveal stagger step={60} as="ul" className="space-y-8">
              {others.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/blog/category/${slug}/`}
                    className="inline-flex min-h-[44px] items-center text-2xl font-black text-brand hover:text-brand-dark"
                  >
                    {getCategory(slug)?.name}
                  </Link>
                  <p className="mt-1 max-w-[65ch] text-lg leading-relaxed text-ink">{getCategory(slug)?.description}</p>
                </li>
              ))}
            </Reveal>
          )}
        </div>
      </nav>
    </main>
  )
}
