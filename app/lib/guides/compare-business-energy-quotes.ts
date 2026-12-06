import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'compare-business-energy-quotes',
  title: 'How to compare business energy quotes: unit rates, standing charges and the total cost',
  seoTitle: 'How to Compare Business Energy Quotes',
  description:
    'Compare business energy quotes on total annual cost, not the unit rate: the formula, 2026 benchmark rates, CCL and VAT, broker fees, and the traps to avoid.',
  category: 'energy-contracts',
  author: TEAM,
  publishedAt: '2026-11-11',
  updatedAt: '2026-11-11',
  related: ['business-energy-rates', 'business-electricity-standing-charges', 'how-business-utility-brokers-get-paid'],
  body: [
    {
      type: 'paragraph',
      text:
        'To compare business energy quotes properly, work out the **total annual cost of each one**: (unit rate × your yearly kWh) + (standing charge × 365), plus the Climate Change Levy and VAT. A quote with the lowest unit rate is not always the cheapest, because a high standing charge can wipe out the saving, especially for a small business that uses little energy. This guide shows the method, what a fair 2026 rate looks like, and the details that make two quotes look alike when they are not. You can also [see live prices for your own meters in about three minutes](/energy/instant-quote/).',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Annual cost = (unit rate × annual kWh) + (standing charge × 365) + CCL, then VAT on top.',
        'Compare quotes for the same start date, contract length and meter, using your real annual usage from your bill.',
        'In Q2 2026 small businesses paid on average about 28.6p per kWh for electricity and 4.9p for gas (DESNZ data, including CCL).',
        'Since 1 October 2024, suppliers must show any broker fee in the Principal Terms of your contract.',
        'There is no cooling-off period on a business energy contract, and a verbal agreement can be binding.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is in a business energy quote?',
    },
    {
      type: 'table',
      caption: 'The parts of a business energy quote',
      headers: ['Item', 'What it means', 'What to check'],
      rows: [
        ['Unit rate (p/kWh)', 'The price of each unit of energy you use', 'Whether it is a single rate or split day/night'],
        ['Standing charge (p/day)', 'A fixed daily charge, whatever you use', 'How much it adds over a year (× 365)'],
        ['Contract length', 'Usually 1 to 5 years', 'The start date matches your current end date'],
        ['Fixed or variable', 'Fixed holds both rates for the term; variable moves with the market', 'What happens to the price if the market moves'],
        ['Climate Change Levy (CCL)', 'A government tax per kWh, 0.801p from 1 April 2026', 'Whether it is included or added on top'],
        ['VAT', '20% for most businesses; lower for very low usage', 'Which rate the quote assumes'],
        ['Broker fee', 'What the supplier pays a broker, built into the rates', 'It is shown in the Principal Terms'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Gas and electricity are separate contracts with separate prices. Ofgem notes that business contracts are usually single-fuel, so compare each fuel on its own.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How to work out the annual cost of a quote',
    },
    {
      type: 'paragraph',
      text:
        'Octopus Energy sets out the basic sum as **(unit rate × annual kWh) + (standing charge × 365) = annual cost in pence**. To compare like for like, add the Climate Change Levy if your supply is not exempt, then VAT. Use the annual usage (kWh) printed on your bill, or the estimated annual consumption shown on your contract.',
    },
    {
      type: 'table',
      caption: 'Worked example (illustrative): 15,000 kWh of electricity a year at 27p/kWh with a 60p/day standing charge',
      headers: ['Line', 'Sum', 'Cost'],
      rows: [
        ['Energy used', '15,000 kWh × 27p', '£4,050.00'],
        ['Standing charge', '60p × 365 days', '£219.00'],
        ['Climate Change Levy', '15,000 kWh × 0.801p', '£120.15'],
        ['Total before VAT', '', '£4,389.15'],
        ['VAT at 20%', '', '£877.83'],
        ['Total a year', '', '£5,266.98'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Now compare it with a second quote at **25p/kWh but a 160p/day standing charge**. The energy costs £3,750 and the standing charge £584, so before CCL and VAT it comes to £4,334 against £4,269 for the first quote. The "cheaper" unit rate is the dearer contract at this usage. The higher your usage, the more the unit rate matters; the lower it is, the more the standing charge matters.',
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Use your own usage',
      text:
        "A quote's annual cost depends entirely on the kWh you put in. Using a supplier's estimate instead of the figure on your bill is the easiest way to make two quotes impossible to compare.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is a good business energy rate in 2026?',
    },
    {
      type: 'paragraph',
      text:
        'Government figures show what businesses actually paid, and they vary a lot by size. These averages come from DESNZ Quarterly Energy Prices (table 3.4.2) for Q2 2026, as published by Catalyst Commercial, and include the Climate Change Levy.',
    },
    {
      type: 'table',
      caption: 'Average prices paid by UK non-domestic users, Q2 2026 (p/kWh, including CCL). Source: DESNZ Quarterly Energy Prices via Catalyst Commercial, updated 29 September 2026.',
      headers: ['Business size', 'Electricity', 'Gas'],
      rows: [
        ['Very small', '38.36p', '9.31p'],
        ['Small', '28.59p', '4.86p'],
        ['Medium', '25.17p', '4.20p'],
        ['Large', '24.42p', '3.83p'],
        ['All non-domestic', '24.51p', '5.28p'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Those are averages across old and new contracts. For current prices, MoneySuperMarket\'s supplier panel averages for 1–12 October 2026 showed electricity at **26.1p to 28.4p per kWh** with standing charges of **58p to 173p a day**, and gas at **8.6p to 8.8p per kWh** with **44.9p to 67.3p a day**. Ofgem\'s January 2026 market report noted that very small businesses tend to pay more, partly because of higher credit risk and shorter contracts. Our [business energy rates guide](/blog/business-energy-rates/) goes into the benchmarks in more detail.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'CCL and VAT: make sure quotes treat them the same way',
    },
    {
      type: 'paragraph',
      text:
        'The **Climate Change Levy** main rate is **0.801p per kWh** from 1 April 2026 for both electricity and gas (GOV.UK). It is charged on most business supplies and VAT is added on top of it. Some quotes show it separately and some fold it into the unit rate, so check before you compare.',
    },
    {
      type: 'paragraph',
      text:
        'Most businesses pay **20% VAT**. Very low users can qualify for a reduced rate, and there are no CCL charges on those supplies: up to **33 kWh a day (or 1,000 kWh a month) of electricity** and **145 kWh a day (or 4,397 kWh a month) of gas**. Qualifying electricity in Great Britain currently has a temporary 0% rate. Our guide to [VAT and CCL on business energy](/blog/vat-and-climate-change-levy-on-business-energy/) explains who qualifies and the dates.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Broker fees: where to find them',
    },
    {
      type: 'paragraph',
      text:
        "Most brokers are paid by the supplier, through a small amount added to the unit rate or standing charge. Under Ofgem's rules, for contracts signed **on or after 1 October 2024**, suppliers must **clearly show any broker fee in the Principal Terms** of the contract, for every non-domestic customer, and give you the details if you ask. That applies whichever broker you use, so you can compare like with like. We explain how it works in [how business utility brokers get paid](/blog/how-business-utility-brokers-get-paid/).",
    },
    {
      type: 'paragraph',
      text:
        'If something goes wrong with a broker, Citizens Advice says a supplier-paid broker must belong to one of three redress schemes: the **Energy Ombudsman**, the **Utilities Intermediaries Association** or the **Dispute Resolution Ombudsman**. Since 2024, small businesses as well as microbusinesses can use them.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Six mistakes that make quotes look cheaper than they are',
    },
    {
      type: 'list',
      items: [
        '**Comparing unit rates only**, without the standing charge.',
        '**Different start dates.** A quote that starts before your current contract ends can trigger an exit fee from your current supplier.',
        '**Different contract lengths.** A one-year price and a three-year price are not the same product.',
        '**Different usage figures.** Make sure every quote uses the same annual kWh.',
        '**CCL or VAT in one quote and not the other.**',
        '**Missing the renewal window.** If your contract ends without a new one, you move onto out-of-contract or deemed rates, which Ofgem says are usually higher. See [deemed rates explained](/blog/deemed-rates-business-energy/).',
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'No cooling-off period',
      text:
        "Ofgem warns that business energy contracts have no cooling-off period, and a verbal agreement on a recorded call can be binding. Don't agree to anything on the phone until you have the written terms and have compared the total cost.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'When to compare',
    },
    {
      type: 'paragraph',
      text:
        'Most suppliers will price a renewal up to 12 months before your contract ends (British Gas and BG Lite up to 18 months), with the new contract starting on your end date, so there is no exit fee. If you are a microbusiness, your supplier must send renewal prices before the contract ends, and notice periods on rolling contracts are capped at 30 days. Our [contract end date checker](/energy/contract-end-date-checker/) shows when your window opens.',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'DESNZ Quarterly Energy Prices, table 3.4.2 (Q2 2026), via Catalyst Commercial Business Energy Cost Index, updated 29 Sep 2026. MoneySuperMarket, business energy tariff prices per kWh, October 2026 data. GOV.UK, Climate Change Levy rates, updated 27 Nov 2025. HMRC VAT Notice 701/19. Ofgem: Get a business energy contract; Third Party Intermediaries guidance; Ofgem confirms greater protection for businesses (5 Apr 2024). Octopus Energy, business electricity rates (19 Oct 2026). Citizens Advice, problems with your business energy supplier or broker. Prices are averages and examples, not quotes.',
    },
    {
      type: 'cta',
      heading: 'See your live business energy prices',
      text: 'Find your meters by postcode and compare live prices from UK suppliers, worked out on your real usage.',
      buttonLabel: 'Get my prices',
      href: '/energy/instant-quote/',
    },
  ],
  faqs: [
    {
      q: 'How do I compare business energy quotes?',
      a: 'Work out the total annual cost of each quote: unit rate × your annual kWh, plus the standing charge × 365, plus the Climate Change Levy, then VAT. Make sure each quote has the same start date, contract length and usage.',
    },
    {
      q: 'Is a lower unit rate always cheaper?',
      a: 'No. A lower unit rate with a much higher standing charge can cost more overall, especially if you use little energy. Always compare the total annual cost.',
    },
    {
      q: 'What is a good business electricity price per kWh in 2026?',
      a: 'DESNZ data shows small businesses paid about 28.6p per kWh on average in Q2 2026, including CCL. MoneySuperMarket’s supplier panel for early October 2026 showed about 26p to 28p per kWh, with standing charges from 58p to 173p a day.',
    },
    {
      q: 'Can I see what the broker is paid?',
      a: 'Yes. For contracts signed on or after 1 October 2024, suppliers must show any broker fee in the Principal Terms of the contract, and give you the details if you ask.',
    },
    {
      q: 'Is there a cooling-off period on business energy contracts?',
      a: 'No. Business energy contracts have no cooling-off period, and a verbal agreement can be binding, so check the written terms before you agree.',
    },
  ],
}
