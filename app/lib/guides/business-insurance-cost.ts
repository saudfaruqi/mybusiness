import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'business-insurance-cost',
  title: 'How much does business insurance cost in the UK? 2026 prices by business size and cover',
  seoTitle: 'Business Insurance Cost UK 2026',
  description:
    'How much is business insurance? Sole traders typically spend £250–£499 a year, firms with 1–9 staff £1,000–£1,999. Costs by cover and business type for 2026.',
  category: 'insurance',
  author: ADVISORS,
  publishedAt: '2026-11-11',
  updatedAt: '2026-11-11',
  related: ['public-liability-insurance-cost', 'business-insurance-guide', 'business-contents-insurance-cost'],
  body: [
    {
      type: 'paragraph',
      text:
        'Most UK sole traders spend **£250 to £499 a year** on business insurance, and businesses with **1 to 9 employees** typically spend **£1,000 to £1,999**, according to a January 2026 survey for the Association of British Insurers (ABI). A single policy can cost much less: comparison data puts the median **public liability** premium at around **£78 to £88 a year**. What you pay depends on your trade, your staff, the covers you need and the limits you choose. [Compare quotes for your business](/insurance/).',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Median total insurance spend (ABI/Public First, 2026): sole traders £250–£499; 1–9 staff £1,000–£1,999; 10–49 staff £3,000–£4,999.',
        'Single covers are cheaper: median public liability about £78–£88 a year; professional indemnity about £78; employers’ liability about £223.',
        "Employers' liability is the only cover most businesses are legally required to hold, as soon as they employ someone.",
        'Trade and risk, staff numbers, cover limits, claims history and location drive the price.',
        "Advertised “from” prices are usually what the cheapest 10% of customers paid, not the average.",
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Business insurance cost by business size',
    },
    {
      type: 'table',
      caption: 'Estimated median annual spend on all business insurance. Source: ABI / Public First, Small Business, Big Risk (January 2026), survey of 1,002 SMEs, August 2025.',
      headers: ['Business size', 'Median spend a year'],
      rows: [
        ['Sole trader', '£250–£499 (47% spend under £250)'],
        ['1–9 employees', '£1,000–£1,999'],
        ['10–49 employees', '£3,000–£4,999'],
        ['50–249 employees', '£10,000–£19,999'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'The same research found that **28% of sole traders have no business insurance at all**, and that between a quarter and a third of accepted claims were only partly paid because the loss was bigger than the policy limit. Being underinsured is a bigger risk for most small firms than paying a little more for the right limit.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How much does each type of cover cost?',
    },
    {
      type: 'table',
      caption: 'Typical prices for individual covers, small UK businesses. Sources: MoneySuperMarket small business insurance page and Simply Business customer data, checked 11 November 2026. Comparison sites’ own pages vary, so treat these as rough medians.',
      headers: ['Cover', 'Typical price', 'Basis'],
      rows: [
        ['Public liability', 'about £78–£88 a year (median)', 'MoneySuperMarket; Simply Business data for cover up to £2m'],
        ["Employers' liability", 'about £223 a year (median)', 'MoneySuperMarket'],
        ['Professional indemnity', 'about £78 a year (median)', 'MoneySuperMarket'],
        ['Cyber (add-on)', 'about £156 a year', 'Simply Business, firms with under 10 staff and under £1m turnover'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Contents, stock, buildings, business interruption and vehicle cover vary too much by premises and value to give a reliable national figure. As a rough guide, Startups.co.uk puts contents and business interruption for a café at **£200 to £400 a year**. Our guide to [business contents insurance costs](/blog/business-contents-insurance-cost/) goes into more detail, and [public liability insurance costs](/blog/public-liability-insurance-cost/) breaks prices down by trade.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Business insurance cost examples',
    },
    {
      type: 'table',
      caption: 'Example premiums. Simply Business quotes are real customer examples; Startups.co.uk ranges are its rough guide. Checked 11 November 2026.',
      headers: ['Business', 'Covers', 'Price a year'],
      rows: [
        ['Mobile hairdresser, sole trader', '£1m public liability', '£58.30'],
        ['Domestic cleaner, sole trader', '£1m public liability', '£69.29'],
        ['Barber, limited company, 1 employee', '£2m PL, £10m EL, legal expenses, tools', '£304.97'],
        ['Electrician, limited company, 3 employees', '£10m EL, £2m PL, contract works, £100k legal expenses', '£1,183.47'],
        ['Builder, limited company, 11 employees', '£10m EL, £5m PL, contract works, legal expenses', '£4,705.69'],
        ['Café with 3 part-time staff', 'PL, EL, contents, business interruption', '£700–£900 (rough guide)'],
        ['Office consultancy', 'EL and professional indemnity', '£400–£1,200 (rough guide)'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What affects the price of business insurance?',
    },
    {
      type: 'list',
      items: [
        '**Your trade.** A tutor or consultant is a lower risk than a roofer or a builder.',
        '**Staff.** Employers’ liability is priced mainly on your wageroll and the type of work your staff do.',
        '**Cover limits.** £5m of public liability costs more than £1m, though not five times more.',
        '**Claims history.** Recent claims usually push the price up for several years.',
        '**Location and premises.** Flood risk, crime rates and building type affect property cover.',
        '**Turnover and contract size.** These matter for professional indemnity and some retail policies.',
        '**Excess.** A higher excess lowers the premium but means you pay more of each claim.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Which business insurance is a legal requirement?',
    },
    {
      type: 'paragraph',
      text:
        "If you employ anyone, you must hold **employers' liability insurance** of at least **£5 million** from an authorised insurer, and you can be fined up to **£2,500 for every day** you are not properly covered (GOV.UK). Commercial vehicles need at least third-party motor insurance. Other covers are not required by law, but clients, landlords, lenders and professional bodies often require public liability or professional indemnity. See our guide to [employers' liability insurance requirements](/blog/employers-liability-insurance-requirements/).",
    },
    {
      type: 'heading',
      level: 2,
      text: 'How to pay less without being underinsured',
    },
    {
      type: 'list',
      items: [
        '**Buy the covers together.** A combined policy is often cheaper than separate ones.',
        '**Pay annually** if you can; monthly payments can cost more overall.',
        '**Describe your business accurately.** Under-declaring turnover or activities can get a claim cut or refused.',
        '**Set limits from your real exposure**, including what your contracts ask for, not the cheapest option.',
        '**Compare at renewal.** Prices change daily, and loyalty is rarely rewarded.',
      ],
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        "ABI / Public First, Small Business, Big Risk: Tackling SME Underinsurance (January 2026). MoneySuperMarket, small business and tradesmen insurance pages (checked 11 Nov 2026). Simply Business, business insurance, public liability, employers' liability and cyber cost pages (updated July–November 2026). Startups.co.uk, small business insurance guide (updated 9 Jun 2026). GOV.UK, Employers' liability insurance. Prices are examples and averages, not quotes. Policies are arranged through our FCA-authorised insurance partner.",
    },
    {
      type: 'cta',
      heading: 'Compare business insurance quotes',
      text: 'Tell us what your business does and we will compare the covers you need through our FCA-authorised partner.',
      buttonLabel: 'Compare insurance',
      href: '/insurance/',
    },
  ],
  faqs: [
    {
      q: 'How much does business insurance cost in the UK?',
      a: 'An ABI survey published in January 2026 found sole traders typically spend £250–£499 a year on all their business insurance, and businesses with 1–9 employees £1,000–£1,999. A single public liability policy can cost under £100 a year.',
    },
    {
      q: 'How much does business insurance cost a month?',
      a: 'Single covers start at around £5 to £10 a month for low-risk sole traders. A business with staff and several covers typically pays from about £80 a month upwards.',
    },
    {
      q: 'Is business insurance a legal requirement?',
      a: "Employers' liability insurance is a legal requirement for most businesses with employees, with at least £5 million of cover. Other covers are optional by law but often required by clients, landlords or professional bodies.",
    },
    {
      q: 'Do sole traders need business insurance?',
      a: "Not by law unless they employ someone or use a vehicle for work. Most sole traders still hold public liability, and professionals giving advice usually need professional indemnity.",
    },
    {
      q: 'Is business insurance tax deductible?',
      a: 'Business insurance premiums are generally an allowable business expense. Check with your accountant how it applies to your business.',
    },
  ],
}
