import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'cheap-business-broadband',
  title: 'Cheap business broadband: real 2026 prices, contract lengths and the catches to check',
  seoTitle: 'Cheap Business Broadband UK (2026)',
  description:
    'Business full fibre costs about £25–£55 a month and 5G from £14. What cheap deals include, contract lengths, price rises, fix times and the catches.',
  category: 'broadband',
  author: ADVISORS,
  publishedAt: '2026-11-11',
  updatedAt: '2026-11-11',
  related: ['business-broadband-vs-leased-line', 'pstn-switch-off-business'],
  body: [
    {
      type: 'paragraph',
      text:
        'Cheap business broadband in the UK costs roughly **£25 to £55 a month** for full fibre, depending on speed, and business 5G starts from about **£14 a month**, excluding VAT. The lowest prices usually come with a **24- or 36-month contract** and set price rises each April. Before you choose on price alone, check the repair time, whether a static IP is included, the set-up fee, and how much the price goes up during the contract. [Compare business broadband](/broadband/).',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Typical full fibre business prices (ex VAT, 24-month terms): 100 Mbps £25–£35, 500 Mbps £35–£45, 1 Gbps £40–£55 a month (Selectra).',
        'Most deals are 24 months; 36-month terms are usually cheaper per month.',
        'Since 17 January 2025, Ofcom rules say price rises in new contracts must be set out in pounds and pence before you sign, and the rules cover micro and small businesses too.',
        'Business tariffs typically promise a fix within 6 to 24 hours; only leased lines give a true 4-hour fix.',
        'The old phone network (PSTN) closes on 31 January 2027, so make sure any deal covers your phone lines too.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'How much does business broadband cost?',
    },
    {
      type: 'table',
      caption: 'Indicative monthly prices for UK small-business connections, excluding VAT. Sources: Selectra (2026), Three Business, Babble (9 January 2026).',
      headers: ['Connection', 'Typical price a month', 'Typical contract'],
      rows: [
        ['Full fibre 100 Mbps', '£25–£35', '24 months'],
        ['Full fibre 300 Mbps', '£30–£40', '24 months'],
        ['Full fibre 500 Mbps', '£35–£45', '24 months'],
        ['Full fibre 1 Gbps', '£40–£55', '24 months'],
        ['Business 5G (Three)', 'from £14', '24 months'],
        ['Leased line 100 Mbps (for comparison)', 'from about £200', '36 months'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Full fibre is now available to most premises: Selectra estimates around 85% of UK premises can order it. If your building cannot get it, business 4G or 5G is often the cheapest alternative, and it also works well as a backup line.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Examples of cheap business broadband deals',
    },
    {
      type: 'table',
      caption: 'Examples seen on providers’ websites on 11 November 2026. Prices exclude VAT and change often.',
      headers: ['Deal', 'Speed', 'Price a month', 'Contract'],
      rows: [
        ['Vodafone Business Full Fibre 900', 'up to 900 Mbps', '£22, rising to £24.93 from April 2027 and £27.86 from April 2028', '36 months'],
        ['Three Business 5G Broadband', '5G, unlimited data', '£14 (includes £5 off for Direct Debit), rising £1.60 each April', '24 months'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Notice that both prices go up during the contract. That is normal now, and the size of each rise is written into the deal. Work out what you will pay **over the whole term**, not just the first year.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Mid-contract price rises: what Ofcom requires',
    },
    {
      type: 'paragraph',
      text:
        "Since **17 January 2025**, Ofcom has required broadband and phone providers to set out any price rises in a new contract **in pounds and pence before you sign**, and has banned rises linked to inflation (CPI or RPI) or set as a percentage. The rule covers consumers and also **microenterprise, small enterprise and not-for-profit customers**; larger business contracts may not be covered. It applies to the core monthly price, not to add-ons or calls outside your bundle. Older contracts signed before the rule can still use formulas such as CPI plus 3.9%.",
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Read the price-rise clause',
      text:
        'Before you sign, find the clause that lists each price rise and its date, and check it is in pounds and pence. If a contract asks you to give up this protection, read it carefully first.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What you give up with the cheapest deals',
    },
    {
      type: 'table',
      caption: 'Business vs consumer broadband on the same fibre (Selectra and provider terms)',
      headers: ['Feature', 'Business tariff', 'Consumer tariff'],
      rows: [
        ['Repair target', 'Usually 6–24 hours, or next working day', 'Up to about 72 hours'],
        ['Static IP address', 'Often available; around £5–£10 a month', 'Rarely offered'],
        ['Traffic management at peak times', 'None', 'Possible'],
        ['Support', 'Dedicated business line', 'Shared consumer support'],
      ],
    },
    {
      type: 'list',
      items: [
        "**Fix times.** Some cheap business deals promise a fix within two or three working days. If you take card payments or run a booking system, a one-day outage costs more than the saving.",
        '**Static IP.** Needed for CCTV access, some card terminals, VPNs and servers. BT Business charges about £8.96 a month for one; some providers include it free.',
        "**Set-up fees.** Selectra says set-up on business full fibre is usually waived or capped at around £25, but some providers charge more. Check before comparing monthly prices.",
        '**Early termination charges.** Leaving early still costs money, even after a price rise you agreed to at the start.',
        '**Phone lines.** Most deals no longer include a traditional phone line; see below.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'How long are business broadband contracts?',
    },
    {
      type: 'paragraph',
      text:
        '**24 months** is the most common term. **36-month** contracts usually have a lower monthly price, and some providers such as Vodafone quote their headline prices on 36 months. Some 4G and 5G providers offer 12-month plans. Leased lines are normally three years, sometimes five. Put the end date in your diary: when a contract ends, the price can jump if you do nothing.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'The phone line switch-off in January 2027',
    },
    {
      type: 'paragraph',
      text:
        "Openreach is closing the old analogue phone network (PSTN) on **31 January 2027**. After that, a temporary emergency voice service is available only as a last resort, at a higher cost. Alarms, card terminals and lift phones that use a phone line can stop working, so check them when you switch broadband. Most businesses move to internet phone (VoIP) lines, which cost roughly £4 to £18 per user a month. Our [PSTN switch-off guide](/blog/pstn-switch-off-business/) has a checklist.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'Is cheap business broadband enough?',
    },
    {
      type: 'paragraph',
      text:
        'For a small office, shop or café, a full fibre business line at 150 to 500 Mbps with a next-day fix is usually enough, with a 4G or 5G router as backup if you cannot afford to be offline. If you rely on cloud systems all day, run many staff, or need guaranteed speeds both ways, compare a leased line: see [business broadband vs leased line](/blog/business-broadband-vs-leased-line/) and our [leased line cost calculator](/broadband/leased-line-cost-calculator/).',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'Selectra, small business broadband guide (2026). Vodafone Business broadband and Three Business 5G broadband pages (seen 11 Nov 2026). BT Business, CPI plus annual price increase 2026. Babble, leased line costs 2026 (9 Jan 2026). Ofcom, Prohibiting inflation-linked price rises statement (July 2024) and guidance (January 2025). ISPreview, Openreach post-January 2027 analogue switch-off measures (24 Sep 2026). Prices exclude VAT, are examples, and change often.',
    },
    {
      type: 'cta',
      heading: 'Compare business broadband',
      text: 'Tell us your postcode and what you need, and we will compare business broadband and phone options that are available at your premises.',
      buttonLabel: 'Compare broadband',
      href: '/broadband/',
    },
  ],
  faqs: [
    {
      q: 'How much is business broadband a month?',
      a: 'Full fibre business broadband typically costs £25 to £55 a month excluding VAT, depending on speed, and business 5G starts from about £14 a month. Leased lines start from about £200 a month.',
    },
    {
      q: 'What is the cheapest business broadband?',
      a: 'Business 4G or 5G is often the cheapest, from about £14 a month. The cheapest full fibre deals we saw started from about £22 a month on a 36-month contract, with set price rises each April.',
    },
    {
      q: 'How long are business broadband contracts?',
      a: 'Usually 24 months. 36-month contracts are often cheaper per month, and some 4G and 5G plans run for 12 months. Leased lines are normally three years.',
    },
    {
      q: 'Can my business broadband price go up mid-contract?',
      a: 'Yes, but for new contracts since 17 January 2025, Ofcom requires the rises to be set out in pounds and pence before you sign. The rules cover micro and small businesses as well as consumers.',
    },
    {
      q: 'Is business broadband better than home broadband?',
      a: 'It usually runs on the same fibre, but business tariffs add faster repair targets, static IP options, no peak-time traffic management and business support.',
    },
  ],
}
