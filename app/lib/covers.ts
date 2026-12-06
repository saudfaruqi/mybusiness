// app/lib/covers.ts
//
// INSURANCE COVER-TYPE PAGES.
//
// This is the nearest large cluster to page one on this domain. From the
// Search Console export:
//
//   business contents insurance          83 impressions   position 27.5
//   business content insurance           34               24.9
//   commercial contents insurance        35               46.9
//   office contents insurance            16               54.6
//   how much is contents insurance…      14               40.7
//   store insurance cost                  8               26.8
//   business contents insurance cost      7               23.3
//   …and roughly a dozen more variants
//
// 394 impressions across the insurance cluster at an average position of 44,
// with the best at 23.3 — all currently served by ONE blog post and one money
// page. Bionic runs 41 cover-type pages. This closes that.
//
// ── E-E-A-T, WHICH MATTERS MORE HERE THAN ANYWHERE ─────────────────────────
// Insurance is a YMYL topic. Every page here is reviewed by our FCA-authorised
// partner (Arkwright, firm reference 434855) and that is stated visibly on the
// page as well as in the schema — schema must never claim a review the reader
// cannot see.
//
// ── WHAT NOT TO WRITE ──────────────────────────────────────────────────────
// We are an introducer, not an insurer or an FCA-authorised broker. Nothing
// here may read as a personal recommendation or as advice on which policy to
// buy. Describe what covers exist, what drives price, and what to check —
// then hand off to the FCA-authorised partner. Keep every premium figure as
// an explicit range with the drivers named, never a quote.

import type { ContentBlock, FAQItem } from './posts'

export interface Cover {
  slug: string
  name: string
  /** Short label for chips and breadcrumbs. */
  shortName: string
  title: string
  description: string
  cardBlurb: string
  /** Is this a legal requirement, effectively mandatory, or optional? */
  status: 'Legally required' | 'Effectively essential' | 'Widely recommended' | 'Situational'
  intro: ContentBlock[]
  /** What it covers, what it doesn't, what drives the price. */
  body: ContentBlock[]
  faqs: FAQItem[]
  /** Trades where this cover is the deciding one. Links into /trades. */
  keyTrades: string[]
  /** Sibling covers commonly bought alongside. */
  related: string[]
  guides: string[]
  updatedAt: string
}

