// app/blog/[slug]/page.tsx  (server component)
//
// Written for Next.js 15 (async params). On Next 14, change the two `params`
// types from `Promise<{ slug: string }>` to `{ slug: string }` and remove `await`.
//
// REDESIGN (6 Nov 2026): brand hero with byline (author, updated date,
// reading time), a ~68ch reading column, and a sticky table of contents in
// a left rail on desktop (collapsible above the body on mobile). Breadcrumb
// JSON-LD now goes through breadcrumbSchema() so Home resolves to the
// canonical https://www.mybusinessdeals.co.uk/ (it previously had no
// trailing slash), and the visible trail renders the same array.

import type { Metadata } from 'next'
import { OG_IMAGE } from '../../lib/site'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Plus, ListOrdered, UserRound } from 'lucide-react'
import Breadcrumbs, { type Crumb } from '../../../components/ui/Breadcrumbs'
import Reveal from '../../../components/ui/Reveal'
import { breadcrumbSchema as buildBreadcrumbSchema } from '../../lib/schema'
import PostBody from '../../../components/blog/PostBody'
import RelatedLinks from '../../../components/RelatedLinks'
import { relatedFor } from '../../lib/internal-links'
import {
  SITE_URL,
  getAllPostSlugs,
  getPostBySlug,
  getCategory,
  getHeadings,
  getRelatedPosts,
  readingTime,
  formatDate,
  countWords,
  slugify,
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
    // Plain title strings run through the root layout's "%s | mybusinessdeals"
    // template — do not append the suffix here or it renders twice.
    // seoTitle (when set) is the short form for Google; the page's H1 keeps
    // the full headline.
    title: post.seoTitle ?? post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: post.coverImage ? [{ url: `${SITE_URL}${post.coverImage}` }] : [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle ?? post.title,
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
  // Cross-type links: guarantees every post reaches a money page and connects
  // the flat blog into the new trade cluster. See lib/internal-links.ts.
  const crossLinks = relatedFor('post', post.slug)
  const url = `${SITE_URL}/blog/${post.slug}/`

  // Article schema.
  //
  // Authorship is attributed to the organisation rather than a named person.
  // `@id` points at the Organization entity defined in schema.ts, so the
  // author and publisher resolve to the same node instead of duplicating it.
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: 'en-GB',
    wordCount: countWords(post),
    author: { '@id': `${SITE_URL}/#organization` },
    // Regulated content (insurance) names its FCA-authorised reviewer.
    ...(post.reviewedBy
      ? {
          reviewedBy: {
            '@type': 'Organization',
            name: post.reviewedBy.name,
            ...(post.reviewedBy.identifier ? { identifier: post.reviewedBy.identifier } : {}),
          },
        }
      : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
    isPartOf: { '@id': `${SITE_URL}/#website` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    ...(post.coverImage ? { image: `${SITE_URL}${post.coverImage}` } : {}),
  }

  // HowTo schema for procedural guides. Only emitted where the post declares
  // steps, and those steps mirror the numbered H2s rendered on the page.
  const howToSchema = post.howTo
    ? {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: post.title,
        description: post.description,
        ...(post.howTo.totalTime ? { totalTime: post.howTo.totalTime } : {}),
        // The anchor must resolve to a heading that actually exists on the
        // page. PostBody gives every H2 an id of slugify(headingText), and
        // the rendered headings read "Step 1: Find your contract end date",
        // so the id is rebuilt the same way here. A HowToStep pointing at a
        // non-existent fragment is a broken reference in structured data.
        step: post.howTo.steps.map((st, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: st.name,
          text: st.text,
          url: `${url}#${slugify(`Step ${i + 1}: ${st.name}`)}`,
        })),
      }
    : null

  // One trail drives both the visible breadcrumb and the JSON-LD.
  const trail: Crumb[] = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog/' },
    { name: post.title, path: `/blog/${post.slug}/` },
  ]
  const breadcrumbSchema = buildBreadcrumbSchema(trail)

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
    <main className="min-h-svh bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      {howToSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      )}

      {/* Hero */}
      <header className="bg-brand text-white pt-[68px] lg:pt-[80px]">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <Breadcrumbs trail={trail} className="mb-8" />

          {/* Headlines here run 40 to 90 characters, so the article H1 uses
              display-md to stay near two lines. The text itself is unchanged. */}
          <h1 className="text-[clamp(1.75rem,4.6vw,4.25rem)] font-black leading-[1.04] tracking-[-0.03em]">{post.title}</h1>
          <p className="mt-6 max-w-[65ch] text-xl leading-relaxed text-white">{post.description}</p>

          {/* Byline */}
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brass text-ink" aria-hidden="true">
                <UserRound size={20} />
              </span>
              <div className="leading-tight">
                <p className="font-bold text-white">{post.author.name}</p>
                <p className="mt-1 text-sm text-white">{post.author.role}</p>
              </div>
            </div>
            <p className="text-white">
              Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
              <span aria-hidden="true" className="mx-2">·</span>
              {readingTime(post)} min read
              {category && (
                <>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <Link href={`/blog/category/${post.category}/`} className="font-semibold text-white underline underline-offset-4 hover:text-brass">
                    {category.name}
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="bg-white px-5 sm:px-8 py-14 lg:py-20">
        <div
          className={`mx-auto grid gap-10 ${
            headings.length > 2
              ? 'max-w-site lg:grid-cols-[15rem_minmax(0,44rem)] lg:justify-center lg:gap-16 xl:gap-24'
              : 'max-w-[44rem]'
          }`}
        >
          {/* Table of contents: sticky rail on desktop, collapsible on mobile */}
          {headings.length > 2 && (
            <aside>
              <details className="group rounded-3xl bg-paper lg:hidden">
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 font-bold text-ink [&::-webkit-details-marker]:hidden">
                  <span className="inline-flex items-center gap-2">
                    <ListOrdered size={18} aria-hidden="true" className="text-brand" /> On this page
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand transition-transform duration-300 group-open:rotate-45">
                    <Plus size={16} aria-hidden="true" />
                  </span>
                </summary>
                <nav aria-label="On this page" className="px-5 pb-4">
                  <ol className="space-y-1">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a href={`#${h.id}`} className="block py-2 text-[15px] leading-snug text-ink hover:text-brand">
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>

              <nav aria-label="Table of contents" className="hidden rounded-3xl bg-paper p-6 lg:sticky lg:top-28 lg:block">
                <p className="mb-3 font-black text-ink">On this page</p>
                <ol className="space-y-0.5">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a
                        href={`#${h.id}`}
                        className="-mx-3 block rounded-xl px-3 py-2 text-sm leading-snug text-ink transition-colors hover:bg-white hover:text-brand"
                      >
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
                <Link href="/contact/" className="btn-blue mt-6 w-full text-sm">
                  Talk to an advisor
                </Link>
              </nav>
            </aside>
          )}

          <article className="min-w-0">
            <PostBody blocks={post.body} />

            {/* FAQ */}
            {post.faqs && post.faqs.length > 0 && (
              <section className="mt-16" aria-labelledby="post-faq-heading">
                <h2 id="post-faq-heading" className="mb-6 text-display-md font-black text-ink">
                  Frequently asked questions
                </h2>
                <Reveal stagger step={60} className="space-y-3">
                  {post.faqs.map((f, i) => (
                    <details key={i} className="group rounded-3xl bg-paper">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                        {f.q}
                        {/* Plus drawn in CSS, not an icon or a glyph, so the FAQ list does not read as icon cards */}
                        <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    <span className="relative block h-4 w-4 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-current before:content-[''] after:absolute after:left-1/2 after:top-0 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-current after:content-['']" />
                  </span>
                      </summary>
                      <p className="px-5 pb-6 sm:px-6 text-[17px] leading-relaxed text-ink">{f.a}</p>
                    </details>
                  ))}
                </Reveal>
              </section>
            )}

            {/* About this guide */}
            <aside className="-mx-5 mt-16 bg-brand-soft px-5 py-8 sm:mx-0 sm:rounded-3xl sm:p-8" aria-labelledby="about-guide-heading">
              <h2 id="about-guide-heading" className="text-xl font-black text-ink">About this guide</h2>
              <p className="mt-3 font-bold text-ink">
                {post.author.name}
                <span className="font-normal text-ink-muted">, {post.author.role}</span>
              </p>
              {post.author.bio && <p className="mt-3 leading-relaxed text-ink">{post.author.bio}</p>}
              {/* Visible reviewer statement. Schema must never claim a review
                  that the reader cannot see on the page. */}
              {post.reviewedBy && (
                <p className="mt-5 text-sm leading-relaxed text-ink">
                  <span className="font-bold">Reviewed by {post.reviewedBy.name}</span>
                  {post.reviewedBy.identifier ? ` (${post.reviewedBy.identifier})` : ''}
                  {post.reviewedBy.note ? `. ${post.reviewedBy.note}` : ''}
                </p>
              )}
            </aside>
          </article>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="keep-reading-heading">
          <div className="mx-auto max-w-site">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="keep-reading-heading" className="text-display-lg font-black text-ink">Keep reading</h2>
              <Link href="/blog/" className="link-arrow shrink-0">
                All guides <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <Reveal stagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
              {related.map((r) => (
                <article key={r.slug} className="card card-hover group relative flex flex-col p-6 sm:p-7 hover:bg-brand-soft">
                  <h3 className="flex-1 text-xl font-black leading-snug text-ink">
                    <Link href={`/blog/${r.slug}/`} className="after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none">
                      {r.seoTitle ?? r.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-ink-muted">{getCategory(r.category)?.name}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-bold text-brand">
                    Read <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </article>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      <RelatedLinks links={crossLinks} heading="Compare your costs" />
    </main>
  )
}
