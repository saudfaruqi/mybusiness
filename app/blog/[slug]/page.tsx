// app/blog/[slug]/page.tsx  (server component)
//
// Written for Next.js 15 (async params). On Next 14, change the two `params`
// types from `Promise<{ slug: string }>` to `{ slug: string }` and remove `await`.

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ChevronRight } from 'lucide-react'
import PostBody from '../../../components/blog/PostBody'
import {
  SITE_URL,
  getAllPostSlugs,
  getPostBySlug,
  getCategory,
  getHeadings,
  getRelatedPosts,
  readingTime,
  formatDate,
} from '../../lib/posts'

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  const url = `${SITE_URL}/blog/${post.slug}/`
  return {
    title: `${post.title} | mybusinessdeals`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      ...(post.coverImage ? { images: [{ url: `${SITE_URL}${post.coverImage}` }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  }
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const category = getCategory(post.category)
  const headings = getHeadings(post)
  const related = getRelatedPosts(post)
  const url = `${SITE_URL}/blog/${post.slug}/`

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { '@type': 'Organization', name: post.author.name, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'mybusinessdeals',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(post.coverImage ? { image: `${SITE_URL}${post.coverImage}` } : {}),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog/` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  }

  const faqSchema =
    post.faqs && post.faqs.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}

      {/* Header */}
      <header className="bg-[#0057C2] px-6 pt-28 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-3xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={12} />
            <Link href="/blog/" className="hover:text-white">Blog</Link>
            <ChevronRight size={12} />
            <span className="text-white/80">{category?.name}</span>
          </nav>

          <Link
            href={`/blog/category/${post.category}/`}
            className="inline-block rounded-full bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white transition-colors hover:bg-white/20"
          >
            {category?.name}
          </Link>

          <h1 className="mt-4 text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/80">{post.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[11px] font-bold uppercase tracking-widest text-white/50">
            <span>{post.author.name}</span>
            <span>·</span>
            <span>Updated {formatDate(post.updatedAt)}</span>
            <span>·</span>
            <span>{readingTime(post)} min read</span>
          </div>
        </div>
      </header>

      {/* Body */}
      <article className="px-6 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Table of contents */}
          {headings.length > 2 && (
            <nav aria-label="On this page" className="mb-10 rounded-2xl border border-[#E8E8E5] bg-white p-6">
              <p className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]">On this page</p>
              <ul className="space-y-2">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-sm text-[#0057C2] hover:underline">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <PostBody blocks={post.body} />

          {/* FAQ */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-14">
              <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1A1A2E] sm:text-3xl">
                Frequently asked questions
              </h2>
              <div className="space-y-4">
                {post.faqs.map((f, i) => (
                  <details key={i} className="group rounded-2xl border border-[#E8E8E5] bg-white p-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#1A1A2E]">
                      {f.q}
                      <span className="text-[#0057C2] transition-transform duration-200 group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 text-sm leading-[1.7] text-[#4A4A5E]">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Author */}
          <div className="mt-14 rounded-2xl border-l-4 border-[#0057C2] bg-white p-6">
            <p className="text-sm font-black text-[#1A1A2E]">{post.author.name}</p>
            <p className="text-xs font-bold uppercase tracking-wide text-[#0057C2]">{post.author.role}</p>
            {post.author.bio && <p className="mt-3 text-sm leading-relaxed text-[#4A4A5E]">{post.author.bio}</p>}
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-[#E8E8E5] bg-white px-6 py-14">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-2xl font-black tracking-tight text-[#1A1A2E]">Keep reading</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}/`}
                  className="group flex flex-col rounded-2xl border-b-4 border-[#0057C2] bg-[#F5F5F2] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="mb-3 text-[10px] font-black uppercase tracking-widest text-[#0057C2]">
                    {getCategory(r.category)?.name}
                  </span>
                  <h3 className="text-base font-black leading-tight text-[#1A1A2E]">{r.title}</h3>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0057C2]">
                    Read <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}