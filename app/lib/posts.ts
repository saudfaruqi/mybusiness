// app/lib/posts.ts
// Zero-dependency, static-export-safe blog content layer.
// Add new posts to the POSTS array below. Everything else (routes, sitemap,
// schema, table of contents, reading time) is derived automatically.
//
// SITE_URL comes from lib/site.ts so the two can never drift apart.

import { SITE } from './site'
export const SITE_URL = SITE.url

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
  title: string
  /**
   * Short title for Google and social cards (<title>, og/twitter title).
   * Keep to 42 characters or fewer: the layout appends " | mybusinessdeals"
   * (18 chars) and Google cuts titles off at roughly 60. The full `title`
   * is still used as the on-page H1.
   */
  seoTitle?: string
  description: string
  category: string
  author: Author
  publishedAt: string
  updatedAt: string
  featured?: boolean
  pillar?: boolean
  coverImage?: string
  related?: string[]
  body: ContentBlock[]
  faqs?: FAQItem[]
  /** Expert reviewer for regulated (e.g. insurance) content — emitted as schema.org reviewedBy. */
  reviewedBy?: {
    name: string
    url?: string
    firn?: string            // FCA Firm Reference Number
    [key: string]: string | undefined
  },
    howTo?: {
    name?: string
    steps: Array<{ name: string; text: string; [k: string]: unknown }>
    [k: string]: unknown
  }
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
  'insurance': {
    name: 'Insurance',
    description: 'Cover types, legal requirements, and how business insurance premiums are priced.',
  },
  'waste': {
    name: 'Waste',
    description: 'Commercial waste rules, recycling requirements and collection costs for UK businesses.',
  },
  'broadband': {
    name: 'Broadband',
    description: 'Business broadband, leased lines, phone lines and the digital switchover.',
  },
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Authors                                                                     */
/* ────────────────────────────────────────────────────────────────────────── */
// Swap to a named expert (with real credentials) for stronger E-E-A-T on
// money topics — Google rewards a real, accountable author here.

import { TEAM } from './post-authors'
import { NEW_POSTS } from './guides'

/* ────────────────────────────────────────────────────────────────────────── */
/*  Posts                                                                       */
/* ────────────────────────────────────────────────────────────────────────── */

