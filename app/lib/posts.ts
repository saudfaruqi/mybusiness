// app/lib/posts.ts
// Zero-dependency, static-export-safe blog content layer.
// Add new posts to the POSTS array below. Everything else (routes, sitemap,
// schema, table of contents, reading time) is derived automatically.
//
// NOTE: align SITE_URL with your app/lib/site.ts if you already export it there.

export const SITE_URL = 'https://www.mybusinessdeals.co.uk'

/* ────────────────────────────────────────────────────────────────────────── */
/*  Types                                                                       */
/* ────────────────────────────────────────────────────────────────────────── */

// Inline text supports **bold** and [label](/href) — parsed in PostBody.tsx
export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'callout'; variant?: 'info' | 'tip' | 'warning'; title?: string; text: string }
  | { type: 'keyTakeaways'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'cta'; heading: string; text?: string; buttonLabel: string; href: string }
  | { type: 'divider' }

export interface FAQItem { q: string; a: string }
export interface Author { name: string; role: string; bio?: string }

export interface Post {
  slug: string
  title: string          // <h1> + <title>
  description: string     // meta description + card excerpt (aim 140–160 chars)
  category: string        // one of CATEGORIES keys
  author: Author
  publishedAt: string     // ISO — 'YYYY-MM-DD'
  updatedAt: string       // ISO — drives "last updated" + sitemap lastmod
  featured?: boolean      // shows in the featured slot on the index
  pillar?: boolean        // higher sitemap priority; larger card
  coverImage?: string     // optional /public path; omit for a typographic header
  related?: string[]      // slugs of related posts
  body: ContentBlock[]
  faqs?: FAQItem[]        // rendered + emitted as FAQPage JSON-LD
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Categories                                                                  */
/* ────────────────────────────────────────────────────────────────────────── */

export const CATEGORIES: Record<string, { name: string; description: string }> = {
  'energy-rates': {
    name: 'Energy Rates',
    description: 'Current UK business energy rates, benchmarks, and what they mean for your bills.',
  },
  'energy-contracts': {
    name: 'Energy Contracts',
    description: 'Renewals, contract end dates, notice periods, and switching supplier.',
  },
  'broker-guide': {
    name: 'Broker Guide',
    description: 'How energy brokers work, how they are paid, and how to choose one.',
  },
  'guides': {
    name: 'Guides',
    description: 'Practical guides for UK business owners on utilities and overheads.',
  },
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Authors                                                                     */
/* ────────────────────────────────────────────────────────────────────────── */
// Swap to a named expert (with real credentials) for stronger E-E-A-T on
// money topics — Google rewards a real, accountable author here.

const TEAM: Author = {
  name: 'The mybusinessdeals Energy Team',
  role: 'Independent business energy brokers',
  bio: 'The mybusinessdeals energy team benchmarks UK business gas and electricity contracts against the whole market.',
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Posts                                                                       */
/* ────────────────────────────────────────────────────────────────────────── */

const POSTS: Post[] = [
  {
    slug: 'business-energy-rates',
    title: 'Business Energy Rates 2026: What UK Businesses Are Paying Per kWh',
    description:
      'Indicative UK business energy rates for 2026 — electricity and gas per kWh, standing charges, rates by business size, and how to check if you are overpaying.',
    category: 'energy-rates',
    author: TEAM,
    publishedAt: '2026-07-28',
    updatedAt: '2026-07-28',
    featured: true,
    pillar: true,
    related: [],
    body: [
      {
        type: 'paragraph',
        text:
          'As of **July 2026**, most UK small businesses on a negotiated fixed contract are paying roughly **23–30p per kWh for electricity** and **7–9p per kWh for gas**, plus a daily standing charge. Businesses that have rolled off a fixed deal onto deemed or out-of-contract rates typically pay far more — around **33–45p for electricity** and **10–14p for gas**. Below is what those numbers mean, and how to tell where you sit.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Business energy has no Ofgem price cap — the domestic cap does not apply to commercial contracts.',
          'The single biggest overpayment is rolling onto deemed / out-of-contract rates when a fixed deal ends.',
          'Your exact rate depends on meter type, region, consumption, contract length and the wholesale price on the day you fix.',
          'On the same meter, the gap between the best and worst deal on the market is often 30–50%.',
          'A benchmark against the whole market — with the broker commission shown in writing — is the only way to know if your rate is fair.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How much does business energy cost in 2026?',
      },
      {
        type: 'paragraph',
        text:
          'The table below shows **indicative** unit-rate ranges for UK business energy as of July 2026. These are market ranges to benchmark against — not a quote. Your actual rate is set when you fix a contract and depends on the factors listed further down.',
      },
      {
        type: 'table',
        caption: 'Indicative UK business energy unit rates, July 2026. Ranges only — not a quote.',
        headers: ['', 'Negotiated fixed', 'Out-of-contract / deemed'],
        rows: [
          ['Electricity (per kWh)', '23–30p', '33–45p'],
          ['Gas (per kWh)', '7–9p', '10–14p'],
          ['Electricity standing charge (per day)', '40–60p', '55–80p'],
          ['Gas standing charge (per day)', '30–50p', '45–70p'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The 60-second bill test',
        text:
          'Pull your latest bill and look for the words **"deemed"**, **"variable"**, **"rollover"** or **"out of contract"**. If any of them appear, you are almost certainly on the most expensive rate your supplier offers — and a benchmark will very likely beat it.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Business electricity rates per kWh',
      },
      {
        type: 'paragraph',
        text:
          'Business electricity is priced in two parts: a **unit rate** (pence per kWh you use) and a **standing charge** (a fixed daily cost to keep the supply connected). In 2026, a typical small business fixing a new contract is seeing electricity unit rates in the **23–30p** range, with the exact figure driven mostly by consumption, region and contract length.',
      },
      {
        type: 'paragraph',
        text:
          'The number that catches businesses out is the out-of-contract rate. When a fixed deal ends and nothing new is agreed, suppliers move you onto **deemed** rates that commonly sit at **33–45p per kWh** — often 40–80% above what the same business could fix today.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Business gas rates per kWh',
      },
      {
        type: 'paragraph',
        text:
          'Business gas is cheaper per unit than electricity. In 2026, negotiated fixed gas rates are broadly **7–9p per kWh**, with a daily standing charge on top. Deemed and out-of-contract gas commonly runs **10–14p per kWh**. Gas standing charges are usually lower than electricity, but rise sharply on out-of-contract terms.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What about standing charges?',
      },
      {
        type: 'paragraph',
        text:
          'The standing charge is the part of the bill you pay even if you use nothing. It covers the cost of maintaining your connection to the network and varies by **region** (your local distribution network sets part of it) and **meter type**. A low headline unit rate paired with a high standing charge can work out more expensive overall than it first looks — always compare the two together, not the unit rate alone.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Business energy rates by business size',
      },
      {
        type: 'paragraph',
        text:
          'Larger consumers generally secure lower unit rates, because suppliers spread fixed costs over more usage. The bands below are indicative fixed electricity ranges for July 2026.',
      },
      {
        type: 'table',
        caption: 'Indicative fixed business electricity unit rates by annual consumption, July 2026.',
        headers: ['Business size', 'Approx. annual usage', 'Indicative fixed rate'],
        rows: [
          ['Micro', 'Up to ~15,000 kWh', '26–31p per kWh'],
          ['Small', '~15,000–30,000 kWh', '24–29p per kWh'],
          ['Medium', '~30,000–100,000 kWh', '23–27p per kWh'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Why business energy has no price cap',
      },
      {
        type: 'paragraph',
        text:
          "Ofgem's energy price cap applies to **domestic** customers only. Business energy contracts are not capped — the rate you pay is whatever your contract says, or, if you have no contract, the deemed rate your supplier chooses. That is exactly why letting a fixed deal lapse is so costly for a business: there is no safety net catching the price on the way up.",
      },
      {
        type: 'heading',
        level: 2,
        text: 'Deemed and out-of-contract rates: the expensive default',
      },
      {
        type: 'paragraph',
        text:
          'If your fixed contract ends and you do nothing, you fall onto one of these:',
      },
      {
        type: 'list',
        items: [
          '**Deemed rates** — the tariff you are placed on with no contract at all (for example after moving into new premises). Typically the most expensive rates a supplier offers.',
          '**Out-of-contract / rollover rates** — where your old fixed deal expired and you were moved onto a default variable rate.',
          '**Variable rates** — rates that move with the market, with no fixed price certainty.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'All three usually cost more than a negotiated fix. Getting off them is the fastest saving available to most businesses — and it is often possible to renegotiate with your **existing** supplier rather than switching away.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What actually determines your rate',
      },
      {
        type: 'list',
        items: [
          '**Consumption** — higher, steadier usage generally earns lower unit rates.',
          '**Contract length** — longer fixes can smooth out price spikes, shorter ones give flexibility.',
          '**Region and meter type** — your distribution network and meter class affect both unit rate and standing charge.',
          '**Wholesale price on the day you fix** — business rates track the market, so timing matters.',
          '**Your credit profile and payment method** — these can affect the price a supplier offers.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to get a better business energy rate',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Find your **contract end date** — you can usually secure a new deal months in advance, before you drift onto deemed rates.',
          'Benchmark your current rate against the **whole market**, not a single supplier or one comparison site.',
          'Compare the **unit rate and standing charge together**, plus any contract terms.',
          'Renew early. The worst outcome is doing nothing and rolling onto out-of-contract rates.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'The ranges above are compiled from published UK market data (including Ofgem and DESNZ figures and independent market trackers) and our own view of live supplier pricing. They are indicative market ranges for benchmarking, not live quotes, and are reviewed monthly. Last updated July 2026.',
      },
      {
        type: 'cta',
        heading: 'See what your rate should be',
        text: 'Send us your latest bill and we will benchmark it against 30+ suppliers — and show you our commission in writing before anything is signed. Whether or not you switch through us, you will know exactly what the market is paying.',
        buttonLabel: 'Get my free benchmark review',
        href: '/energy/',
      },
    ],
    faqs: [
      {
        q: 'What is a good business electricity rate in 2026?',
        a: 'As of July 2026, a competitive fixed business electricity rate is broadly in the 23–30p per kWh range for a small business, plus a daily standing charge. Larger consumers typically secure the lower end. If you are paying above this — or you are on a deemed or out-of-contract rate — you are likely overpaying.',
      },
      {
        q: 'Why is my business energy so expensive?',
        a: 'The most common reason is that a fixed contract has ended and you have rolled onto deemed or out-of-contract rates, which are usually the most expensive a supplier offers. Business energy also has no Ofgem price cap, so there is no ceiling on what you can be charged without a contract in place.',
      },
      {
        q: 'Is business energy covered by the Ofgem price cap?',
        a: 'No. The Ofgem price cap applies only to domestic customers. Business energy contracts are not capped, which is why letting a fixed deal lapse onto deemed rates can be so costly.',
      },
      {
        q: 'Can I switch business energy supplier mid-contract?',
        a: 'Generally you cannot switch until your current fixed contract is near its end, but you can usually agree a new deal in advance to start when your current one ends. If you are already out of contract, you can move at any time.',
      },
      {
        q: 'How often do business energy rates change?',
        a: 'Business energy rates track the wholesale market and can move daily. That is why the rate you are quoted depends on the day you fix, and why benchmarking close to your renewal date matters.',
      },
    ],
  },
]

/* ────────────────────────────────────────────────────────────────────────── */
/*  Helpers (derived — do not edit)                                             */
/* ────────────────────────────────────────────────────────────────────────── */

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function getAllPosts(): Post[] {
  return [...POSTS].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  )
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug)
}

export function getAllPostSlugs(): string[] {
  return POSTS.map((p) => p.slug)
}

export function getFeaturedPost(): Post | undefined {
  return getAllPosts().find((p) => p.featured) ?? getAllPosts()[0]
}

export function getCategory(slug: string) {
  return CATEGORIES[slug]
}

export function getAllCategorySlugs(): string[] {
  return Object.keys(CATEGORIES).filter((c) => getPostsByCategory(c).length > 0)
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return getAllPosts().filter((p) => p.category === categorySlug)
}

export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const explicit = (post.related ?? [])
    .map((s) => getPostBySlug(s))
    .filter((p): p is Post => Boolean(p) && p!.slug !== post.slug)

  if (explicit.length >= limit) return explicit.slice(0, limit)

  const sameCategory = getPostsByCategory(post.category).filter(
    (p) => p.slug !== post.slug && !explicit.some((e) => e.slug === p.slug),
  )
  return [...explicit, ...sameCategory].slice(0, limit)
}

/** Level-2 headings for the on-page table of contents. IDs match PostBody. */
export function getHeadings(post: Post): { id: string; text: string }[] {
  return post.body
    .filter(
      (b): b is Extract<ContentBlock, { type: 'heading' }> =>
        b.type === 'heading' && b.level === 2,
    )
    .map((b) => ({ id: slugify(b.text), text: b.text }))
}

export function readingTime(post: Post): number {
  const text = post.body
    .map((b) => {
      switch (b.type) {
        case 'paragraph':
        case 'quote':
          return b.text
        case 'heading':
          return b.text
        case 'list':
        case 'keyTakeaways':
          return b.items.join(' ')
        case 'callout':
          return `${b.title ?? ''} ${b.text}`
        case 'cta':
          return `${b.heading} ${b.text ?? ''}`
        case 'table':
          return `${b.headers.join(' ')} ${b.rows.map((r) => r.join(' ')).join(' ')}`
        default:
          return ''
      }
    })
    .join(' ')
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/** Spread the result into your app/sitemap.ts pages array. */
export function blogSitemapEntries(baseUrl: string = SITE_URL) {
  const posts = getAllPosts()
  const latest = posts.reduce(
    (acc, p) => (new Date(p.updatedAt) > acc ? new Date(p.updatedAt) : acc),
    new Date(0),
  )
  return [
    {
      url: `${baseUrl}/blog/`,
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...posts.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}/`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: p.pillar ? 0.9 : 0.7,
    })),
    ...getAllCategorySlugs().map((c) => ({
      url: `${baseUrl}/blog/category/${c}/`,
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
  ]
}