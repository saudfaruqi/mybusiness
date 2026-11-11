import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'employers-liability-insurance-cost',
  title: "How much does employers' liability insurance cost? UK prices for 2026",
  seoTitle: "Employers' Liability Insurance Cost 2026",
  description:
    "Employers' liability insurance costs about £60 a year for one office worker and around £750 for five workers. How it's priced, £5m vs £10m, and how to pay less.",
  category: 'insurance',
  author: ADVISORS,
  publishedAt: '2026-11-11',
  updatedAt: '2026-11-11',
  related: ['employers-liability-insurance-requirements', 'business-insurance-cost', 'public-liability-insurance-cost'],
  body: [
    {
      type: 'paragraph',
      text:
        "Employers' liability insurance typically costs **around £60 a year for one office-based employee**, and Swoop's example costs put it at **around £210 for one worker** in other roles, rising to roughly **£750 a year for five workers**. MoneySuperMarket puts the median employers' liability premium at about **£223 a year**. The price depends mainly on your wageroll, the kind of work your staff do and your claims history. If you employ anyone, the law requires at least **£5 million** of cover. [Compare employers' liability quotes](/insurance/employers-liability-insurance/).",
    },
    {
      type: 'keyTakeaways',
      items: [
        "Median employers' liability (EL) premium: about £223 a year (MoneySuperMarket).",
        'Example costs: about £60 a year for one office worker, £210 for one worker in other roles, £750 for five workers (Swoop).',
        'Insurers usually price EL on your declared wageroll and the risk of the work, not just headcount.',
        'The legal minimum is £5m; most insurers sell £10m as standard.',
        'Fines for having no EL cover are up to £2,500 for every day.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: "Employers' liability insurance cost by number of employees",
    },
    {
      type: 'table',
      caption: "Example annual EL premiums. Source: Swoop example costs (reviewed 5 April 2026), indicative only.",
      headers: ['Staff', 'Typical annual premium', 'Per employee'],
      rows: [
        ['1 office worker', '£60', '£60'],
        ['1 worker (not office-based)', '£210', '£210'],
        ['3 workers', '£350', 'about £117'],
        ['5 workers', '£750', '£150'],
      ],
    },
    {
      type: 'paragraph',
      text:
        "Office and other low-risk staff cost far less to insure than people doing physical work. Simply Business advertises EL from **£9.59 a month** (£115.08 a year), which is what its cheapest 10% of customers paid between April and September 2026 for £10m of employers' liability alongside public liability.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'Real examples with employers’ liability included',
    },
    {
      type: 'table',
      caption: 'Customer examples from Simply Business’s insurance cost pages (updated 6 November 2026). Each is a combined policy, so the price is for all covers listed.',
      headers: ['Business', 'Covers', 'Price a year'],
      rows: [
        ['Barber, limited company, 1 employee', '£10m EL, £2m PL, legal expenses, tools', '£304.97'],
        ['Electrician, limited company, 3 employees', '£10m EL, £2m PL, contract works', '£1,183.47'],
        ['Builder, limited company, 11 employees', '£10m EL, £5m PL, contract works, legal expenses', '£4,705.69'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: "How is employers' liability insurance priced?",
    },
    {
      type: 'paragraph',
      text:
        'Most insurers apply a rate to your **declared annual wageroll**, with the rate set by the type of work. Building, manufacturing, agriculture and similar trades carry higher rates than office work. The main factors are:',
    },
    {
      type: 'list',
      items: [
        '**Wageroll and number of staff.** More wages and more people mean more exposure.',
        '**What your staff do.** Manual, site or machinery work costs more than desk work.',
        '**Claims history**, usually over the last three to five years.',
        '**Labour-only subcontractors**, who insurers often count as employees for EL.',
        '**Business structure and location.**',
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Declare your wageroll accurately',
      text:
        'Insurers usually check the wageroll at renewal. Under-declaring it to cut the premium can lead to an extra bill later, or problems if you need to claim.',
    },
    {
      type: 'heading',
      level: 2,
      text: '£5 million or £10 million of cover?',
    },
    {
      type: 'paragraph',
      text:
        "The legal minimum is **£5 million**, and HSE notes that it includes legal costs. Most insurers, including Simply Business, sell **£10 million** as standard, and the difference in price is usually small. Some contracts, especially in construction and public-sector work, ask for £10 million.",
    },
    {
      type: 'heading',
      level: 2,
      text: "Do I legally need employers' liability insurance?",
    },
    {
      type: 'paragraph',
      text:
        "Yes, as soon as you employ someone in England, Scotland or Wales, unless an exemption applies, for example a family business where every employee is a close relative and the business is not a limited company. You must display the certificate where staff can see it, which can be online. GOV.UK and HSE set the fines at up to **£2,500 a day** without cover and up to **£1,000** for not displaying or producing the certificate. Our guide to [employers' liability insurance requirements](/blog/employers-liability-insurance-requirements/) covers who counts as an employee and the exemptions.",
    },
    {
      type: 'heading',
      level: 2,
      text: "How to pay less for employers' liability insurance",
    },
    {
      type: 'list',
      items: [
        '**Buy it with public liability.** A combined policy is usually cheaper than two separate ones.',
        '**Describe each role accurately.** An admin role coded as manual work costs more than it should.',
        '**Keep a clean claims record** with good health and safety training and records.',
        '**Compare at every renewal.** Rates differ a lot between insurers for the same trade.',
      ],
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        "MoneySuperMarket, small business insurance (checked 11 Nov 2026). Simply Business, employers' liability insurance cost (updated 6 Nov 2026). Swoop, employers' liability insurance cost (reviewed 5 Apr 2026). SimplyQuote, how much does employers' liability insurance cost for tradesmen (17 Aug 2026). GOV.UK, Employers' liability insurance. HSE, ELCI Act 1969: a brief guide for employers (HSE40). Prices are examples, not quotes. Policies are arranged through our FCA-authorised insurance partner.",
    },
    {
      type: 'cta',
      heading: "Compare employers' liability cover",
      text: 'Tell us about your business and your staff and we will compare employers’ liability options through our FCA-authorised partner.',
      buttonLabel: 'Compare EL insurance',
      href: '/insurance/employers-liability-insurance/',
    },
  ],
  faqs: [
    {
      q: "How much is employers' liability insurance for one employee?",
      a: 'Around £60 a year for one office-based employee and around £210 for one worker in other roles, based on Swoop’s example costs. Your trade and claims history change the price.',
    },
    {
      q: "What is the average cost of employers' liability insurance?",
      a: 'MoneySuperMarket puts the median at about £223 a year. Small low-risk businesses can pay much less; larger or higher-risk businesses pay more.',
    },
    {
      q: "How is employers' liability insurance calculated?",
      a: 'Usually as a rate applied to your declared annual wageroll, set by the type of work your staff do, then adjusted for claims history and other risk factors.',
    },
    {
      q: "Is £5 million employers' liability enough?",
      a: '£5 million is the legal minimum. Most insurers sell £10 million as standard for little extra, and some contracts require it.',
    },
    {
      q: "Is employers' liability insurance cheaper with public liability?",
      a: 'Usually, yes. Most small businesses buy the two together on one policy, which tends to cost less than buying them separately.',
    },
  ],
}
