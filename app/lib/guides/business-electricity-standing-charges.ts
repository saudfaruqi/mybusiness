import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'business-electricity-standing-charges',
  title: 'Business electricity standing charges explained (2026 UK guide)',
  seoTitle: 'Business Electricity Standing Charges',
  description:
    'What a business electricity standing charge covers, why it varies by region and meter, why it rose, and how to compare it with the unit rate.',
  category: 'energy-rates',
  author: TEAM,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['business-energy-rates', 'how-to-switch-business-energy-supplier'],
  body: [
    {
      type: 'paragraph',
      text:
        'A **business electricity standing charge** is a fixed daily amount you pay for each meter, whether you use any electricity or not. It covers costs that do not change with usage, mainly network charges, metering and the supplier\'s own running costs. On a negotiated fixed deal it is typically **40 to 60p a day** (indicative), and it matters most for businesses that use little electricity.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'The standing charge is paid every day per meter, on top of the unit rate for each kWh.',
        'It varies by **network region**, **meter type** and the **charging band** your site sits in.',
        'Network reforms from April 2022 moved some costs from the unit rate into fixed daily charges, pushing standing charges up.',
        'Always compare tariffs on **total annual cost**: unit rate times your kWh, plus the standing charge times 365.',
        'A low standing charge with a higher unit rate tends to suit only low-usage sites.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What does the standing charge cover?',
    },
    {
      type: 'paragraph',
      text:
        'Every electricity bill has two price elements: the **unit rate** (pence per kWh used) and the **standing charge** (pence per day). The standing charge recovers costs that stay roughly the same however much you use, including:',
    },
    {
      type: 'list',
      items: [
        '**Network costs.** Charges from the transmission system and your local distribution network operator (DNO) for keeping your site connected.',
        '**Metering.** The cost of providing, reading and maintaining your meter and data.',
        '**Supplier operating costs.** Billing, customer service and account management.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'How a supplier splits its costs between unit rate and standing charge is partly its own choice. That is why two quotes for the same meter can look very different line by line but end up close in total.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Why do standing charges differ by region and meter?',
    },
    {
      type: 'paragraph',
      text:
        'Great Britain is split into distribution network areas, and each network operator sets its own charges. The cost of maintaining cables in a dense city differs from a rural area, so the network part of your standing charge depends on **where your premises are**. Your MPAN (the long number on your bill) shows your network area: digits 9 and 10 of the full 21-digit number identify the distributor.',
    },
    {
      type: 'paragraph',
      text:
        'Your **meter type** matters too. Larger sites with half-hourly meters often pay separate capacity and metering charges, while smaller sites on standard meters see them rolled into one daily figure. Under the network charging rules, non-domestic sites are placed in **bands** based on their connection voltage and their consumption or capacity, and each band carries a different fixed charge.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Why did standing charges go up for businesses?',
    },
    {
      type: 'paragraph',
      text:
        "The biggest structural change was Ofgem's **Targeted Charging Review**. Part of the cost of running the networks, known as **residual charges**, used to be recovered mostly through the unit rate. Ofgem decided these should be recovered as **fixed charges** from households and businesses. For distribution charges this took effect in **April 2022**, with the transmission element following in **April 2023**.",
    },
    {
      type: 'paragraph',
      text:
        "Non-domestic sites were placed in bands, with a fixed charge per site per day for each band. Ofgem's own non-domestic market review noted that some charges changed from a unit price that varied with usage to a fixed daily rate per site, which **increased the standing charge**. The total cost to the network did not necessarily change, but more of it now arrives as a daily charge you cannot reduce by using less.",
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'No cap on business standing charges',
      text:
        "Ofgem's price cap, including its limit on standing charges, applies to households only. Business standing charges are whatever your contract says, or your supplier's deemed or out-of-contract rate if you have no contract.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do I compare the unit rate and standing charge together?',
    },
    {
      type: 'paragraph',
      text:
        'Work out the **total annual cost** for each tariff using your own annual kWh from your bill:',
    },
    {
      type: 'quote',
      text: 'Annual cost = (unit rate x annual kWh) + (standing charge x 365)',
    },
    {
      type: 'paragraph',
      text:
        'The worked example below is **illustrative only**. It uses two made-up tariffs with prices inside the indicative fixed ranges in our [business energy rates guide](/blog/business-energy-rates/): unit rates of 23 to 30p per kWh and standing charges of 40 to 60p a day. Figures exclude VAT and the Climate Change Levy.',
    },
    {
      type: 'table',
      caption: 'Illustrative comparison of two fixed tariffs. Not real quotes. Excludes VAT and CCL.',
      headers: ['Annual usage', 'Tariff A: 25p per kWh + 60p a day', 'Tariff B: 28p per kWh + 40p a day', 'Cheaper'],
      rows: [
        ['2,000 kWh', '£500 + £219 = £719', '£560 + £146 = £706', 'B by £13'],
        ['5,000 kWh', '£1,250 + £219 = £1,469', '£1,400 + £146 = £1,546', 'A by £77'],
        ['15,000 kWh', '£3,750 + £219 = £3,969', '£4,200 + £146 = £4,346', 'A by £377'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Tariff B saves **£73 a year** on standing charges (20p a day times 365) but costs **3p more on every kWh**. The break-even point is about **2,430 kWh a year** (£73 divided by 3p). Below that, the low standing charge wins. Above it, the lower unit rate wins, and the gap widens the more you use.',
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Work out your own break-even',
      text:
        'Take the difference in daily standing charges, multiply by 365, and divide by the difference in unit rates. If your annual usage is above the answer, choose the lower unit rate. If it is below, choose the lower standing charge.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'When does a low standing charge tariff make sense?',
    },
    {
      type: 'paragraph',
      text:
        'A tariff with a lower standing charge and a higher unit rate can suit sites where the meter is connected but barely used, for example:',
    },
    {
      type: 'list',
      items: [
        'A lock-up, storage unit or garage with lighting and little else.',
        'A seasonal business, such as a kiosk or holiday let reception, that is closed for months at a time.',
        'A second meter that only runs a sign, gate or alarm.',
        'Premises that are empty between tenants.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'For most trading businesses, such as an office, shop, salon, café or workshop, usage is high enough that the **unit rate matters more**. Choosing on standing charge alone would usually cost more over a year.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do I check my standing charge is fair?',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Find the standing charge on your bill. It is usually shown in pence per day, sometimes as a monthly total.',
        'Check whether you are on a fixed contract or on [deemed rates](/blog/deemed-rates-business-energy/). Out-of-contract standing charges are often **55 to 80p a day** (indicative).',
        'Check your [contract end date](/energy/contract-end-date-checker/) so you can compare deals before it ends.',
        'Work out your total annual cost and compare it against at least one fixed quote.',
        'Check the tax lines too. Our guide to [VAT and the Climate Change Levy](/blog/vat-and-climate-change-levy-on-business-energy/) explains which rates should apply.',
      ],
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        "Ofgem, Targeted Charging Review: decision and impact assessment (December 2019). Ofgem, CMP343 and CMP364 decision letters on transmission and distribution residual charges (2022). Ofgem, Non-domestic market review policy consultation (July 2023). Energy Networks Association, Who's my network operator. Price ranges are the indicative ranges published in our business energy rates guide. The worked example is illustrative and not a quote.",
    },
    {
      type: 'cta',
      heading: 'See your true annual cost',
      text: 'Send us a recent bill. We will compare unit rate and standing charge together against the market for your usage.',
      buttonLabel: 'Get my free benchmark',
      href: '/energy/',
    },
  ],
  faqs: [
    {
      q: 'What is a standing charge on business electricity?',
      a: 'It is a fixed daily charge per meter that you pay whether or not you use any electricity. It covers network, metering and supplier costs that do not change with usage.',
    },
    {
      q: 'How much is a business electricity standing charge?',
      a: 'Indicatively, around 40 to 60p a day on a negotiated fixed contract and 55 to 80p a day on deemed or out-of-contract rates. Your actual charge depends on region, meter type and supplier.',
    },
    {
      q: 'Why has my business standing charge gone up?',
      a: "A major reason is Ofgem's Targeted Charging Review, which from April 2022 moved some network costs out of the unit rate and into fixed daily charges per site. Coming off a fixed contract onto out-of-contract rates can also raise it.",
    },
    {
      q: 'Is there a cap on business standing charges?',
      a: "No. Ofgem's price cap applies to household energy only. Business standing charges are set by your contract or by your supplier's deemed rates.",
    },
    {
      q: 'Should I choose a business electricity tariff with a low standing charge?',
      a: 'Only if your usage is low. A lower standing charge usually comes with a higher unit rate, so it tends to suit only low-usage sites. Compare the total annual cost first.',
    },
  ],
}
