import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'deemed-rates-business-energy',
  title: 'Deemed rates on business energy: what they are and how to get off them',
  seoTitle: 'Deemed Rates on Business Energy Explained',
  description:
    'What deemed, out-of-contract and rollover business energy rates are, why they cost more, what Ofgem rules say, and the steps to get off them this week.',
  category: 'energy-contracts',
  author: TEAM,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['when-can-you-switch-business-energy-supplier', 'how-to-switch-business-energy-supplier', 'business-energy-rates'],
  body: [
    {
      type: 'paragraph',
      text:
        'A **deemed rate** is the price a supplier charges when you use gas or electricity at a business premises **without having agreed a contract**, most often after moving in. **Out-of-contract** and **rollover** rates apply when a fixed deal has ended and nothing new was agreed. All three are usually far more expensive than a negotiated fixed contract, and you can normally leave them at any time.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Deemed rates apply when there is no contract at all. Out-of-contract rates apply under your old contract after its fixed term ends.',
        'Indicatively, deemed electricity runs at **33 to 45p per kWh** against **23 to 30p** on a negotiated fix.',
        'Ofgem requires deemed contract terms not to be **unduly onerous**, but there is no price cap on business energy.',
        'A microbusiness on an out-of-contract or rollover contract can switch at any time, with **no notice and no termination fee**.',
        'The fastest fix is usually to agree a fixed contract this week, with your current supplier or a new one.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What are deemed rates?',
    },
    {
      type: 'paragraph',
      text:
        "Under the Gas Act 1986 and the Electricity Act 1989, if you take gas or electricity from a supplier without a contract, a **deemed contract** is created automatically. Ofgem's guidance on deemed contracts (November 2023) says this normally happens when **any type of customer moves into new premises** and starts using energy without agreeing a contract. It can also happen when a contract is terminated and does not say what happens next.",
    },
    {
      type: 'paragraph',
      text:
        'Ofgem is clear that deemed rates and out-of-contract rates are **not the same thing**, even though suppliers and bills often blur the two.',
    },
    {
      type: 'table',
      caption: 'The three expensive defaults, and when each one applies.',
      headers: ['Rate type', 'When it applies', 'Can I leave?'],
      rows: [
        ['Deemed', 'You use energy at premises with no contract, for example after moving in', 'Yes, by agreeing a contract with that supplier or switching'],
        ['Out-of-contract', 'Your fixed term ended and your contract continues on default terms', 'Yes. Microbusinesses need give no notice and pay no termination fee'],
        ['Rollover', 'Your contract had a rollover clause and renewed automatically', 'Microbusinesses can switch at any time during the rollover, with no fee'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'How much more do deemed rates cost?',
    },
    {
      type: 'paragraph',
      text:
        'The table below uses the indicative ranges from our [business energy rates guide](/blog/business-energy-rates/). They are market ranges for benchmarking, not quotes.',
    },
    {
      type: 'table',
      caption: 'Indicative UK business energy prices, 2026. Ranges only, not a quote.',
      headers: ['', 'Negotiated fixed', 'Deemed or out-of-contract'],
      rows: [
        ['Electricity (per kWh)', '23 to 30p', '33 to 45p'],
        ['Gas (per kWh)', '7 to 9p', '10 to 14p'],
        ['Electricity standing charge (per day)', '40 to 60p', '55 to 80p'],
        ['Gas standing charge (per day)', '30 to 50p', '45 to 70p'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'As an illustration only: a business using 20,000 kWh of electricity a year would pay about **£5,000** in unit charges at 25p per kWh, and about **£7,600** at a deemed rate of 38p. That gap, before standing charges and taxes, is why the first few months on a deemed rate matter.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Why do deemed rates cost more?',
    },
    {
      type: 'paragraph',
      text:
        "Ofgem's guidance accepts that suppliers face higher costs and risks with deemed customers. They often know nothing about a new occupier, cannot predict how much energy they will use, and so cannot buy wholesale energy in advance at a fixed price. Bad debt risk is also higher. Ofgem says it would not usually treat it as unduly onerous for those extra costs to be reflected in deemed prices.",
    },
    {
      type: 'paragraph',
      text:
        'What suppliers cannot do is set deemed rates high simply to push customers onto contracts. Ofgem says that is **not a justification** for the level of deemed rates. It also expects suppliers to review their deemed rates at least once a quarter in most cases, and to publish them somewhere easy to find, such as their website.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do businesses end up on deemed rates?',
    },
    {
      type: 'list',
      items: [
        '**Moving into new premises.** The meter is live and you start using energy before anyone agrees a contract. This is the most common route. Our guide to [moving business premises](/blog/moving-business-premises-energy/) covers what to do on the day.',
        '**A contract ending with nothing agreed.** If the renewal letter is missed, the supply carries on under out-of-contract or rollover terms. Use our [contract end date checker](/energy/contract-end-date-checker/) to see where you are.',
        '**A change of business owner or legal entity.** If the business that signed the contract no longer exists at the premises, the new occupier may be treated as having no contract.',
        '**Supplier failure.** If a supplier leaves the market, customers move to a new supplier, and you should agree new terms with them promptly.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What do Ofgem rules say for microbusinesses?',
    },
    {
      type: 'paragraph',
      text:
        "Ofgem's supply licence conditions give extra protection to **microbusinesses**. A microbusiness is one that uses **less than 100,000 kWh of electricity** or **less than 293,000 kWh of gas** a year, or has **fewer than 10 employees** (or full-time equivalents) and an annual turnover or balance sheet of **no more than €2 million**.",
    },
    {
      type: 'list',
      items: [
        '**Renewal information.** Around 60 days before a fixed term ends, the supplier must send you the renewal terms, your current prices, your annual usage, and what will happen if you do nothing.',
        '**Out-of-contract contracts.** You can switch to another supplier at any time, you do **not** have to give notice, and you cannot be charged a termination fee.',
        '**Rollover contracts.** An automatic rollover cannot be longer than **12 months**. During the rollover you need give no notice to leave, and the supplier cannot charge a termination fee or raise your charges because you are leaving.',
        '**Your bills** must show the date your fixed term ends.',
      ],
    },
    {
      type: 'paragraph',
      text:
        "These microbusiness rules took their current form on 1 October 2022. Since 1 July 2024, Ofgem's **Standards of Conduct**, which require suppliers to treat customers fairly, apply to **all** business customers, not just microbusinesses. For deemed contracts, every supplier must take all reasonable steps to make sure the terms are **not unduly onerous** (supply licence condition 7.3).",
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'There is no price cap',
      text:
        "Ofgem's price cap covers household energy only. A deemed or out-of-contract business rate can be well above a fixed rate and still be lawful. The protection is your right to leave, so use it.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do I get off deemed rates?',
    },
    {
      type: 'paragraph',
      text:
        'Because a deemed contract has no fixed term, you can replace it whenever you agree a proper contract. You have two routes, and you can compare both at once.',
    },
    {
      type: 'list',
      items: [
        '**Agree a contract with your current supplier.** No switch is needed, so this can be the quickest way to stop paying deemed prices. Ask for their fixed prices in writing.',
        '**Switch to a new supplier.** You can usually do this at any time from a deemed or out-of-contract position. Our step-by-step guide explains [how to switch business energy supplier](/blog/how-to-switch-business-energy-supplier/).',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Either way, compare the **unit rate and standing charge together** over a full year of your usage. A deal that looks cheap per kWh can carry a high daily charge.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What should I do this week if I am on a deemed rate?',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Find your latest bill and look for the words **"deemed"**, **"out of contract"**, **"variable"** or **"rollover"**.',
        'Note your **MPAN** (electricity) and **MPRN** (gas), your annual kWh, and your current unit rates and standing charges.',
        'Take a **meter reading** today and send it to your supplier, so you are billed on actual usage rather than an estimate.',
        'Ask your current supplier for a fixed-price offer in writing.',
        'Get a market benchmark to compare against that offer.',
        'Agree a contract and confirm the start date in writing. Keep a copy of the principal terms.',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Keep your evidence',
      text:
        'If you think a deemed rate was applied wrongly, or you were not told your contract was ending, complain to the supplier in writing first. Microbusinesses can take an unresolved complaint to the Energy Ombudsman.',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'Ofgem, Guidance on Deemed Contracts (6 November 2023). Ofgem, Modification of the standard conditions of electricity supply licences, standard condition 7A Supply to Micro Business Consumers (decision 28 March 2022, effective 1 October 2022). Ofgem, Ofgem confirms greater protection for businesses (press release, 5 April 2024). Gas Act 1986, Schedule 2B and Electricity Act 1989, Schedule 6. Price ranges are the indicative ranges published in our business energy rates guide. General information, not legal advice.',
    },
    {
      type: 'cta',
      heading: 'Get off deemed rates this week',
      text: 'Send us your latest bill. We will check whether you are on deemed or out-of-contract prices and benchmark a fixed deal against the market.',
      buttonLabel: 'Get my free benchmark',
      href: '/energy/',
    },
  ],
  faqs: [
    {
      q: 'What is a deemed rate for business energy?',
      a: 'It is the price a supplier charges when you use gas or electricity at business premises without having agreed a contract, most often after moving in. It is usually much higher than a negotiated fixed rate.',
    },
    {
      q: 'Is a deemed rate the same as an out-of-contract rate?',
      a: 'No. Ofgem treats them differently. A deemed rate applies where there is no contract at all, while an out-of-contract rate applies under the terms of your existing contract after its fixed term has ended.',
    },
    {
      q: 'Can I leave a deemed contract at any time?',
      a: 'Yes. A deemed contract has no fixed term, so you can agree a contract with the current supplier or arrange a switch to another supplier whenever you are ready.',
    },
    {
      q: 'Do I have to pay a termination fee to leave an out-of-contract business energy deal?',
      a: 'If you are a microbusiness, no. Ofgem licence conditions say a microbusiness on an out-of-contract contract can switch at any time without giving notice or paying a termination fee.',
    },
    {
      q: 'How long can a business energy rollover contract last?',
      a: 'For a microbusiness, an automatic rollover cannot be longer than 12 months, and you can switch away during the rollover without a termination fee.',
    },
  ],
}