const BASE_POSTS: Post[] = [
  {
    slug: 'business-energy-rates',
    title: 'Business Energy Rates 2026: What UK Businesses Are Paying Per kWh',
    seoTitle: 'Business Energy Rates 2026: Prices per kWh',
    description:
      'Indicative UK business energy rates for 2026 — electricity and gas per kWh, standing charges, rates by business size, and how to check if you are overpaying.',
    category: 'energy-rates',
    author: TEAM,
    publishedAt: '2026-07-28',
    updatedAt: '2026-07-28',
    featured: true,
    pillar: true,
    related: ['when-can-you-switch-business-energy-supplier', 'how-business-utility-brokers-get-paid'],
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
          'A benchmark against the whole market is the only way to know if your rate is fair.',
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
        text: 'Send us your latest bill and we will benchmark it against 30+ suppliers. Whether or not you switch through us, you will know exactly what the market is paying.',
        buttonLabel: 'Get my free benchmark review',
        href: '/energy',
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
  {
    slug: 'when-can-you-switch-business-energy-supplier',
    title: 'When Can You Switch Business Energy Supplier? Contract End Dates Explained',
    seoTitle: 'When Can You Switch Business Energy?',
    description:
      'How far in advance you can switch business energy supplier, what your notice period means, and what happens if you miss your renewal window.',
    category: 'energy-contracts',
    author: TEAM,
    publishedAt: '2026-08-10',
    updatedAt: '2026-08-10',
    featured: false,
    pillar: true,
    related: ['business-energy-rates', 'how-business-utility-brokers-get-paid'],
    body: [
      {
        type: 'paragraph',
        text:
          'You can usually start comparing and agree a new business energy contract **up to six months before your current one ends**, without paying any early termination charge. Missing that window is what pushes most businesses onto deemed or out-of-contract rates — the most expensive tariffs a supplier offers. Here is how the timeline actually works.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Ofgem guidance allows business customers to switch from up to 6 months before contract end, without an early exit fee.',
          'Most suppliers require 30–90 days notice if you plan to leave rather than renew — check your specific contract.',
          'Missing your notice window usually means an automatic rollover onto a new fixed term, or a move to deemed rates.',
          'Your contract end date is on your bill or renewal letter — if you cannot find it, your current supplier can confirm it.',
          'Agreeing a new deal in advance locks tomorrow\'s contract at today\'s terms, protecting you from a last-minute price spike.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'The switching timeline',
      },
      {
        type: 'table',
        caption: 'Typical business energy switching timeline',
        headers: ['Time before contract ends', 'What you can do'],
        rows: [
          ['6 months', 'Start comparing the market; earliest point most suppliers will quote'],
          ['3 months', 'Sensible point to lock a new deal if rates look favourable'],
          ['30–90 days', 'Notice period deadline for most contracts — check yours specifically'],
          ['0 days (contract ends)', 'Automatic rollover to deemed/out-of-contract rates if nothing is agreed'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'What is a notice period, and why does it matter?',
      },
      {
        type: 'paragraph',
        text:
          'Most business energy contracts include a notice period — a window, commonly 30 to 90 days before the contract ends, during which you must tell your current supplier if you intend to leave. Miss it, and many contracts automatically roll you onto a new fixed term at whatever rate the supplier sets, or onto a variable/deemed rate. Either way, you lose the leverage of comparing the market on your terms.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Check your contract, not just your bill',
        text:
          'Your notice period is set out in your original contract terms, not necessarily on your bill. If you cannot locate it, your supplier is obliged to tell you when you ask — do this as soon as you start thinking about switching, not at the deadline.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What happens if you do nothing',
      },
      {
        type: 'list',
        items: [
          '**Automatic rollover** — some suppliers roll you onto a new fixed contract at a rate set by them, not negotiated.',
          '**Deemed rates** — if there is no rollover clause, you default to the supplier\'s deemed rate, typically the most expensive tariff they offer.',
          '**Out-of-contract rates** — similar to deemed, applied when a fixed term simply lapses with no new agreement in place.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'None of these outcomes are illegal or unusual — they are standard contract mechanics. But they are almost always worse for you financially than agreeing a new deal in advance, which is why tracking your end date matters more in energy than in most other business costs.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to find your contract end date',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Check your most recent bill — many suppliers print the contract end date on it.',
          'Check your original welcome letter or contract confirmation email from when you signed up.',
          'Call your current supplier and ask directly — they are required to tell you.',
          'If you use a broker, ask them to confirm it and flag the date to you in advance.',
        ],
      },
      {
        type: 'cta',
        heading: 'Know your renewal date, on time',
        text: 'Send us your latest bill and we will confirm your contract end date, benchmark your rate against 30+ suppliers, and flag your renewal window in good time.',
        buttonLabel: 'Get my free benchmark review',
        href: '/energy',
      },
    ],
    faqs: [
      {
        q: 'How far in advance can I switch business energy supplier?',
        a: 'Typically up to 6 months before your current contract ends, without incurring an early termination charge. Some suppliers allow quotes further out, but 6 months is the widely used industry benchmark.',
      },
      {
        q: 'What happens if I miss my notice period?',
        a: 'Depending on your contract, you will either be automatically rolled onto a new fixed term at the supplier\'s rate, or moved onto deemed/out-of-contract rates once the old contract lapses. Both are usually more expensive than a rate you negotiate in advance.',
      },
      {
        q: 'Can I switch supplier if I am already out of contract?',
        a: 'Yes. If you are already on deemed or out-of-contract rates with no fixed term in place, you can switch or agree a new deal at any time — there is no notice period to wait out.',
      },
      {
        q: 'Does switching supplier cause a supply interruption?',
        a: 'No. Switching business energy supplier is a change of who bills you for the same gas or electricity through the same physical connection — your supply is not interrupted during the switch.',
      },
    ],
  },
  {
    slug: 'business-insurance-guide',
    title: 'Business Insurance in the UK: Cover, Cost and Claims Explained',
    seoTitle: 'Business Insurance UK: Cover and Cost',
    description:
      'A practical guide to UK business insurance — which covers are legally required, how premiums are priced, and what actually affects a claim.',
    category: 'insurance',
    author: TEAM,
    publishedAt: '2026-08-17',
    updatedAt: '2026-08-17',
    featured: false,
    pillar: true,
    related: [],
    body: [
      {
        type: 'paragraph',
        text:
          'Most UK businesses need at least one type of insurance by law, and most commercial contracts require more than the legal minimum. This guide covers the three covers that come up most often — **employers\' liability**, **public liability** and **professional indemnity** — what drives their cost, and what actually happens when you claim.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Employers\' liability insurance is a legal requirement for almost any business with staff — you can be fined per day without it.',
          'Public liability is not legally required but is expected by most landlords, clients and commercial contracts.',
          'Premiums are driven by trade classification, claims history, turnover and headcount — not just cover limit.',
          'Under-declaring your turnover or activities to lower your premium can result in a claim being reduced or refused.',
          'Renewal is the natural time to re-benchmark, but a mid-term review is worth it after any major change to the business.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Which covers are legally required?',
      },
      {
        type: 'table',
        caption: 'Common UK business insurance covers',
        headers: ['Cover', 'Legally required?', 'Typical trigger'],
        rows: [
          ['Employers\' liability', 'Yes, for most businesses with staff', 'Employee injury or illness caused by work'],
          ['Public liability', 'No, but often required by contract', 'Member of the public injured, or property damaged'],
          ['Professional indemnity', 'No, but often required by regulator/client', 'Claim of professional negligence or bad advice'],
          ['Product liability', 'No, but often required by contract', 'Injury or damage caused by a product you made or sold'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How premiums are actually priced',
      },
      {
        type: 'paragraph',
        text:
          'Insurers price on your **trade classification** (what your business actually does), your **claims history**, **turnover**, **number of employees**, and the **cover limit and excess** you choose. Two businesses in the same sector can see very different premiums if one has a clean claims record and an accurate trade description and the other does not.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Accuracy beats a lower quoted number',
        text:
          'Under-declaring your turnover or activities to get a cheaper quote is one of the most common reasons a claim is later reduced or refused. Insurers verify the details you gave at the point of a claim, not just at renewal — get the numbers right upfront.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Choosing your cover limit',
      },
      {
        type: 'paragraph',
        text:
          'Liability policies are sold with a limit per claim — commonly £1 million, £2 million, £5 million or £10 million. Many commercial contracts specify a minimum limit before a client will engage you, so check your contracts before assuming a lower limit will do. Buying far more cover than your contracts require or your realistic risk justifies is one of the most common ways businesses overpay.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'When to review your policy',
      },
      {
        type: 'list',
        items: [
          '**At renewal** — the natural point to re-benchmark against the market.',
          '**After a change in turnover or headcount** — your existing limits and premium may no longer reflect your actual risk.',
          '**After moving premises or changing activities** — an outdated policy can leave gaps exactly where you need cover.',
          '**After a claim** — worth checking whether your premium and terms still make sense once your claims history has changed.',
        ],
      },
      {
        type: 'cta',
        heading: 'See if your business insurance is competitive',
        text: 'Send us your renewal documents and we will benchmark your cover against the whole market — same cover, or better, for less.',
        buttonLabel: 'Compare business insurance',
        href: '/insurance',
      },
    ],
    faqs: [
      {
        q: 'Is business insurance a legal requirement in the UK?',
        a: 'Employers\' liability insurance is a legal requirement for almost any business with staff, with fines for each day you trade without it. Public liability and professional indemnity are not general legal requirements, but are frequently required by landlords, clients or professional regulators.',
      },
      {
        q: 'What is the difference between public liability and employers\' liability?',
        a: 'Employers\' liability covers claims from your own staff for injury or illness caused by their work. Public liability covers claims from members of the public or other businesses for injury or property damage caused by your business activities.',
      },
      {
        q: 'Why did my business insurance premium go up at renewal?',
        a: 'Common reasons include a claim in the past year, an increase in turnover or headcount, a change in your trade activities, or a general market-wide rate increase in your sector. Re-benchmarking at renewal is the way to check whether the increase is fair.',
      },
      {
        q: 'Does a low premium mean worse cover?',
        a: 'Not necessarily — but it is worth checking the cover limit, excess, and any exclusions alongside the price, not just the premium in isolation. The cheapest policy on paper can work out more expensive if a claim falls into a gap in cover.',
      },
    ],
  },
  {
    slug: 'how-business-utility-brokers-get-paid',
    title: 'How Do Business Utility Brokers Get Paid? A Plain-English Guide',
    seoTitle: 'How Do Utility Brokers Get Paid?',
    description:
      'How energy, insurance and utility brokers actually make money, what commission means for your price, and the questions worth asking before you use one.',
    category: 'broker-guide',
    author: TEAM,
    publishedAt: '2026-08-22',
    updatedAt: '2026-08-22',
    featured: false,
    pillar: false,
    related: ['business-energy-rates', 'when-can-you-switch-business-energy-supplier'],
    body: [
      {
        type: 'paragraph',
        text:
          'If you have ever wondered why a broker\'s service is free to you as the business, the answer is simple: **brokers are paid by the supplier, not by you**, as a fee built into the rate you\'re quoted. That is standard across the industry — the part worth understanding is how it affects the number on your bill.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Brokers are paid commission by the supplier when you take out a contract — never a separate invoice from the broker to you.',
          'Commission is typically built into your unit rate, added as a small amount per kWh or per unit over the contract term.',
          'From October 2024, Ofgem requires commission to be shown in the principal terms of new non-domestic energy contracts.',
          'A broker comparing more of the market, not just one or two suppliers, is more likely to find you a genuinely competitive rate.',
          'It is reasonable to ask any broker directly how they are paid and by whom — a broker confident in their process will tell you.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Where the commission actually comes from',
      },
      {
        type: 'paragraph',
        text:
          'When you sign a contract through a broker, the supplier pays the broker a commission — usually a small amount added to your unit rate (per kWh for energy, or a percentage for other services) and spread across the length of your contract. You do not receive a separate bill from the broker for this. It is baked into the price you already see.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What changed in October 2024',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Ofgem commission disclosure rules',
        text:
          'For non-domestic energy contracts signed from 1 October 2024, Ofgem requires that broker commission is clearly shown in the contract\'s principal terms. This was introduced to address a lack of transparency in how business energy brokers are paid across the industry.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Does using a broker cost more than going direct?',
      },
      {
        type: 'paragraph',
        text:
          'Not necessarily. Suppliers often offer brokers rates that are not available directly to the public, because brokers bring them volume across many businesses. A broker comparing a wide panel of suppliers is frequently able to find a lower total cost than a business would get by approaching one or two suppliers itself — even after commission is accounted for. The exception is a broker with a narrow panel or an incentive to push one particular supplier, which is why panel breadth is worth asking about.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Questions worth asking a broker before you use one',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'How many suppliers do you compare, and is your panel limited to a handful?',
          'How are you paid, and by whom — the supplier, or me?',
          'Will you tell me what you earn on my contract if I ask?',
          'Do you have a relationship with one supplier that could bias your recommendation?',
          'What happens at my next renewal — do you proactively flag it, or do I need to remember?',
        ],
      },
      {
        type: 'cta',
        heading: 'See what a genuinely independent comparison looks like',
        text: 'We compare across 30+ suppliers and are paid by the supplier when you switch — never by you. Ask us anything about how we work before you commit to anything.',
        buttonLabel: 'Compare the market, free',
        href: '/energy',
      },
    ],
    faqs: [
      {
        q: 'Do I pay a broker directly for their service?',
        a: 'No. Business utility brokers are paid commission by the supplier once you take out a contract, not by an invoice from the broker to you. The service is free to the business at the point of use.',
      },
      {
        q: 'Does broker commission make my rate more expensive?',
        a: 'Commission is built into the rate you are quoted, but suppliers frequently offer brokers rates not available directly to the public because of the volume they bring. Comparing several options, broker or direct, is the only reliable way to know if a specific rate is competitive.',
      },
      {
        q: 'Can I ask a broker how much commission they earn on my contract?',
        a: 'Yes, and it is a reasonable question to ask any broker before you commit. For energy contracts signed from October 2024, Ofgem requires commission to be disclosed in the contract\'s principal terms in any case.',
      },
      {
        q: 'Are all business utility brokers regulated?',
        a: 'Energy and water brokers largely operate under Ofgem and Ofwat rules around conduct and disclosure. Insurance brokers are regulated by the FCA. Rules and requirements vary by the type of service, so it is worth checking what applies to the specific product you are comparing.',
      },
    ],
  },
  {
    slug: 'commercial-waste-collection-cost',
    title: 'How Much Does Commercial Waste Collection Cost in the UK? (2026)',
    seoTitle: 'Waste Collection Cost 2026: £5–£30 a Lift',
    description:
      'What commercial waste collection costs in 2026 — per-bin and per-lift ranges by bin size, what a good rate looks like, and how to cut your bill.',
    category: 'guides',
    author: TEAM,
    publishedAt: '2026-08-26',
    updatedAt: '2026-08-26',
    featured: false,
    pillar: true,
    related: ['how-business-utility-brokers-get-paid', 'business-energy-rates'],
    body: [
      {
        type: 'paragraph',
        text:
          'As a guide for 2026, commercial waste collection typically costs **£5–£30 per bin, per collection** in the UK, set mostly by bin size, how often it is emptied, and the type of waste. A small business on a fortnightly 240-litre general-waste bin might pay roughly **£8–£15 a lift**; a 1,100-litre bin collected weekly runs closer to **£20–£35**. Below is how that breaks down, what counts as a good rate, and where the easy savings are.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Cost is driven by four things: bin size, collection frequency, waste type, and location/access.',
          'General waste is the most expensive stream; segregated recycling is usually cheaper per lift.',
          'A UK business has a legal Duty of Care to use a registered waste carrier — a domestic collection cannot legally cover business waste.',
          'A good rate is not the lowest headline price — it is the right bin size and frequency for what you actually throw away.',
          'The most common overpayment is a collection schedule set when you moved in and never reviewed since.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How commercial waste pricing works',
      },
      {
        type: 'paragraph',
        text:
          'Most commercial waste contracts price each **lift** (each time a bin is emptied), plus in some cases a standing or rental charge for the bin itself. Your total monthly cost is therefore the per-lift price multiplied by how often the bin is collected. That is why frequency matters as much as bin size: a slightly larger bin collected less often is frequently cheaper than a small bin emptied twice a week.',
      },
      {
        type: 'table',
        caption: 'Indicative UK commercial waste collection cost per lift by bin size, 2026. Ranges only — not a quote.',
        headers: ['Bin size', 'Typical use', 'Indicative cost per lift'],
        rows: [
          ['240 litre', 'Small shop, office, café', '£5–£12'],
          ['660 litre', 'Busy café, small restaurant', '£10–£20'],
          ['1,100 litre', 'Restaurant, larger premises', '£15–£35'],
          ['Mixed dry recycling', 'Cardboard, paper, cans', 'Often lower than general waste'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'What is a good rate for commercial waste?',
      },
      {
        type: 'paragraph',
        text:
          'A good rate is the one that matches your actual volumes. Two businesses paying the same per-lift price can get very different value if one is emptying a half-full bin twice a week. The benchmark to aim for is a bin that is close to full on collection day, at the lowest frequency that keeps it from overflowing, with as much as possible diverted into cheaper recycling streams. If your bin is regularly half-empty when it is collected, you are almost certainly paying for capacity you do not use.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'You cannot legally skip a contract',
        text:
          'Under the Environmental Protection Act 1990, UK businesses have a **Duty of Care** for their waste and must use a registered carrier, with waste transfer notes kept as evidence. A cheap "rate" that skips this is not a saving — it is a compliance risk that can result in a fine.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What actually moves the price',
      },
      {
        type: 'list',
        items: [
          '**Bin size** — larger bins cost more per lift but less per litre of capacity.',
          '**Collection frequency** — the single easiest lever to adjust once volumes are known.',
          '**Waste type** — general waste is dearest; recycling is usually cheaper; hazardous and clinical waste cost more and need specialist handling.',
          '**Landfill tax** — pushes up the cost of general waste that could have been recycled, which is why segregation saves money.',
          '**Location and access** — rural sites, restricted access or timed collections can carry a premium.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to cut a commercial waste bill',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Check how full each bin actually is on collection day — if it is half-empty, reduce frequency or bin size.',
          'Separate recycling out of your general bin; mixed dry recycling is usually cheaper per lift and avoids landfill tax.',
          'Match frequency to real volumes, and build in seasonal flexibility if your trade varies through the year.',
          'Benchmark your per-lift rate against the market at renewal, the same way you would for energy.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'The ranges above are indicative UK market ranges compiled for benchmarking, not live quotes, and depend on your bin size, frequency, waste type and location. Reviewed 2026.',
      },
      {
        type: 'cta',
        heading: 'See if your waste bill is competitive',
        text: 'Send us a recent waste invoice and we will benchmark your bin size, frequency and per-lift rate against the market — and tell you if your current deal is already fair.',
        buttonLabel: 'Benchmark my waste bill',
        href: '/waste',
      },
    ],
    faqs: [
      {
        q: 'How much does commercial waste collection cost in the UK?',
        a: 'As a 2026 guide, commercial waste collection typically costs around £5–£30 per bin per collection, depending on bin size, frequency and waste type. A fortnightly 240-litre general-waste bin might be £8–£15 a lift, while a weekly 1,100-litre bin is closer to £20–£35.',
      },
      {
        q: 'What is a good rate for commercial waste management?',
        a: 'A good rate is one matched to your real volumes — a bin that is close to full on collection day, at the lowest frequency that avoids overflow, with recycling separated out. The lowest headline price is not a good rate if you are paying for capacity or lifts you do not use.',
      },
      {
        q: 'Do I legally need a commercial waste contract?',
        a: 'Yes. Under the Environmental Protection Act 1990 UK businesses have a Duty of Care for their waste and must use a registered carrier, keeping waste transfer notes as evidence. Household waste collections cannot legally be used for business waste.',
      },
      {
        q: 'How can I reduce my commercial waste bill?',
        a: 'Right-size the bin and frequency to your actual volumes, separate recycling out of general waste to cut landfill-tax-heavy costs, and re-benchmark your per-lift rate at renewal. Reviewing what actually goes in the general bin is usually the quickest win.',
      },
    ],
  },
  {
    slug: 'business-waste-collection-cost-comparison',
    title: 'Compare Business Waste Management Prices: 2026 Rates & How to Cut Them',
    seoTitle: 'Business Waste Prices 2026: £5–£35 a Lift',
    description:
      'Compare business waste prices in 2026 — typical per-lift and monthly rates by bin size, what a competitive quote looks like, and how to benchmark yours.',
    category: 'guides',
    author: TEAM,
    publishedAt: '2026-09-18',
    updatedAt: '2026-09-18',
    featured: false,
    pillar: true,
    related: ['commercial-waste-collection-cost', 'commercial-bin-sizes-and-prices'],
    body: [
      {
        type: 'paragraph',
        text:
          'Most UK businesses can compare commercial waste prices in the range of **£5–£35 per bin, per collection** — but the headline per-lift rate is only half the picture. What actually decides whether your contract is competitive is the **combination of bin size, collection frequency and waste type**, plus the bin rental and any duty-of-care admin charges bolted on. This guide shows what a fair quote looks like in 2026 and how to benchmark the one you have.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Compare the whole monthly cost — per-lift rate × frequency + bin rental + admin — not just the per-lift number.',
          'General waste is the most expensive stream; moving volume into recycling is usually the single biggest saving.',
          'A quote is only comparable if it is for the same bin size, frequency and waste type — insist on like-for-like.',
          'Rates vary by region and access, so two identical businesses can be quoted very differently.',
          'The most common overpayment is a bin that is half-empty on collection day — you are paying for capacity you do not use.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Typical business waste management prices in 2026',
      },
      {
        type: 'paragraph',
        text:
          'The table below shows **indicative** UK ranges for general commercial waste by bin size, as a benchmark to compare a quote against — not a quote itself. Recycling streams usually cost less per lift than the general-waste figures shown.',
      },
      {
        type: 'table',
        caption: 'Indicative UK general commercial waste prices per lift, 2026. Ranges only — not a quote.',
        headers: ['Bin size', 'Typical business', 'Per lift', 'Rough monthly (weekly lift)'],
        rows: [
          ['240 litre', 'Small shop, office, salon', '£5–£12', '£22–£52'],
          ['360 litre', 'Busy office, small café', '£8–£15', '£35–£65'],
          ['660 litre', 'Café, small restaurant', '£10–£20', '£43–£87'],
          ['1,100 litre', 'Restaurant, larger premises', '£15–£35', '£65–£152'],
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Make every quote like-for-like',
        text:
          'Before you compare, fix the variables: same bin size, same number of collections per week, same waste streams. A cheaper per-lift rate on a bigger bin collected more often is not a saving — it just moves the cost. Ask every provider to quote the **total monthly cost including bin rental**.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What makes one quote cheaper than another',
      },
      {
        type: 'list',
        items: [
          '**Waste type** — general waste carries landfill tax; segregated dry recycling usually does not, so it is cheaper per lift.',
          '**Frequency** — a larger bin collected less often is often cheaper than a small bin emptied twice a week.',
          '**Bin rental** — some quotes bury a monthly bin-hire charge; always ask for the all-in figure.',
          '**Location and access** — rural sites, restricted access or timed collections carry a premium.',
          '**Contract length and exit terms** — a low rate on a long lock-in with steep exit fees may not be the better deal.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to tell if your current rate is competitive',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Find your per-lift rate, frequency and bin rental on your latest invoice — add them into one monthly figure.',
          'Check how full the bin actually is on collection day; if it is regularly half-empty, you are over-serviced.',
          'Compare that monthly figure against the ranges above for your bin size.',
          'Get two or three like-for-like quotes, or have the whole market benchmarked in one go.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'A cheap rate that skips compliance is not a saving',
        text:
          'Under the Environmental Protection Act 1990 your business has a **Duty of Care** to use a registered carrier and keep waste transfer notes. Any quote that undercuts the market by ignoring this is a liability, not a bargain.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'The ranges above are indicative UK market ranges compiled for benchmarking, not live quotes, and depend on your bin size, frequency, waste type and location. Reviewed 2026.',
      },
      {
        type: 'cta',
        heading: 'Compare your waste management price against the market',
        text: 'Send us a recent waste invoice and we will benchmark your per-lift rate, frequency and bin rental against the whole market — and tell you if your current deal is already fair.',
        buttonLabel: 'Compare my waste price',
        href: '/waste',
      },
    ],
    faqs: [
      {
        q: 'How do I compare business waste management prices fairly?',
        a: 'Put every quote on a like-for-like basis: the same bin size, the same number of collections per week, and the same waste streams, quoted as a total monthly cost including bin rental. Comparing a per-lift rate alone is misleading because frequency and rental can more than double the real cost.',
      },
      {
        q: 'What is a good rate for business waste collection in 2026?',
        a: 'As an indicative guide, a general-waste 240-litre bin is around £5–£12 per lift and a 1,100-litre bin around £15–£35 per lift. A good rate is one matched to your real volumes — a bin close to full on collection day at the lowest frequency that avoids overflow, with recycling separated out.',
      },
      {
        q: 'Why are two quotes for the same business so different?',
        a: 'Commercial waste pricing varies by region, site access, contract length and how each provider bundles bin rental and admin charges. That is exactly why benchmarking several like-for-like quotes, rather than accepting the first, is worth doing at every renewal.',
      },
      {
        q: 'What is the quickest way to cut a business waste bill?',
        a: 'Usually two things: right-size the bin and frequency to what you actually throw away, and move as much as possible from general waste into cheaper recycling streams to avoid landfill tax. Reviewing what really goes in the general bin is the fastest win.',
      },
    ],
  },
  {
    slug: 'commercial-bin-sizes-and-prices',
    title: 'Commercial Bin Sizes, Dimensions & Prices: The UK Guide (2026)',
    seoTitle: 'Commercial Bin Sizes: 240L–1,100L (2026)',
    description:
      'UK commercial wheelie bin sizes, dimensions and prices in 2026 — 240L, 360L, 660L and 1,100L bins compared on capacity, footprint and cost per lift.',
    category: 'guides',
    author: TEAM,
    publishedAt: '2026-09-18',
    updatedAt: '2026-09-18',
    featured: false,
    pillar: true,
    related: ['business-waste-collection-cost-comparison', 'commercial-waste-collection-cost'],
    body: [
      {
        type: 'paragraph',
        text:
          'UK commercial waste comes in four common wheelie-bin sizes — **240, 360, 660 and 1,100 litres** — and picking the right one is the single biggest lever on your waste bill. This guide covers each bin’s **capacity, dimensions and typical price per lift**, so you can match the bin to what your business actually throws away instead of paying for empty space.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'The four standard commercial sizes are 240L, 360L, 660L and 1,100L.',
          '240L and 360L are two-wheel bins; 660L and 1,100L are larger four-wheel containers.',
          'Right-sizing matters more than the headline rate — a half-empty bin is wasted money every lift.',
          'Dimensions decide whether a bin fits your storage area and access route — check before you order.',
          'Larger bins cost more per lift but less per litre of capacity, so fewer collections of a bigger bin can be cheaper.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Commercial bin sizes and dimensions at a glance',
      },
      {
        type: 'paragraph',
        text:
          'Dimensions below are typical for standard EN 840 commercial wheelie bins; exact figures vary slightly by manufacturer. Capacity is shown as a rough guide in standard refuse sacks.',
      },
      {
        type: 'table',
        caption: 'Typical UK commercial wheelie bin sizes, dimensions and capacity, 2026.',
        headers: ['Bin', 'Height × Width × Depth', 'Rough capacity', 'Wheels'],
        rows: [
          ['240 litre', '~1070 × 580 × 740 mm', '~3–4 refuse sacks', '2'],
          ['360 litre', '~1100 × 620 × 865 mm', '~5–6 refuse sacks', '2'],
          ['660 litre', '~1210 × 1370 × 780 mm', '~8–10 refuse sacks', '4'],
          ['1,100 litre', '~1470 × 1370 × 1070 mm', '~14–15 refuse sacks', '4'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Commercial bin prices per lift',
      },
      {
        type: 'paragraph',
        text:
          'Price is driven by bin size, how often it is emptied and the waste type. The ranges below are **indicative** general-waste rates for 2026 — a benchmark, not a quote. Recycling streams usually cost less per lift.',
      },
      {
        type: 'table',
        caption: 'Indicative UK commercial bin prices per lift, general waste, 2026.',
        headers: ['Bin size', 'Best for', 'Indicative cost per lift'],
        rows: [
          ['240 litre', 'Small shop, office, salon', '£5–£12'],
          ['360 litre', 'Busy office, small café', '£8–£15'],
          ['660 litre', 'Café, small restaurant', '£10–£20'],
          ['1,100 litre', 'Restaurant, larger premises', '£15–£35'],
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Which bin size do you actually need?',
        text:
          'A rough rule: if your bin is overflowing before collection, size up or add a lift; if it is half-empty, size down or reduce frequency. The goal is a bin close to full on collection day — that is where cost per litre is lowest.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Two-wheel vs four-wheel bins',
      },
      {
        type: 'paragraph',
        text:
          'The 240L and 360L are two-wheel bins that suit tight storage areas and lower volumes. The 660L and 1,100L are four-wheel containers that need more space and a flat access route for the collection crew, but cost far less per litre of capacity — which is why higher-volume sites move to them as they grow.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'Dimensions are typical EN 840 values and vary by manufacturer; prices are indicative UK market ranges for benchmarking, not live quotes. Reviewed 2026.',
      },
      {
        type: 'cta',
        heading: 'Not sure which bin size is costing you money?',
        text: 'Send us your current waste invoice and we will check whether your bin size and frequency match your real volumes — and benchmark the rate against the market.',
        buttonLabel: 'Right-size my waste bin',
        href: '/waste',
      },
    ],
    faqs: [
      {
        q: 'What are the standard commercial bin sizes in the UK?',
        a: 'The four common commercial wheelie-bin sizes are 240, 360, 660 and 1,100 litres. The 240L and 360L are two-wheel bins for lower volumes; the 660L and 1,100L are larger four-wheel containers for higher-volume sites.',
      },
      {
        q: 'What are the dimensions of a 1,100 litre commercial bin?',
        a: 'A standard 1,100-litre four-wheel commercial bin is roughly 1,470 mm high, 1,370 mm wide and 1,070 mm deep, though exact dimensions vary by manufacturer. Check the footprint against your storage area and access route before ordering.',
      },
      {
        q: 'How much does a commercial bin cost to empty?',
        a: 'Indicatively in 2026, general-waste lifts run from around £5–£12 for a 240-litre bin up to £15–£35 for a 1,100-litre bin, depending on frequency, waste type, region and access. Recycling streams usually cost less per lift.',
      },
      {
        q: 'How do I choose the right commercial bin size?',
        a: 'Match the bin to how full it is on collection day. If it overflows, size up or add a collection; if it is regularly half-empty, size down or reduce frequency. A bin close to full at collection gives the lowest cost per litre.',
      },
    ],
  },
  {
    // Rewritten 30 Oct 2026. Search Console showed this page appearing for
    // 176 different queries (4,241 impressions, 0 clicks) and Bing reported
    // ~800 Copilot citations for the same questions. The rewrite answers
    // those exact questions — cost by trade, by cover level, per month, sole
    // trader, how it is calculated, how much cover — with dated, sourced
    // figures, and puts a price range in the search title to earn the click.
    slug: 'public-liability-insurance-cost',
    title: 'Public Liability Insurance Cost UK 2026: Prices by Trade and Cover Level',
    seoTitle: 'Public Liability Insurance Cost: £50–£300',
    description:
      'How much is public liability insurance? Most UK small businesses pay £50–£300 a year in 2026, about £9 a month. Prices by trade and for £1m–£10m cover.',
    category: 'insurance',
    author: TEAM,
    publishedAt: '2026-09-18',
    updatedAt: '2026-10-30',
    featured: false,
    pillar: true,
    related: ['business-contents-insurance-cost', 'business-insurance-guide', 'how-business-utility-brokers-get-paid'],
    body: [
      {
        type: 'paragraph',
        text:
          'Most UK small businesses pay **around £50 to £300 a year** for public liability insurance in 2026. The average is roughly **£106 a year for £1 million of cover** and **£118 a year for £2 million**, about **£9 to £10 a month**. Low-risk sole traders such as tutors and cleaners can pay under £80 a year; builders, roofers and tree surgeons typically pay **£180 to £300 or more**. Your exact price depends on your trade, the cover limit you choose and your claims history. [Get a benchmark for your trade](/insurance/).',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Typical cost: about £106 a year for £1m of cover and £118 for £2m (October 2026), or £9 to £10 a month.',
          'Your trade is the biggest factor: a tutor might pay £45 to £75 a year; a roofer £180 to £300 or more.',
          'Going from £2m to £5m cover typically adds 15 to 30% to the premium; from £5m to £10m adds 20 to 40%.',
          'Public liability is not a legal requirement, but employers’ liability is if you employ anyone: at least £5m of cover, with fines of up to £2,500 for every day without it.',
          'Under-declaring your turnover or activities to cut the price can get a claim reduced or refused.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Public liability insurance cost by trade',
      },
      {
        type: 'paragraph',
        text:
          'Insurers price public liability mainly on **what you do** and how much contact you have with the public and their property. These are indicative annual premiums for £2 million of cover in the UK in 2026. Use them as a benchmark to judge a quote, not as a quote.',
      },
      {
        type: 'table',
        caption: 'Indicative UK public liability premiums per year, £2m cover, 2026. Sources: SimplyQuote trade estimates, checked 19 October 2026.',
        headers: ['Trade', 'Typical annual premium', 'About per month'],
        rows: [
          ['Tutor, graphic designer, consultant', '£45–£75', '£4–£6'],
          ['Domestic cleaner', '£50–£80', '£4–£7'],
          ['Dog walker', '£55–£85', '£5–£7'],
          ['Personal trainer', '£60–£100', '£5–£8'],
          ['Mobile caterer', '£100–£160', '£8–£13'],
          ['Plumber', '£110–£170', '£9–£14'],
          ['Electrician', '£120–£180', '£10–£15'],
          ['Gardener or landscaper', '£140–£180', '£12–£15'],
          ['Builder or roofer', '£180–£300+', '£15–£25+'],
          ['Tree surgeon', '£220–£300+', '£18–£25+'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Cost by cover level: £1m, £2m, £5m and £10m',
      },
      {
        type: 'paragraph',
        text:
          'The cover limit is the most a policy will pay for one claim. Higher limits cost more, but not in proportion: doubling or quintupling the limit adds tens of pounds a year for most businesses, not hundreds.',
      },
      {
        type: 'table',
        caption: 'Indicative UK public liability premiums by cover level, 2026. Higher-risk trades start higher. Sources: SimplyQuote (October 2026; insurer panel data, April 2026).',
        headers: ['Cover limit', 'Typical annual premium', 'Higher-risk trades start from'],
        rows: [
          ['£1 million', 'about £106 (≈ £9 a month)', '—'],
          ['£2 million', 'about £118 (≈ £10 a month)', '£180+ (builders, roofers)'],
          ['£5 million', 'about £140 (≈ £12 a month)', '£300 builders · £450 roofers and scaffolders'],
          ['£10 million', '£175–£200+ (≈ £15–£17 a month)', '£400 builders · £700 roofers and scaffolders'],
        ],
      },
      {
        type: 'list',
        items: [
          '**£2m to £5m** typically adds **15 to 30%**. For example, a £150 policy would become roughly £175 to £195.',
          '**£5m to £10m** typically adds **20 to 40%**, often less than £10 a month extra.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How much does it cost per month?',
      },
      {
        type: 'paragraph',
        text:
          'For most small businesses, public liability works out at **around £5 to £15 a month**, and £15 to £25 or more for higher-risk trades. Paying monthly is usually **more expensive** than paying annually, because insurers and brokers add interest or an admin fee for spreading the cost. If you can, pay for the year up front.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Public liability insurance for sole traders and the self-employed',
      },
      {
        type: 'paragraph',
        text:
          'Sole traders pay on the same basis as any business: trade, cover level, turnover and claims history. A low-risk sole trader can expect to pay **from about £50 a year**; a self-employed tradesperson pays in line with the trade table above. One major broker reports that **10% of its customers paid £60.54 or less a year for up to £2m of cover** (April to September 2026).',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Employ even one person? Check employers’ liability too',
        text:
          'Public liability is optional; employers’ liability is a legal requirement for almost every business with staff, including part-time and unpaid workers. The legal minimum is £5 million of cover (most policies give £10 million), and you can be fined up to £2,500 for every day you are not insured. Sole traders who employ only close family, and single-director companies with no staff, are usually exempt.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'How is public liability insurance calculated?',
      },
      {
        type: 'list',
        items: [
          '**Your trade** — what you do, where you work and how much physical risk to the public it carries. This is the biggest single factor.',
          '**Cover limit** — £1m, £2m, £5m or £10m. Choose what your contracts and clients actually require.',
          '**Turnover** — more work means more exposure. One insurer example shows a painter’s premium falling by over 20% when turnover was corrected from £100,000 to £65,000.',
          '**Number of staff** — more people on site means more chances of an incident.',
          '**Claims history** — previous claims raise the price; a clean record lowers it.',
          '**Excess** — agreeing to pay more towards any claim yourself lowers the premium.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Declare accurately',
        text:
          'Under-stating your turnover or the work you do to get a cheaper quote is one of the most common reasons a claim is later reduced or refused. Insurers check the details you gave at the point of a claim, so get them right up front.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'How much public liability cover do I need?',
      },
      {
        type: 'list',
        items: [
          '**£1 million** — enough for many low-risk businesses. It is the most common choice: one broker reports 85% of its customers have this limit.',
          '**£2 million** — common for tradespeople and businesses working in customers’ homes or premises.',
          '**£5 million or £10 million** — usually required by councils, public-sector bodies, large contractors and some commercial landlords.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'The right limit is the one your contracts require. Check your client contracts, tender documents and lease before you buy. Buying far more than they ask for is a common way to overpay; buying less can lose you the work.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to pay less without cutting corners',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Confirm the cover limit your contracts require before you compare.',
          'Compare like for like: same limit, same excess, same declared activities. The same risk can be priced 30 to 50% apart by different insurers.',
          'Describe your trade precisely. A vague or over-broad description can put you in a pricier risk category.',
          'Pay annually rather than monthly where you can.',
          'Re-check the market at every renewal instead of letting the policy auto-renew.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'No official body publishes UK public liability prices, so these are indicative market figures, not quotes: averages and trade ranges from SimplyQuote (checked 19 October 2026), cover-level starting prices from insurer panel data (April 2026), and Simply Business customer data (April to September 2026). Employers’ liability rules are from the HSE. Your premium depends on your trade, cover limit, turnover and claims history. Reviewed 30 October 2026.',
      },
      {
        type: 'cta',
        heading: 'Find out what you should be paying',
        text: 'Tell us your trade and the cover limit your contracts need. We will compare public liability cover across the market so you get the right limit at the right price.',
        buttonLabel: 'Compare public liability insurance',
        href: '/insurance',
      },
    ],
    faqs: [
      {
        q: 'How much is public liability insurance in the UK?',
        a: 'Most UK small businesses pay around £50 to £300 a year in 2026. The average is roughly £106 a year for £1 million of cover and £118 for £2 million. Low-risk sole traders can pay under £80; builders, roofers and tree surgeons typically pay £180 to £300 or more.',
      },
      {
        q: 'How much is public liability insurance per month?',
        a: 'For most small businesses it works out at around £5 to £15 a month, or £15 to £25 or more for higher-risk trades. Paying monthly usually costs more overall than paying annually because of interest or admin fees.',
      },
      {
        q: 'How much is public liability insurance for a sole trader?',
        a: 'A low-risk sole trader can expect to pay from about £50 a year. Self-employed tradespeople pay in line with their trade: roughly £110 to £170 for a plumber, £120 to £180 for an electrician and £180 to £300 or more for a builder or roofer, for £2 million of cover.',
      },
      {
        q: 'How much does £5 million public liability insurance cost?',
        a: 'Around £140 a year on average in 2026. Higher-risk trades start higher: from about £300 for builders and £450 for roofers and scaffolders. Moving from £2 million to £5 million typically adds 15 to 30% to the premium.',
      },
      {
        q: 'How much does £10 million public liability insurance cost?',
        a: 'Around £175 to £200 or more a year for most businesses, starting from about £400 for builders and £700 for roofers and scaffolders. Moving from £5 million to £10 million typically adds 20 to 40%.',
      },
      {
        q: 'Is public liability insurance a legal requirement?',
        a: 'No. Public liability is not required by law, but most clients, councils, landlords and commercial contracts require it before they will work with you. Employers’ liability insurance is a legal requirement if you employ anyone, with a minimum of £5 million of cover.',
      },
      {
        q: 'How is public liability insurance calculated?',
        a: 'Insurers look mainly at your trade and the risk it carries to the public, the cover limit you choose, your turnover, how many staff you have, your claims history and the excess you agree to pay.',
      },
      {
        q: 'How much public liability cover do I need?',
        a: 'Whatever your contracts require. £1 million is the most common choice for low-risk businesses, £2 million is typical for tradespeople, and councils, public-sector bodies and large contractors often ask for £5 million or £10 million.',
      },
    ],
  },
  // ── Added 22 Oct 2026 ────────────────────────────────────────────────────
  // These three slugs were already linked from /energy/, /broadband/,
  // /broadband/leased-line-cost-calculator/, /services/ and /insurance/ but
  // did not exist, so visitors hit a 404. Titles are kept to 42 characters or
  // fewer so "<title> | mybusinessdeals" fits a Google result (~60 chars).
  {
    slug: 'how-to-switch-business-energy-supplier',
    title: 'How to Switch Business Energy Supplier',
    description:
      'A step-by-step guide to switching business gas and electricity supplier in the UK — what you need, timings, notice periods, objections and what it costs.',
    category: 'energy-contracts',
    author: TEAM,
    publishedAt: '2026-10-22',
    updatedAt: '2026-10-22',
    featured: false,
    pillar: true,
    related: ['when-can-you-switch-business-energy-supplier', 'business-energy-rates', 'how-business-utility-brokers-get-paid'],
    howTo: {
      name: 'How to switch business energy supplier',
      steps: [
        { name: 'Find your contract end date and notice period', text: 'Check your latest bill, renewal letter or original contract, or ask your current supplier. Note any notice period, commonly 30–90 days before the end date.' },
        { name: 'Gather your supply details', text: 'Have a recent bill for each site with the MPAN (electricity) and MPRN (gas), your annual usage in kWh, and your business details.' },
        { name: 'Compare quotes like for like', text: 'Compare unit rates and standing charges for the same contract length and start date, and ask for any broker fee to be shown in writing.' },
        { name: 'Agree the new contract', text: 'Sign the new contract and give notice to your current supplier if your contract requires it. Most suppliers will quote up to six months before your end date.' },
        { name: 'Let the switch complete', text: 'The new supplier handles the transfer. Your supply is not interrupted. Give a meter reading on the switch date so your final bill is accurate.' },
      ],
    },
    body: [
      {
        type: 'paragraph',
        text:
          'Switching business energy supplier takes **five steps**: find your contract end date and notice period, gather your meter details, compare quotes like for like, agree the new contract, and let the new supplier handle the transfer. **Your supply is not interrupted** — the same gas and electricity reaches your premises through the same pipes and cables. The only thing that changes is who bills you, and at what rate.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'You can usually agree a new contract up to six months before your current one ends, without an exit fee.',
          'Your notice period (commonly 30–90 days) is in your contract terms — miss it and you may be rolled over automatically.',
          'Have your MPAN (electricity), MPRN (gas) and annual kWh usage to hand; a recent bill shows all three.',
          'Since 1 October 2024 suppliers must show any broker fee in the principal terms of every business contract.',
          'If you are out of contract or on deemed rates, you can switch at any time — there is no notice period to wait out.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 1: Find your contract end date and notice period',
      },
      {
        type: 'paragraph',
        text:
          'Everything else hangs off this date. It is usually printed on your bill or renewal letter; if not, your current supplier must tell you when you ask. Check your contract for a **notice period** too — many business contracts require you to give written notice 30 to 90 days before the end date if you intend to leave. Miss that window and some contracts roll you onto a new fixed term at the supplier\'s chosen rate. Our guide on [when you can switch](/blog/when-can-you-switch-business-energy-supplier) explains the timeline in detail.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 2: Gather your supply details',
      },
      {
        type: 'list',
        items: [
          '**MPAN** — the 21-digit electricity supply number, shown in a box starting with "S" on your electricity bill.',
          '**MPRN** — the gas meter point reference number, usually 6–10 digits, on your gas bill.',
          '**Annual usage in kWh** — on your bill or annual statement. Quotes are only accurate if the usage is.',
          '**Business details** — legal name, registered address and, for limited companies, your company number.',
          '**Current rates** — your unit rate (p/kWh) and standing charge (p/day), so you can see what any quote is really worth.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 3: Compare quotes like for like',
      },
      {
        type: 'paragraph',
        text:
          'A cheaper unit rate is not a cheaper contract if the standing charge, contract length or start date differ. Line every quote up on the same basis and work out the **total annual cost** at your real usage.',
      },
      {
        type: 'table',
        caption: 'What to compare on every business energy quote',
        headers: ['Item', 'Why it matters'],
        rows: [
          ['Unit rate (p/kWh)', 'Multiplied by every kWh you use — the biggest part of most bills'],
          ['Standing charge (p/day)', 'Paid every day regardless of use; matters most for low-usage sites'],
          ['Contract length', 'One, two or three years — longer fixes give certainty but less flexibility'],
          ['Start date', 'Should match your current end date so you never drop onto out-of-contract rates'],
          ['Broker fee', 'Must appear in the contract\'s principal terms; ask for it in writing either way'],
          ['Green or renewable tariff', 'Some businesses need it for tenders or ESG reporting; price it separately'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'Broker fees are visible by law',
        text:
          'Under Ofgem rules, for contracts signed from 1 October 2024 suppliers must clearly display any broker fee in the principal terms of the contract — for every business customer, not just microbusinesses. A good broker will tell you before you sign. See [how brokers get paid](/blog/how-business-utility-brokers-get-paid).',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 4: Agree the new contract',
      },
      {
        type: 'paragraph',
        text:
          'Once you accept a quote, the new contract is agreed — by signature or a recorded verbal agreement. If your current contract requires notice, send it in writing and keep a copy. Most suppliers will quote **up to six months ahead**, so you can lock a rate now that starts the day your current contract ends.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 5: Let the switch complete',
      },
      {
        type: 'paragraph',
        text:
          'Your new supplier requests the transfer. Your current supplier then has a short window to object — around **6 working days for electricity and 7 for gas**. If there is no objection, the switch goes through on the agreed start date. Take a **meter reading on the switch day** and send it to both suppliers so your final and first bills are accurate.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Why a switch can be blocked',
      },
      {
        type: 'list',
        items: [
          '**Unpaid bills** — your current supplier can object if you owe them money. Clear or agree the balance first.',
          '**A contract still running** — if you are mid-term and not in your switching window, expect an objection or an exit fee.',
          '**Linked meters** — if a site has related meters that must move together and one is missing from the request.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Do not let the end date pass',
        text:
          'If your contract ends with nothing agreed, you usually move onto out-of-contract or deemed rates — typically the most expensive tariffs a supplier offers. Agreeing your next contract a few months early is the simplest protection there is.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'If something goes wrong',
      },
      {
        type: 'paragraph',
        text:
          'Complain to the supplier first, in writing. If it is not resolved, microbusinesses can take the complaint to the **Energy Ombudsman**, which is free to use, and Citizens Advice can help along the way. Keep copies of your contract, quotes and meter readings — they settle most disputes quickly.',
      },
      {
        type: 'cta',
        heading: 'Want us to handle the switch?',
        text: 'Send us a recent bill. We will confirm your end date and notice period, compare the market for your exact usage, and manage the switch through to your first bill.',
        buttonLabel: 'Get my energy comparison',
        href: '/energy',
      },
    ],
    faqs: [
      {
        q: 'How long does it take to switch business energy supplier?',
        a: 'Agreeing the contract can take a day. The transfer itself completes on the start date you agree — often the day your current contract ends. Your current supplier has around 6 working days (electricity) or 7 (gas) to object before the switch proceeds.',
      },
      {
        q: 'Will my power or gas be cut off when I switch?',
        a: 'No. Switching changes who bills you, not the physical supply. The same gas and electricity reaches your premises through the same connection throughout.',
      },
      {
        q: 'Can I switch business energy if I owe money to my supplier?',
        a: 'Your current supplier can object to the switch if you have overdue bills with them. Clearing the balance, or agreeing a payment plan they accept, usually removes the objection.',
      },
      {
        q: 'Do I need to tell my current supplier I am leaving?',
        a: 'If your contract has a notice period, yes — in writing, within that window. If you are out of contract or on deemed rates, the new supplier\'s transfer request is enough.',
      },
      {
        q: 'Is there a fee to switch?',
        a: 'There is no fee to switch at the end of your contract. Leaving mid-term can trigger an exit fee. If you use a broker, any broker fee must be shown in the principal terms of your new contract.',
      },
    ],
  },
  {
    slug: 'business-broadband-vs-leased-line',
    title: 'Business Broadband vs Leased Line (2026)',
    description:
      'Business broadband or a leased line? 2026 UK costs, speeds, fix times and install lead times compared — and how to tell which one your business needs.',
    category: 'guides',
    author: TEAM,
    publishedAt: '2026-10-22',
    updatedAt: '2026-10-22',
    featured: false,
    pillar: true,
    related: ['business-energy-rates', 'how-business-utility-brokers-get-paid'],
    body: [
      {
        type: 'paragraph',
        text:
          'Business fibre broadband costs roughly **£30–£70 a month** and suits most small businesses. A leased line costs roughly **£250–£600 a month** for 100Mbps–1Gbps and gives you a private, uncontended connection with **equal upload and download speeds**, a written availability guarantee and fix times measured in hours. The question is not which is faster on paper — it is what an hour offline costs your business.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Full-fibre (FTTP) business broadband is shared with other users and usually much slower to upload than download.',
          'A leased line is dedicated to you: same speed both ways, no peak-time slowdown, and a contractual fix time.',
          'Leased lines typically take 30–90 working days to install and may carry excess construction charges.',
          'If you rely on cloud systems, VoIP calls, video or large uploads all day, a leased line usually pays for itself.',
          'Analogue phone lines are switched off on 31 January 2027 — plan your connection and phones together.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'The key differences at a glance',
      },
      {
        type: 'table',
        caption: 'Business broadband vs leased line — indicative UK figures, 2026, ex VAT',
        headers: ['', 'Business fibre broadband (FTTP)', 'Leased line'],
        rows: [
          ['Monthly cost', '£30–£70', '£250–£600 for 100Mbps–1Gbps'],
          ['Connection', 'Shared (contended) with other users', 'Dedicated to your business (uncontended)'],
          ['Upload speed', 'Lower than download, e.g. 900 down / 115 up', 'Same both ways, e.g. 500 / 500'],
          ['Speed at peak times', 'Can dip when the network is busy', 'Stays at the speed you pay for'],
          ['Fault fix time', 'Typically next working day, no guaranteed hours', 'Typically a 4–6 hour target'],
          ['Availability guarantee', 'Usually none', 'Commonly 99.9% or higher, in writing'],
          ['Install lead time', 'Days to a few weeks', '30–90 working days'],
          ['Typical contract', '12–24 months', '36 months (installation often included)'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'Ranges are indicative UK market prices for 2026, gathered from published provider pricing, and exclude VAT. Leased line prices depend heavily on your postcode and distance to the nearest fibre point. Treat them as a benchmark, not a quote.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'When business broadband is enough',
      },
      {
        type: 'list',
        items: [
          'A small team doing email, web browsing and occasional video calls.',
          'Card payments and a till system that can tolerate a rare short outage, ideally with a 4G/5G backup.',
          'No heavy uploading — you rarely send large files, back up to the cloud, or host anything.',
          'A day offline would be inconvenient rather than costly.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'When you need a leased line',
      },
      {
        type: 'list',
        items: [
          '**Everything runs in the cloud** — CRM, accounts, file storage and phones all stop when the internet does.',
          '**Many staff on VoIP and video at once** — call quality suffers on contended connections at busy times.',
          '**You upload a lot** — design files, video, CCTV, backups. Upload is where broadband falls furthest behind.',
          '**Downtime has a price** — if an hour offline costs more than a month\'s line rental, the guarantee is worth paying for.',
          '**Contracts or insurers require it** — some clients and tenders specify guaranteed connectivity.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'What drives the cost of a leased line',
      },
      {
        type: 'list',
        items: [
          '**Distance to the fibre network** — the further the cable has to run, the higher the price.',
          '**Excess construction charges (ECCs)** — extra groundwork found at survey, from a few hundred pounds to five figures on difficult routes. Get them confirmed in writing before you commit.',
          '**Bandwidth** — 100Mbps, 500Mbps or 1Gbps, with the option to increase later on the same fibre.',
          '**Contract length** — 36-month terms often include installation; shorter terms usually add an install fee.',
          '**Backup** — a broadband or 4G/5G failover line adds a little to the monthly cost and protects against a cable cut.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Order early',
        text:
          'Because leased lines can take three months or more to install, start the process well before you move premises or your current contract ends. Ask for the survey early so any construction charges are known up front.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Do not forget the phone line switch-off',
      },
      {
        type: 'paragraph',
        text:
          'Openreach retires the old analogue telephone network (PSTN) on **31 January 2027**. Business lines still on it at that point risk losing service, and anything that uses one — phones, alarms, lift lines, some card terminals — needs to move to a digital alternative. If you are reviewing your internet connection, review your phone lines at the same time.',
      },
      {
        type: 'paragraph',
        text:
          'Not sure what speed you need? Our [leased line cost calculator](/broadband/leased-line-cost-calculator) gives you an indicative price for your setup.',
      },
      {
        type: 'cta',
        heading: 'Find the right connection for your premises',
        text: 'Tell us your postcode and how your team works. We will check what is available at your address and compare broadband and leased line options side by side.',
        buttonLabel: 'Compare business broadband',
        href: '/broadband',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between a leased line and business broadband?',
        a: 'Business broadband is shared with other users and usually uploads more slowly than it downloads. A leased line is a private connection dedicated to your business, with the same speed both ways, a written availability guarantee and a contractual fix time.',
      },
      {
        q: 'How much does a leased line cost in the UK?',
        a: 'Indicatively in 2026, around £250–£600 a month excluding VAT for 100Mbps to 1Gbps on a 36-month contract. The price depends mainly on your location and distance to the fibre network, and excess construction charges can apply.',
      },
      {
        q: 'How long does a leased line take to install?',
        a: 'Typically 30–90 working days, depending on the work needed to reach your premises. Business broadband is usually installed within days or a few weeks.',
      },
      {
        q: 'Is full-fibre broadband as good as a leased line?',
        a: 'Full fibre can match a leased line on download speed, but it is shared with other users, uploads more slowly, and does not come with a guaranteed fix time. For businesses that cannot afford downtime, those guarantees are the real difference.',
      },
    ],
  },
  {
    slug: 'business-contents-insurance-cost',
    title: 'Business Contents Insurance Cost UK 2026',
    description:
      'What business contents insurance costs in the UK in 2026, what it covers, what drives the premium, and how to avoid being underinsured.',
    category: 'insurance',
    author: TEAM,
    publishedAt: '2026-10-22',
    updatedAt: '2026-10-22',
    featured: false,
    pillar: true,
    related: ['business-insurance-guide', 'public-liability-insurance-cost'],
    body: [
      {
        type: 'paragraph',
        text:
          'Business contents insurance typically starts from **around £100–£200 a year** for a small business, with one market benchmark putting a shop with up to **£25,000 of contents** at **around £136 a year**. It pays to repair or replace your equipment, furniture, fixtures and fittings after events like theft, fire, flood or vandalism. What you pay depends mostly on how much you insure, where you are, and how well the premises are protected.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Contents cover protects what is inside your premises — not the building itself, which is usually the owner\'s responsibility.',
          'Stock, cash and equipment taken off-site are often not included as standard; add them if you need them.',
          'Your sum insured should be the cost of replacing everything new today, not what you paid for it.',
          'Underinsuring to cut the premium can reduce any claim payout in proportion.',
          'Security, location and claims history move the price as much as the value of what you insure.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How much does business contents insurance cost?',
      },
      {
        type: 'table',
        caption: 'Indicative UK business contents premiums per year, 2026. Ranges only — not a quote.',
        headers: ['Contents value', 'Example business', 'Indicative annual premium'],
        rows: [
          ['Up to £10,000', 'Small office, therapist, studio', '£100–£150'],
          ['£10,000–£25,000', 'Shop, salon, café', '£120–£250'],
          ['£25,000–£50,000', 'Restaurant, larger retail unit, workshop', '£200–£450'],
          ['£50,000+', 'Specialist equipment, high-value stock', 'Priced individually'],
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'These are indicative UK market ranges for benchmarking, built from published market data (including a December 2024 benchmark of around £136 a year for £25,000 of shop contents) and adjusted to 2026. Your premium depends on your trade, location, security and claims history.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'What business contents insurance covers',
      },
      {
        type: 'list',
        items: [
          '**Furniture and fittings** — desks, chairs, shelving, counters, display units.',
          '**Equipment** — computers, tills and card terminals, phones, printers, tools and machinery.',
          '**Tenant improvements** — non-structural work you have paid for, such as partitions or a fitted kitchen area.',
          '**Business documents** — the cost of reproducing physical records.',
          '**Typical insured events** — theft, fire, flood, escape of water, storm and vandalism. Accidental damage is usually an optional add-on.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'What it usually does not cover',
      },
      {
        type: 'list',
        items: [
          '**The building** — walls, roof and permanent structure belong under buildings insurance, normally arranged by the owner.',
          '**Stock** — often a separate section, sometimes with a seasonal increase for busy periods.',
          '**Cash** — needs money cover.',
          '**Items away from the premises** — laptops and tools taken off-site need a portable or "all risks" extension.',
          '**Wear and tear** — and, under many policies, losses while the premises are left unoccupied for long periods.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'What drives your premium',
      },
      {
        type: 'list',
        items: [
          '**Sum insured** — the total replacement value of everything you cover.',
          '**Location** — local theft and flood risk are priced in by postcode.',
          '**Security** — monitored alarms, shutters and approved locks can lower the price; some insurers require them.',
          '**Type of business** — a jeweller and an accountant with the same sum insured will not pay the same.',
          '**Claims history** — previous claims raise the premium.',
          '**Excess and add-ons** — a higher excess lowers the premium; accidental damage and off-site cover raise it.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The underinsurance trap',
        text:
          'Many policies include an "average" condition: if your sum insured is lower than the true replacement value, any claim can be reduced in the same proportion. Insure £20,000 of contents that would cost £40,000 to replace, and a £10,000 claim could pay out around £5,000. List everything and price it at today\'s new cost.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to work out your sum insured',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Walk the premises room by room and list every item you would need to replace.',
          'Price each item at what it would cost to buy new today, not what you originally paid.',
          'Add fitting-out costs you paid for as a tenant.',
          'Decide whether stock, cash and portable equipment need their own cover.',
          'Review the figure every year at renewal — prices and equipment change.',
        ],
      },
      {
        type: 'paragraph',
        text:
          'Contents cover is often bought alongside other policies. Our guides to [public liability insurance costs](/blog/public-liability-insurance-cost) and [business insurance in general](/blog/business-insurance-guide) explain how the main covers fit together.',
      },
      {
        type: 'cta',
        heading: 'Compare business contents insurance',
        text: 'Tell us what you need to protect and where. We will compare contents cover across the market so the sum insured, excess and extensions fit your business.',
        buttonLabel: 'Compare business insurance',
        href: '/insurance',
      },
    ],
    faqs: [
      {
        q: 'How much is business contents insurance in the UK?',
        a: 'Prices typically start from around £100–£200 a year for a small business. One market benchmark puts a shop with up to £25,000 of contents at around £136 a year. Your premium depends on the sum insured, your location, security and claims history.',
      },
      {
        q: 'Is business contents insurance a legal requirement?',
        a: 'No. Unlike employers\' liability insurance, contents cover is not required by law. Landlords, lenders or leasing companies may require it as a condition of your agreement.',
      },
      {
        q: 'Does business contents insurance cover stock?',
        a: 'Not always. Stock is often a separate section of a policy, sometimes with an automatic increase for seasonal peaks. Check the wording and add stock cover if you hold it.',
      },
      {
        q: 'Are laptops covered when I take them home?',
        a: 'Usually only if you add a portable equipment or "all risks" extension. Standard contents cover generally applies only while items are at your business premises.',
      },
      {
        q: 'What happens if I underinsure?',
        a: 'If your policy includes an average condition and your sum insured is below the true replacement value, the insurer can reduce your claim in proportion to the shortfall. Insuring the full replacement value avoids this.',
      },
    ],
  },
]

/* ────────────────────────────────────────────────────────────────────────── */
/*  Helpers (derived — do not edit)                                             */
/* ────────────────────────────────────────────────────────────────────────── */

// Guides added from 6 Nov 2026 live one per file in lib/guides/ so they can
// be written and reviewed independently. They join the main list here.
const POSTS: Post[] = [...BASE_POSTS, ...NEW_POSTS]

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

/** Total word count of a post's body. Used by readingTime() and the blog UI. */
export function countWords(post: Post): number {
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
  return text.trim().split(/\s+/).filter(Boolean).length
}

export function readingTime(post: Post): number {
  return Math.max(1, Math.round(countWords(post) / 200))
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
      url: `${baseUrl}/blog`,
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...posts.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: p.pillar ? 0.9 : 0.7,
    })),
    ...getAllCategorySlugs().map((c) => ({
      url: `${baseUrl}/blog/category/${c}`,
      lastModified: latest,
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    })),
  ]
}