export const COVERS: Cover[] = [
  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'business-contents-insurance',
    name: 'Business contents insurance',
    shortName: 'Contents',
    title: 'Compare Business Contents Insurance',
    description:
      'What business contents insurance covers, what it costs UK businesses in 2026, and the factors that actually drive your premium.',
    cardBlurb:
      'Covers the moveable things you use to trade — stock, equipment, furniture, fit-out.',
    status: 'Widely recommended',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Business contents insurance covers the moveable items you use to run your business: stock, tools, equipment, furniture, computers and your fit-out. It does not cover the building itself — that is buildings insurance, and if you lease your premises it is usually your landlord\u2019s responsibility rather than yours. Almost every business needs contents cover, and a large proportion of the ones that have it are insured for a figure set years ago and never revisited.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Covers what you could carry out of the building, not the building itself.',
          'Cost is driven mainly by your sum insured, your trade and your premises — not by turnover.',
          'Underinsurance is the most common and most expensive mistake; average clauses cut claims proportionally.',
          'Refrigerated stock deterioration is a separate extension and is frequently missing.',
        ],
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'What business contents insurance covers' },
      {
        type: 'paragraph',
        text:
          'A contents policy responds when the things you use to trade are damaged, destroyed or stolen. The standard perils are fire, flood, escape of water, storm, theft and malicious damage, and most policies can be extended to accidental damage. What counts as contents is broader than people assume: it includes your fit-out and any improvements you made to a leased space, which for a café or salon can be the single largest item on the schedule.',
      },
      {
        type: 'list',
        items: [
          'Stock and materials — including seasonal peaks, which is when a loss hurts most.',
          'Tools, plant and machinery kept at the premises.',
          'Computers, tills, EPOS and card terminals.',
          'Furniture, fixtures, fittings and shop or salon fit-out.',
          'Tenant\u2019s improvements — the money you spent making a leased unit usable.',
        ],
      },
      { type: 'heading', level: 2, text: 'What it does not cover' },
      {
        type: 'list',
        items: [
          'The building structure — that is buildings insurance, usually the landlord\u2019s on a leased site.',
          'Injury to customers or staff — that is public and employers\u2019 liability.',
          'Loss of income while you cannot trade — that is business interruption.',
          'Items away from the premises, unless you add goods in transit or all-risks cover.',
          'Wear, tear and gradual deterioration — insurance covers sudden events, not ageing.',
          'Refrigerated stock spoiling due to a breakdown, unless deterioration cover is specifically added.',
        ],
      },
      { type: 'heading', level: 2, text: 'What it costs' },
      {
        type: 'paragraph',
        text:
          'For a small business, contents cover typically runs somewhere between \u00a3100 and \u00a3400 a year, but that range is wide because the drivers vary enormously. The single biggest factor is your sum insured — the total value of everything you are covering. After that comes your trade classification and your premises.',
      },
      {
        type: 'table',
        caption: 'What actually moves a contents premium',
        headers: ['Factor', 'Why it matters'],
        rows: [
          ['Sum insured', 'The dominant driver. Insuring £50,000 of contents costs materially more than £15,000.'],
          ['Trade', 'A café with a commercial kitchen carries more fire risk than an office of the same size.'],
          ['Premises and location', 'Construction, flood risk and local crime figures all feed in.'],
          ['Security', 'Alarms, shutters and approved locks reduce premiums and are sometimes a condition of cover.'],
          ['Claims history', 'Recent claims raise the price; a clean record over several years lowers it.'],
          ['Excess', 'A higher voluntary excess reduces premium — but only take one you could actually afford.'],
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Underinsurance is the expensive mistake, not overpaying',
        text:
          'Most policies contain an average clause. If you insure £20,000 of contents when you actually hold £40,000, you are insured for half — and a £10,000 claim can be settled at £5,000, even though the loss was well within your sum insured. Value your contents at what it would cost to replace them today, at peak stock, not at what you paid.',
      },
      { type: 'heading', level: 2, text: 'Extensions worth asking about' },
      {
        type: 'list',
        items: [
          'Deterioration of refrigerated stock — essential for any food business, and routinely omitted.',
          'Glass — shopfront glazing is a frequent, irritating and cheap-to-cover claim.',
          'Business interruption — the cover that keeps you solvent while you cannot trade.',
          'Goods in transit — if stock or tools travel with you.',
          'Money — cash on the premises and in transit, relevant to any cash-taking business.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much is business contents insurance?',
        a: 'For a small business, typically £100–£400 a year, though the range is wide. Your sum insured is the biggest driver, followed by your trade and premises. A small office insuring £15,000 of IT and furniture sits at the bottom of that range; a restaurant insuring commercial kitchen equipment and a full fit-out sits well above it.',
      },
      {
        q: 'Do I need contents insurance if I rent my premises?',
        a: 'Almost certainly yes. Your landlord insures the building, not your things — and that includes any fit-out or improvements you paid for, which usually count as your contents rather than theirs. Check your lease: many require you to hold contents and liability cover to a stated minimum.',
      },
      {
        q: 'How do I work out my sum insured?',
        a: 'Add up what it would cost to replace everything today, brand new, at your peak stock level — not what you originally paid, and not the depreciated value. Include fit-out and tenant\u2019s improvements, which are the items most often forgotten. Then review it annually, because the figure drifts.',
      },
      {
        q: 'Is contents insurance the same as commercial contents insurance?',
        a: 'They usually mean the same thing — cover for the moveable contents of a business premises. "Business contents" and "commercial contents" are used interchangeably by insurers. What matters is what is on the schedule, not the label on the policy.',
      },
    ],
    keyTrades: ['convenience-stores', 'barbers-and-salons', 'cafes-and-coffee-shops'],
    related: ['office-contents-insurance', 'shop-insurance', 'business-interruption-insurance'],
    guides: ['business-contents-insurance-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'office-contents-insurance',
    name: 'Office contents insurance',
    shortName: 'Office contents',
    title: 'Office Contents Insurance Costs 2026',
    description:
      'What office contents insurance covers, typical UK costs in 2026, and how hybrid working changes what you should be insuring.',
    cardBlurb: 'Contents cover written for an office: IT, furniture, fit-out and equipment.',
    status: 'Widely recommended',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Office contents insurance is contents cover written for a low-hazard, IT-heavy environment. It is usually one of the cheaper covers a business buys, because an office carries far less fire and theft risk than a kitchen or a workshop — but it is also the cover most often left at a sum insured set when the business was half its current size.',
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'What an office actually needs covering' },
      {
        type: 'list',
        items: [
          'Desktops, laptops, monitors, servers and network equipment.',
          'Desks, chairs, storage and meeting room furniture.',
          'Fit-out and partitioning — often the largest single item in a leased office.',
          'Printers, AV equipment and kitchen appliances.',
          'Any physical records or files you could not simply reprint.',
        ],
      },
      { type: 'heading', level: 2, text: 'Hybrid working has changed the question' },
      {
        type: 'paragraph',
        text:
          'A meaningful share of an office\u2019s contents now spends part of the week somewhere else. A standard contents policy covers items at the premises; a laptop damaged at an employee\u2019s home or on a train is not automatically covered. If your team works hybrid, ask specifically about cover for equipment away from the premises — sometimes an extension, sometimes a separate all-risks section.',
      },
      {
        type: 'callout',
        variant: 'tip',
        title: 'Do not confuse contents cover with cyber cover',
        text:
          'Contents insurance replaces a stolen laptop. It does not respond to the data on it, the breach notification costs, or the business interruption that follows a ransomware incident. For an office-based business, cyber is usually the more likely large claim of the two.',
      },
      { type: 'heading', level: 2, text: 'What it costs' },
      {
        type: 'paragraph',
        text:
          'Office contents typically sits at the lower end of the \u00a3100\u2013\u00a3400 a year range for a small business, because the risk profile is favourable. The main variables are your sum insured, the security of the building, and whether you are in a multi-tenanted property where you have less control over access.',
      },
    ],
    faqs: [
      {
        q: 'Is office contents insurance worth it for a small team?',
        a: 'For most offices it is one of the cheapest covers on the schedule, and replacing a room of IT equipment out of cash flow is not something most small firms want to do. The more useful question is whether your sum insured is current — offices routinely grow their equipment and never update the figure.',
      },
      {
        q: 'Are staff laptops covered when working from home?',
        a: 'Not automatically. A standard contents policy covers items at the insured premises. Equipment away from the office usually needs an extension or an all-risks section. With hybrid working now normal, this is worth confirming in writing rather than assuming.',
      },
      {
        q: 'Does my landlord\u2019s insurance cover my office contents?',
        a: 'No. Your landlord insures the building structure. Your equipment, furniture and any fit-out you paid for are yours to insure. Many leases also require you to hold contents and liability cover to a stated minimum, so check the terms.',
      },
    ],
    keyTrades: ['offices-and-professional-services'],
    related: ['business-contents-insurance', 'cyber-insurance', 'professional-indemnity-insurance'],
    guides: ['business-contents-insurance-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'shop-insurance',
    name: 'Shop insurance',
    shortName: 'Shop',
    title: 'Shop Insurance: Cover & Cost 2026',
    description:
      'What shop insurance covers for UK retailers, what drives the cost, and the extensions retail businesses most often miss.',
    cardBlurb: 'A packaged policy for retail: stock, glass, money, liability and interruption.',
    status: 'Effectively essential',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Shop insurance is a packaged policy rather than a single cover. It bundles the things a retail business needs — stock, contents, glass, money, public and employers\u2019 liability, and usually business interruption — into one schedule. The convenience is real, but it also means the individual limits are easy not to read, and that is where retailers get caught.',
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'What is normally in the package' },
      {
        type: 'table',
        caption: 'Typical shop insurance sections',
        headers: ['Section', 'What it does'],
        rows: [
          ['Stock', 'Replaces stock lost to fire, flood, theft or malicious damage. Check it reflects peak, not average.'],
          ['Contents and fit-out', 'Shelving, counters, tills, refrigeration and any improvements you made.'],
          ['Glass', 'Shopfront glazing — a frequent claim and cheap to include.'],
          ['Money', 'Cash on the premises, in a safe, and in transit to the bank.'],
          ['Public liability', 'Injury to a customer on your premises.'],
          ['Employers\u2019 liability', 'Legally required as soon as you employ anyone, including family.'],
          ['Business interruption', 'Income while you cannot trade — the section that decides whether you reopen.'],
        ],
      },
      { type: 'heading', level: 2, text: 'The extensions retailers most often miss' },
      {
        type: 'list',
        items: [
          'Deterioration of refrigerated stock — a compressor failure over a bank holiday is a routine claim and a routine gap.',
          'Seasonal stock increase — many policies automatically uplift the sum insured for a defined period. Check the dates match your actual peak.',
          'Goods in the open or in outbuildings — often excluded or heavily sub-limited.',
          'Theft without forcible entry — commonly excluded, which matters for shoplifting and staff dishonesty.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Declare alcohol, tobacco and high-value stock accurately',
        text:
          'These materially change the theft risk and the sum insured. Understating them to reduce a premium is the kind of thing that gets a claim reduced or declined outright — and it will be checked after a loss, not before.',
      },
      { type: 'heading', level: 2, text: 'What it costs' },
      {
        type: 'paragraph',
        text:
          'Because shop insurance is a package, the range is wider than for a single cover. The drivers are your stock value at peak, your trade, your location and crime figures, your security, and whether you sell high-theft categories. Two shops of identical size on the same street can price very differently on stock mix alone.',
      },
    ],
    faqs: [
      {
        q: 'Is shop insurance a legal requirement?',
        a: 'The package as a whole is not, but employers\u2019 liability within it is legally required as soon as you employ anyone — including part-time and family members. Your lease will very often also require public liability and contents cover to a stated minimum, which makes the rest effectively compulsory in practice.',
      },
      {
        q: 'What is a reasonable sum insured for shop stock?',
        a: 'Your peak stock level, valued at replacement cost, not your average across the year. If your stock doubles for Christmas or a seasonal trade, insuring the average leaves you underinsured at exactly the moment a loss would hurt most. Check whether your policy includes an automatic seasonal uplift and when it applies.',
      },
      {
        q: 'Does shop insurance cover shoplifting?',
        a: 'Often not in the way retailers expect. Many policies cover theft only where there is forcible and violent entry, which excludes shoplifting during opening hours and staff dishonesty. Both can usually be added, but they are typically separate sections rather than part of the standard theft cover.',
      },
    ],
    keyTrades: ['convenience-stores', 'cafes-and-coffee-shops'],
    related: ['business-contents-insurance', 'public-liability-insurance', 'business-interruption-insurance'],
    guides: ['business-contents-insurance-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'public-liability-insurance',
    name: 'Public liability insurance',
    shortName: 'Public liability',
    title: 'Compare Public Liability Insurance Quotes',
    description:
      'What public liability insurance covers, what limit UK businesses need, and what it typically costs in 2026.',
    cardBlurb: 'Covers injury or damage caused to customers, visitors and the public.',
    status: 'Effectively essential',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Public liability covers you if your business injures someone or damages their property — a customer slipping on a wet floor, a delivery driver hurt on your forecourt, or damage caused while you are working at a client\u2019s site. It is not a legal requirement, but it is close to unavoidable in practice: landlords, clients, local authorities and event organisers routinely require it before they will deal with you.',
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'What limit do you need?' },
      {
        type: 'paragraph',
        text:
          'Limits are usually offered at \u00a31m, \u00a32m, \u00a35m and \u00a310m. The right answer is rarely a judgement call, because someone else usually specifies it for you. Check your lease, your client contracts, and any local authority or main contractor requirements before deciding — many specify \u00a35m as a minimum, and public sector work frequently requires \u00a310m.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The step up in limit is cheaper than people expect',
        text:
          'Moving from £1m to £5m of cover usually costs far less proportionally than the extra cover suggests, because large claims are rare. If your work brings you into contact with the public regularly, the higher limit is normally worth taking.',
      },
      { type: 'heading', level: 2, text: 'What it does not cover' },
      {
        type: 'list',
        items: [
          'Injury to your own employees — that is employers\u2019 liability, which is legally required.',
          'Harm caused by a product you sold — that is product liability, usually bought alongside.',
          'Financial loss caused by your professional advice or work — that is professional indemnity.',
          'Harm arising from a treatment you performed — that is treatment risk, essential for salons, clinics and gyms.',
          'Damage to your own property.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'The most common misunderstanding in small business insurance',
        text:
          'Public liability does not respond to a claim about the quality of your work or a treatment you carried out. A chemical burn from a colour service, a poor result from a beauty treatment, or a client\u2019s financial loss from your advice all sit outside it. If your business does any of those things, the cover you actually need is a different one.',
      },
      { type: 'heading', level: 2, text: 'What drives the price' },
      {
        type: 'list',
        items: [
          'Your trade — a scaffolder and a bookkeeper are not remotely comparable risks.',
          'Whether the public come to you, or you go to them.',
          'Turnover, as a proxy for exposure.',
          'The limit of indemnity you choose.',
          'Claims history over the last five years.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is public liability insurance a legal requirement in the UK?',
        a: 'No — unlike employers\u2019 liability, it is not required by law. But it is required by so many landlords, clients, contracts and licensing conditions that most businesses cannot trade normally without it. Check your lease and client contracts before deciding you do not need it.',
      },
      {
        q: 'How much public liability cover do I need?',
        a: 'Usually whatever your contracts specify rather than what feels sufficient. £1m is the common entry point, £5m is frequently specified by landlords and main contractors, and £10m is normal for public sector or large commercial work. Since the step up is proportionally cheap, err upwards if you deal with the public regularly.',
      },
      {
        q: 'Does public liability cover my staff?',
        a: 'No. Injury to your own employees falls under employers\u2019 liability insurance, which is legally required from the moment you employ anyone — including part-time, casual and family members. The two are separate covers and both are normally needed.',
      },
    ],
    keyTrades: ['cafes-and-coffee-shops', 'gyms-and-fitness', 'convenience-stores'],
    related: ['employers-liability-insurance', 'business-interruption-insurance', 'professional-indemnity-insurance'],
    guides: ['public-liability-insurance-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'employers-liability-insurance',
    name: 'Employers\u2019 liability insurance',
    shortName: 'Employers\u2019 liability',
    title: 'Compare Employers\u2019 Liability Insurance',
    description:
      'Employers\u2019 liability insurance is legally required for most UK employers. What it covers, the £5 million minimum, and the penalties for not having it.',
    cardBlurb: 'Legally required from the moment you employ anyone. £5m minimum.',
    status: 'Legally required',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Employers\u2019 liability is the one business insurance that is required by law. Under the Employers\u2019 Liability (Compulsory Insurance) Act 1969, most businesses must hold it from the moment they employ anyone, with a minimum limit of \u00a35 million. It covers claims from employees who are injured or become ill because of their work.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Required by law for most employers, with a £5 million statutory minimum.',
          'Applies to part-time, casual, temporary and often family staff — not just full-time employees.',
          'HSE can fine businesses for each day they trade without it.',
          'Most insurers issue £10 million as standard, because £5m is a floor rather than a target.',
        ],
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'Who counts as an employee' },
      {
        type: 'paragraph',
        text:
          'Broadly, anyone you direct and control counts, which is wider than a payroll list. Part-time staff, casual and seasonal workers, apprentices, students on placement and temporary staff generally all fall inside. Genuinely self-employed contractors normally do not, but the test is the working relationship rather than the label on the invoice \u2014 and getting that wrong is a common and costly error in trades that use subcontractors.',
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Family employees are not automatically exempt',
        text:
          'There is a limited exemption for some family businesses, but it is narrower than most owners assume and it does not apply to incorporated companies in the way people often think. If you employ relatives through a limited company, take advice rather than assuming you are exempt.',
      },
      { type: 'heading', level: 2, text: 'What happens if you do not have it' },
      {
        type: 'list',
        items: [
          'The Health and Safety Executive can fine a business for each day it trades uninsured.',
          'There are further penalties for failing to display or produce the certificate when asked.',
          'Any successful employee claim comes out of the business\u2019s own money, with no cover behind it.',
          'Directors can face personal consequences where the failure was deliberate.',
        ],
      },
      { type: 'heading', level: 2, text: 'What drives the price' },
      {
        type: 'paragraph',
        text:
          'Employers\u2019 liability is priced primarily on your wage roll and the hazard of the work. An office of ten people is a very different risk from a kitchen brigade or a roofing crew, and premiums reflect that gap starkly. Claims history matters, and so does documented health and safety \u2014 risk assessments, training records and accident books are things insurers ask about and price on.',
      },
    ],
    faqs: [
      {
        q: 'Do I need employers\u2019 liability if I only have one part-time member of staff?',
        a: 'Almost certainly yes. The requirement is triggered by employing anyone, not by employing a certain number or a certain contract type. Part-time, casual and temporary staff all normally count. The £5 million minimum applies regardless of how few people you employ.',
      },
      {
        q: 'Do I need it if I am the only director and have no staff?',
        a: 'Usually not — a company with a single director who is also the only employee is generally exempt. But the moment you take on anyone else, including casually, the requirement applies. If you are unsure whether someone counts, treat them as an employee until you have taken advice.',
      },
      {
        q: 'Is £5 million enough?',
        a: 'It is the legal minimum, and most insurers issue £10 million as standard because the difference in premium is small relative to the extra protection. Serious industrial injury claims can be very large, particularly where long-term care is involved, so the higher limit is normal rather than cautious.',
      },
    ],
    keyTrades: ['restaurants', 'care-homes', 'gyms-and-fitness'],
    related: ['public-liability-insurance', 'business-interruption-insurance'],
    guides: ['employers-liability-insurance-cost', 'employers-liability-insurance-requirements', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'professional-indemnity-insurance',
    name: 'Professional indemnity insurance',
    shortName: 'Professional indemnity',
    title: 'Compare Professional Indemnity Insurance',
    description:
      'What professional indemnity insurance covers, how claims-made policies and run-off cover work, and what limit UK firms actually need.',
    cardBlurb: 'Covers claims that your advice or work caused a client financial loss.',
    status: 'Effectively essential',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Professional indemnity, or PI, responds when a client says your advice, design or work caused them financial loss. For a professional services firm it is usually the cover that determines whether you can win work at all, because clients write minimum PI limits into their contracts and some regulators and professional bodies mandate it outright.',
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'Claims-made, and why that matters more than the price' },
      {
        type: 'paragraph',
        text:
          'PI is almost always written on a claims-made basis. That means the policy in force when the claim is <strong>made</strong> responds \u2014 not the one in force when you did the work. Two consequences follow, and both catch firms out.',
      },
      {
        type: 'list',
        items: [
          'Continuity matters enormously. A gap in cover can leave historic work unprotected even if you were insured when you did it.',
          'You need run-off cover if you stop trading, retire or sell the business. Claims can surface years after the work, and without run-off there is nothing to respond to them.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Check your retroactive date',
        text:
          'Your policy will have a retroactive date, and work carried out before it is not covered. When switching insurer, make sure the new policy picks up your original retroactive date rather than starting fresh — otherwise you silently lose cover for everything you have already delivered.',
      },
      { type: 'heading', level: 2, text: 'What limit do you need?' },
      {
        type: 'paragraph',
        text:
          'Start with your client contracts, not with what feels affordable. Many commercial contracts specify a minimum PI limit before a client will engage you, and professional bodies frequently set their own floor. Beyond contractual minimums, the sensible test is the largest single loss a client could plausibly suffer from your work \u2014 which for many firms is far larger than their fee.',
      },
      { type: 'heading', level: 2, text: 'Who needs it' },
      {
        type: 'list',
        items: [
          'Accountants, bookkeepers and tax advisers.',
          'Consultants, coaches and trainers giving advice a client acts on.',
          'Architects, surveyors, engineers and designers.',
          'IT and software firms, marketing agencies and recruiters.',
          'Anyone whose contracts specify a PI limit, which is increasingly most B2B service firms.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between professional indemnity and public liability?',
        a: 'Public liability covers physical injury or property damage — a visitor tripping in your office. Professional indemnity covers financial loss caused by your advice or work — a client losing money because your figures were wrong. They are entirely different claims and most professional firms need both.',
      },
      {
        q: 'Do I still need PI after I stop trading?',
        a: 'Yes, if you want protection for the work you already did. Because PI is claims-made, cover only responds if a policy is in force when the claim is made. Run-off cover keeps that protection alive after you cease trading, typically for six years, which reflects the usual limitation period for contract claims.',
      },
      {
        q: 'How much does professional indemnity cost?',
        a: 'It varies far more than most covers, because it is priced on your discipline, your fee income and the size of contracts you work on. A sole-trader bookkeeper and a structural engineering practice are not comparable. The limit you need is usually set by your contracts, so establish that first and price against it.',
      },
    ],
    keyTrades: ['offices-and-professional-services'],
    related: ['cyber-insurance', 'office-contents-insurance', 'public-liability-insurance'],
    guides: ['professional-indemnity-insurance-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'business-interruption-insurance',
    name: 'Business interruption insurance',
    shortName: 'Business interruption',
    title: 'Business Interruption Insurance Guide',
    description:
      'What business interruption insurance covers, how to set the indemnity period, and why most UK businesses set it far too short.',
    cardBlurb: 'Replaces lost income while you cannot trade. The cover that decides survival.',
    status: 'Widely recommended',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'Business interruption cover replaces the income you lose while you cannot trade after an insured event. It is the cover that decides whether a business reopens after a fire or a flood, and it is also the one most commonly set wrong \u2014 not by being absent, but by having an indemnity period far shorter than a real recovery takes.',
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'The indemnity period is the whole decision' },
      {
        type: 'paragraph',
        text:
          'The indemnity period is how long the policy will keep paying. Twelve months is the common default and it is frequently too short. Consider what actually has to happen after a serious fire: the site is made safe, loss adjusters attend, insurers agree the claim, you obtain planning or landlord consent where needed, the unit is stripped and rebuilt, the fit-out is replaced, equipment is re-ordered on current lead times, staff are re-recruited, and then trade has to rebuild to where it was. Twenty-four or thirty-six months is often more realistic.',
      },
      {
        type: 'callout',
        variant: 'info',
        title: 'The clock does not stop when you reopen',
        text:
          'Your income does not return to normal on the day the doors open again. A good indemnity period covers the recovery of trade as well as the closure itself — which is exactly the part businesses forget when they pick twelve months.',
      },
      { type: 'heading', level: 2, text: 'Extensions worth having' },
      {
        type: 'list',
        items: [
          'Denial of access — where you cannot reach your premises because of an incident next door or a cordon.',
          'Loss of utilities — where a failure of supply stops you trading.',
          'Supplier or customer extension — where an incident at a key supplier or customer hits your income.',
          'Additional increased cost of working — the money spent trading from somewhere else while you recover.',
        ],
      },
      { type: 'heading', level: 2, text: 'How the sum insured is calculated' },
      {
        type: 'paragraph',
        text:
          'Business interruption is usually written on gross profit as defined by the policy, which is not the same as the gross profit in your accounts \u2014 the insurance definition typically deducts only genuinely variable costs. Getting this wrong is a common route to underinsurance, and average clauses apply here as they do to contents. If your turnover has grown since you last set it, it is almost certainly out of date.',
      },
    ],
    faqs: [
      {
        q: 'How long should my indemnity period be?',
        a: 'Long enough to cover the full recovery, not just the closure. Work backwards from a total loss: making safe, agreeing the claim, consents, rebuild, fit-out, equipment lead times, re-recruiting, then rebuilding trade. For most businesses that is longer than twelve months, and 24 or 36 is common for anyone with a significant fit-out or specialist equipment.',
      },
      {
        q: 'Does business interruption cover a pandemic or a forced closure?',
        a: 'Generally only where the policy specifically includes an infectious diseases or notifiable disease extension, and the wording of those extensions varies considerably. Standard business interruption is triggered by physical damage at the premises. If closure risk without physical damage matters to you, it needs to be asked about specifically rather than assumed.',
      },
      {
        q: 'Is business interruption the same as loss of profits cover?',
        a: 'They are generally used to mean the same thing. What matters is the definition of gross profit in the policy wording, which is an insurance definition rather than an accounting one, and the indemnity period. Those two decide what you actually get paid.',
      },
    ],
    keyTrades: ['restaurants', 'cafes-and-coffee-shops', 'convenience-stores'],
    related: ['business-contents-insurance', 'shop-insurance', 'public-liability-insurance'],
    guides: ['business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'cyber-insurance',
    name: 'Cyber insurance',
    shortName: 'Cyber',
    title: 'Cyber Insurance for Small Business 2026',
    description:
      'What cyber insurance covers for UK small businesses, what it excludes, and why it is now the most likely large claim for an office-based firm.',
    cardBlurb: 'Breach response, business interruption and liability after a cyber incident.',
    status: 'Widely recommended',
    updatedAt: '2026-09-03',
    intro: [
      {
        type: 'paragraph',
        text:
          'For an office-based business, a cyber incident is now a more likely source of a large claim than a fire. Cyber insurance covers the cost of responding to one: the specialists who contain it, the legal and notification obligations that follow, the income lost while systems are down, and any liability to customers whose data was involved.',
      },
    ],
    body: [
      { type: 'heading', level: 2, text: 'What a cyber policy actually does' },
      {
        type: 'paragraph',
        text:
          'The most valuable part is usually not the money \u2014 it is the incident response. A good policy gives you access to a breach response team within hours: forensic investigators, legal advisers who know the UK GDPR notification obligations, and PR support. For a small business with no in-house security function, that access is worth more than the indemnity limit.',
      },
      {
        type: 'list',
        items: [
          'Incident response and forensic investigation.',
          'Legal costs and regulatory notification, including ICO obligations.',
          'Business interruption while systems are unavailable.',
          'Data restoration and system rebuild costs.',
          'Third-party liability where customer or supplier data was involved.',
          'Cyber extortion, subject to policy terms and legal constraints.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        title: 'Insurers now underwrite on your controls',
        text:
          'Multi-factor authentication, tested backups, patching and staff training are increasingly conditions of cover rather than discounts. If you declare controls you do not actually have, the claim is where that gets discovered. Answer the proposal form accurately, and fix the gaps it exposes — that is worth more than the policy.',
      },
      { type: 'heading', level: 2, text: 'What it does not cover' },
      {
        type: 'list',
        items: [
          'The hardware itself — a stolen or damaged laptop is a contents claim.',
          'Losses arising from known unpatched vulnerabilities you failed to address.',
          'Loss of value in your own intellectual property, in most wordings.',
          'Fines that are uninsurable as a matter of law, which varies by jurisdiction and penalty type.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a small business really need cyber insurance?',
        a: 'Small businesses are targeted precisely because their controls are weaker, and the response costs are largely fixed regardless of company size — forensic investigation and legal advice cost the same for a ten-person firm as a hundred-person one. That fixed cost is what makes the cover disproportionately useful at the small end.',
      },
      {
        q: 'Will cyber insurance pay a ransom?',
        a: 'Some policies include cyber extortion cover, but it is subject to terms and to legal constraints — payments to sanctioned entities are prohibited, for instance. Practically, the more valuable part of the policy is the response team that helps you avoid needing to pay by restoring from backups. Tested backups remain the best defence.',
      },
      {
        q: 'What do insurers expect us to have in place?',
        a: 'Commonly multi-factor authentication on email and remote access, backups that are tested and held separately from the main network, a patching routine, and some staff awareness training. These are increasingly conditions of cover rather than optional discounts, and they are worth having whether or not you buy the policy.',
      },
    ],
    keyTrades: ['offices-and-professional-services', 'care-homes'],
    related: ['professional-indemnity-insurance', 'office-contents-insurance', 'business-interruption-insurance'],
    guides: ['business-insurance-guide'],
  },
]

/* ────────────────────────────────────────────────────────────────────────── */

export function getAllCovers(): Cover[] {
  return [...COVERS]
}

export function getCoverBySlug(slug: string): Cover | undefined {
  return COVERS.find((c) => c.slug === slug)
}

export function getAllCoverSlugs(): string[] {
  return COVERS.map((c) => c.slug)
}

export function getRelatedCovers(cover: Cover, limit = 3): Cover[] {
  const explicit = (cover.related ?? [])
    .map(getCoverBySlug)
    .filter((c): c is Cover => Boolean(c) && c!.slug !== cover.slug)
  if (explicit.length >= limit) return explicit.slice(0, limit)
  const rest = COVERS.filter(
    (c) => c.slug !== cover.slug && !explicit.some((e) => e.slug === c.slug),
  )
  return [...explicit, ...rest].slice(0, limit)
}

export function coverSitemapEntries(baseUrl: string) {
  return COVERS.map((c) => ({
    url: `${baseUrl}/insurance/${c.slug}`,
    lastModified: new Date(c.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))
}