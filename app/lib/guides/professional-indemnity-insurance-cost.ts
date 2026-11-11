import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'professional-indemnity-insurance-cost',
  title: 'How much does professional indemnity insurance cost? UK prices for 2026',
  seoTitle: 'Professional Indemnity Cost UK 2026',
  description:
    'Professional indemnity insurance costs small firms about £78 a year, from £6–£9 a month. Prices by cover level and profession, and who must hold it.',
  category: 'insurance',
  author: ADVISORS,
  publishedAt: '2026-11-11',
  updatedAt: '2026-11-11',
  related: ['business-insurance-cost', 'public-liability-insurance-cost', 'business-insurance-guide'],
  body: [
    {
      type: 'paragraph',
      text:
        'Professional indemnity (PI) insurance costs small UK businesses a median of **about £78 a year**, according to MoneySuperMarket, and insurers advertise prices **from around £6 to £9 a month** for freelancers and micro firms. Firms with bigger turnover, larger contracts or higher-risk work pay far more: a broker benchmark puts £5m of cover for an accountancy practice turning over £5m at **£5,000 to £50,000 a year**. Your profession, turnover, cover limit and claims history set the price. [Compare PI quotes](/insurance/professional-indemnity-insurance/).',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Median PI premium for small firms: about £78 a year (MoneySuperMarket).',
        '“From” prices: AXA from £6 a month, Simply Business from £6.74, Markel from £8, Hiscox from £8.50 (each the cheapest 10% or an example).',
        'The first £1m of cover is the most expensive part; extra cover above it usually costs proportionally less.',
        'PI is not a general legal requirement, but solicitors, accountants in practice, surveyors, architects and some FCA-regulated firms must hold it under their regulator’s rules.',
        'Clients often ask for a set PI limit in the contract, so check before you choose.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Professional indemnity “from” prices',
    },
    {
      type: 'table',
      caption: 'Advertised starting prices. These are what the cheapest customers paid or a stated example, not averages. Checked 11 November 2026.',
      headers: ['Insurer', 'From', 'Basis'],
      rows: [
        ['AXA', '£66 a year (or £6 a month by instalments)', 'Cheapest 10% of customers, January–March 2026'],
        ['Simply Business', '£6.74 a month (£80.80 a year)', 'Cheapest 10%, April–September 2026, cover up to £1m'],
        ['Markel Direct', '£8 a month', 'IT contractor with £50,000 of cover'],
        ['Hiscox', '£8.50 a month', 'Policies sold August 2025–August 2026'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Two real Simply Business examples show the spread: a sole-trader software developer paid **£96.60 a year** for £250,000 of PI, and a photography limited company with two staff paid **£412.62 a year** for £50,000 of PI plus public and employers’ liability.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Professional indemnity cost for larger firms',
    },
    {
      type: 'table',
      caption: 'Indicative annual premiums from Indemnity’s PI cost guide and benchmarks (updated 28 June 2026). Broker estimates, not quotes.',
      headers: ['Business', 'Cover limit', 'Estimated premium a year'],
      rows: [
        ['Low-risk management or marketing consultant', '£1m', 'from about £250'],
        ['IT consultancy, £2.5m turnover', '£5m', '£3,500–£25,000'],
        ['Accountancy practice, £5m turnover', '£5m', '£5,000–£50,000'],
        ['Design-and-build contractor, £7.5m turnover', '£5m', '£5,000–£20,000'],
        ['Recruitment firm, £15m turnover', '£10m', '£7,500–£35,000'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'How much professional indemnity cover do I need?',
    },
    {
      type: 'paragraph',
      text:
        'Start with what your contracts and your professional body require, then think about the largest claim a client could realistically bring: the value of a project, a client’s lost profits, or the cost of putting your work right. Indemnity notes that the first £1 million is the most expensive layer of cover, and Markel says there is often only a small difference in price between £500,000 and £1 million. Check too whether a policy limit applies to **each claim** or to **all claims in the year**: “any one claim” cover costs more because the full limit is available for each claim.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Who must have professional indemnity insurance?',
    },
    {
      type: 'table',
      caption: 'PI rules set by regulators (from each regulator’s own guidance)',
      headers: ['Profession', 'Regulator', 'Rule'],
      rows: [
        ['Solicitors', 'SRA', 'Qualifying insurance required: at least £3m any one claim for recognised and licensed bodies, £2m in other cases'],
        ['Chartered surveyors', 'RICS', 'Firms must hold PII; minimum £250,000 (turnover up to £100k), £500,000 (up to £200k), £1m above that'],
        ['Architects', 'ARB', 'Adequate and appropriate PII, with a minimum of £250,000 (exemptions for retired architects)'],
        ['Accountants in practice', 'ICAEW and other bodies', 'Members in public practice must hold qualifying PII; limits are set by fee income'],
        ['Some financial firms', 'FCA', 'Certain firms, such as insurance and mortgage intermediaries and principal firms, must hold PII'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'For everyone else, PI is not a legal requirement, but many clients, especially larger companies and public bodies, will not sign a contract without it. Consultants, IT and marketing firms, designers and others who give advice often find clients require it.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What affects the price of professional indemnity insurance?',
    },
    {
      type: 'list',
      items: [
        '**Your profession** and how many claims it produces across the industry.',
        '**Turnover and your largest contract**: bigger fees mean bigger potential claims.',
        '**Cover limit**, and whether it applies to each claim or in total.',
        '**Claims and complaints history.**',
        '**Retroactive date**: cover for past work costs more.',
        '**Work for clients in the USA**, which insurers price much higher.',
        '**Excess, staff numbers and your qualifications.**',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'PI is claims-made cover',
      text:
        'A PI policy pays claims made while it is in force, even for work done earlier. If you stop trading, ask about run-off cover, because a client can still claim for past work.',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'MoneySuperMarket, small business insurance (checked 11 Nov 2026). AXA, Simply Business (updated 6 Nov 2026), Hiscox and Markel Direct (9 Dec 2024) professional indemnity cost pages. Indemnity, PI insurance cost benchmarks (updated 28 Jun 2026). SRA Indemnity Insurance Rules (4 Nov 2025). RICS PII requirements UK v10 (from 1 Jul 2024). ARB PII FAQs. ICAEW PII regulations. FCA, professional indemnity insurance (updated 25 Feb 2026). Prices are examples, not quotes. Policies are arranged through our FCA-authorised insurance partner.',
    },
    {
      type: 'cta',
      heading: 'Compare professional indemnity cover',
      text: 'Tell us what you do and the limit your contracts need, and we will compare PI options through our FCA-authorised partner.',
      buttonLabel: 'Compare PI insurance',
      href: '/insurance/professional-indemnity-insurance/',
    },
  ],
  faqs: [
    {
      q: 'How much is professional indemnity insurance for a small business?',
      a: 'MoneySuperMarket puts the median at about £78 a year, and insurers advertise prices from around £6 to £9 a month for freelancers and micro firms. Larger firms with big contracts can pay thousands.',
    },
    {
      q: 'How much does £1 million professional indemnity insurance cost?',
      a: 'For a low-risk sole trader or consultant, typically from under £100 to a few hundred pounds a year. A broker benchmark puts a low-risk consultant from about £250 a year for £1m.',
    },
    {
      q: 'Is professional indemnity insurance a legal requirement?',
      a: 'Not generally, but some regulators require it: solicitors (SRA), chartered surveyors (RICS), architects (ARB), accountants in public practice and certain FCA-regulated firms. Clients often require it in contracts too.',
    },
    {
      q: 'What is the difference between professional indemnity and public liability?',
      a: 'Professional indemnity covers claims that your advice or work caused a client financial loss. Public liability covers injury to people or damage to their property.',
    },
    {
      q: 'Do freelancers need professional indemnity insurance?',
      a: 'Any freelancer who gives advice, designs, writes code or produces work a client relies on should consider it. Many clients will not sign a contract without it.',
    },
  ],
}
