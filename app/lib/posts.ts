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
  'insurance': {
    name: 'Insurance',
    description: 'Cover types, legal requirements, and how business insurance premiums are priced.',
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
    description:
      'What commercial waste collection actually costs in 2026 — per-bin and per-lift ranges by bin size, what a good rate looks like, and how to cut your waste bill.',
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
    description:
      'Compare business waste management prices in 2026 — typical per-lift and monthly rates by bin size, what a competitive quote looks like, and how to benchmark yours.',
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
    slug: 'public-liability-insurance-cost',
    title: 'Public Liability Insurance Cost UK 2026: Prices by Trade & What Drives Them',
    description:
      'What public liability insurance costs UK businesses in 2026 — indicative annual premiums by trade, what moves the price, and how to compare cover properly.',
    category: 'insurance',
    author: TEAM,
    publishedAt: '2026-09-18',
    updatedAt: '2026-09-18',
    featured: false,
    pillar: true,
    related: ['business-insurance-guide', 'how-business-utility-brokers-get-paid'],
    body: [
      {
        type: 'paragraph',
        text:
          'Public liability insurance typically costs a UK business **around £60–£150 a year for a low-risk trade** (consultants, office-based work) and **£150–£400+ for higher-risk trades** (construction, tradespeople), driven mainly by your trade, cover limit and claims history. It covers claims from members of the public or other businesses for injury or property damage connected to your work. Here is what moves the price and how to compare cover properly.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Public liability is not a legal requirement, but most landlords, clients and commercial contracts insist on it.',
          'Trade classification is the biggest single driver — a low-risk office trade pays far less than a roofer.',
          'Common cover limits are £1m, £2m, £5m and £6m; many contracts specify a minimum before they will engage you.',
          'The cheapest premium is not the best deal if the cover limit, excess or exclusions do not fit your risk.',
          'Under-declaring turnover or activities to cut the premium can get a claim reduced or refused.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'How much does public liability insurance cost?',
      },
      {
        type: 'paragraph',
        text:
          'The table shows **indicative** annual premium ranges for £1m–£2m of cover by trade type in 2026 — a benchmark to compare a quote against, not a quote. Your actual premium depends on the factors below.',
      },
      {
        type: 'table',
        caption: 'Indicative UK public liability premiums per year, £1m–£2m cover, 2026. Ranges only — not a quote.',
        headers: ['Trade type', 'Example', 'Indicative annual premium'],
        rows: [
          ['Low risk', 'Consultant, office-based, tutor', '£60–£120'],
          ['Medium risk', 'Shop, salon, café, cleaner', '£100–£200'],
          ['Higher risk', 'Tradesperson, electrician, plumber', '£150–£350'],
          ['High risk', 'Construction, roofing, scaffolding', '£300–£600+'],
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
          '**Trade classification** — what you actually do, and how much public contact and physical risk it carries.',
          '**Cover limit** — £5m or £6m costs more than £1m; pick the limit your contracts require, not the biggest available.',
          '**Turnover and headcount** — bigger operations present more risk and cost more to cover.',
          '**Claims history** — past claims raise the price; a clean record lowers it.',
          '**Excess** — a higher voluntary excess reduces the premium, but you pay more toward any claim.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Declare accurately',
        text:
          'Under-stating your turnover or the work you do to get a cheaper quote is one of the most common reasons a claim is later reduced or refused. Insurers check the details you gave at the point of a claim — get them right up front.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'How to compare public liability insurance',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Confirm the cover limit your contracts require before you compare — usually £1m, £2m or £5m.',
          'Compare like-for-like: same limit, same excess, same declared activities.',
          'Check exclusions and whether tools, stock or professional advice need separate cover.',
          'Re-benchmark at renewal rather than letting the policy auto-renew.',
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'How we source these figures',
        text:
          'The ranges above are indicative UK market ranges for benchmarking, not live quotes. Your premium depends on your trade, cover limit, turnover and claims history. Reviewed 2026.',
      },
      {
        type: 'cta',
        heading: 'Compare public liability insurance for your trade',
        text: 'Tell us your trade and the cover limit you need and we will benchmark public liability quotes across the market — the right cover, without overpaying.',
        buttonLabel: 'Compare public liability insurance',
        href: '/insurance',
      },
    ],
    faqs: [
      {
        q: 'How much is public liability insurance in the UK?',
        a: 'Indicatively in 2026, a low-risk business pays around £60–£150 a year for public liability, while higher-risk trades such as construction pay £300–£600 or more. The main drivers are your trade, the cover limit and your claims history.',
      },
      {
        q: 'Is public liability insurance a legal requirement?',
        a: 'No, public liability is not legally required for most businesses. However, most landlords, clients and commercial contracts require it before they will work with you, so in practice it is often unavoidable.',
      },
      {
        q: 'What cover limit do I need?',
        a: 'Common limits are £1m, £2m, £5m and £6m. Many contracts specify a minimum limit before they will engage you, so check your contracts first. Buying far more cover than your contracts require or your risk justifies is a common way to overpay.',
      },
      {
        q: 'How can I lower my public liability premium?',
        a: 'Match the cover limit to what your contracts actually require, keep your trade and turnover declarations accurate, consider a higher voluntary excess, and re-benchmark the market at renewal rather than auto-renewing.',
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