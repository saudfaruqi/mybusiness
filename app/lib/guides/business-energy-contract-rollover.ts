import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'business-energy-contract-rollover',
  title: 'Business energy rollover and auto-renewal: your rights and how to avoid it',
  seoTitle: 'Business Energy Rollover & Auto-Renewal',
  description:
    'How business energy contracts roll over or auto-renew, the Ofgem rules protecting microbusinesses, what brokers must tell you, and how to stay in control.',
  category: 'energy-contracts',
  author: TEAM,
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  related: ['when-can-you-switch-business-energy-supplier', 'deemed-rates-business-energy', 'how-business-utility-brokers-get-paid'],
  body: [
    {
      type: 'paragraph',
      text:
        'A **rollover** is what happens when a fixed business energy contract ends and, because nothing new was agreed, the supplier moves you onto another contract automatically, usually at a higher price. Some contracts roll onto a new fixed term; others drop onto an out-of-contract or variable rate. Either way, the business did not choose the price it is now paying. This guide explains the rules, what has changed for brokers, and how to make sure your renewal is a decision rather than a default.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'For microbusinesses, a rollover contract cannot last more than 12 months, and you can leave a rollover at any time with no termination fee.',
        'A microbusiness never has to give more than 30 days’ notice to end a contract.',
        'Your supplier must send a renewal letter before your fixed term ends, showing your current prices, the new prices and your annual consumption.',
        'Since 1 October 2024, broker fees paid through your energy bill must be shown in the contract’s principal terms, for every business customer.',
        'Never sign a standing authority that lets anyone, supplier or broker, renew on your behalf without asking you each time.',
      ],
    },
    { type: 'heading', level: 2, text: 'How business energy rollover works' },
    {
      type: 'table',
      caption: 'What can happen at the end of a fixed contract if nothing new is agreed.',
      headers: ['What happens', 'What it means', 'Can I leave?'],
      rows: [
        ['Rollover onto a new fixed term', 'Your contract had a rollover clause and the supplier renews it automatically, normally at its own renewal price', 'Microbusinesses: yes, at any time, with no termination fee'],
        ['Out-of-contract rate', 'The fixed term ends and the supply carries on at the supplier’s default variable or out-of-contract rate', 'Yes. Microbusinesses need give no notice and pay no fee'],
        ['Deemed rate', 'Energy is used at premises with no contract at all, for example after moving in', 'Yes, by agreeing a contract or switching'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'There is no price cap on business energy, so rollover and out-of-contract rates are usually well above what a negotiated fixed contract would cost. Our guide to [deemed rates](/blog/deemed-rates-business-energy/) explains the most expensive of the three.',
    },
    { type: 'heading', level: 2, text: 'The rules that protect microbusinesses' },
    {
      type: 'paragraph',
      text:
        'Ofgem gives **microbusinesses** extra protection. You are usually a microbusiness if you have fewer than 10 employees and a turnover or balance sheet of no more than €2 million, or if you use less than 100,000 kWh of electricity or 293,000 kWh of gas a year.',
    },
    {
      type: 'list',
      items: [
        '**Renewal letter.** Before your fixed term ends, your supplier must write to you with your current prices, the prices you will pay if you do nothing, and your annual consumption. It must also tell you how to leave.',
        '**Notice of no more than 30 days.** A supplier cannot require more than 30 days’ notice from a microbusiness to end a contract.',
        '**Rollovers capped at 12 months.** If your contract does roll over, the new term cannot be longer than 12 months.',
        '**Leave a rollover at any time.** During a rollover, or once your fixed term has ended, you can switch with no notice and no exit fee.',
        '**No cooling-off period.** A business contract, including one agreed over the phone, can be binding straight away. Do not agree anything on a call until you have seen the terms.',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'No renewal letter yet?',
      text:
        'If your contract ends in the next two months and no renewal letter has arrived, chase your supplier. Not getting one is not a reason to be left on a higher rate, and you can complain if the supplier has not followed the rules.',
    },
    {
      type: 'paragraph',
      text:
        'Larger businesses do not get the microbusiness contract rules. Their renewal, notice and rollover terms are whatever the contract says, so read the termination clause before you sign. All business customers are covered by Ofgem’s Standards of Conduct, which require suppliers to treat them fairly.',
    },
    { type: 'heading', level: 2, text: 'Brokers and renewals: what has changed' },
    {
      type: 'list',
      items: [
        '**Commission must be shown.** For contracts signed on or after 1 October 2024, any broker fee paid through your energy bill must be stated in the contract’s principal terms. This applies to every business customer, not just microbusinesses. You can also ask your supplier for it.',
        '**Brokers must be in a dispute scheme.** Suppliers may only work with brokers that belong to a qualifying redress scheme. Since December 2024 the Energy Ombudsman has handled complaints about brokers from small businesses, once the broker’s own complaints process has run for eight weeks or reached deadlock.',
        '**Regulation is coming.** The government has said Ofgem will become the regulator for energy brokers, with powers to authorise them and order redress. It is planned, not yet in force.',
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Be careful with “we will handle your renewals” agreements',
      text:
        'Some broker agreements give the broker standing authority to sign renewals on your behalf. It sounds convenient, but it means a new contract, and a new commission, can be agreed without you seeing the price. Ask for every renewal to come to you for sign-off, in writing, with the commission shown.',
    },
    { type: 'heading', level: 2, text: 'How to avoid an unwanted rollover' },
    {
      type: 'list',
      items: [
        '**Know your end date.** Find it on your contract or latest bill, or use our [contract end date checker](/energy/contract-end-date-checker/), and put it in the diary with a reminder four months before.',
        '**Check for a rollover clause.** Look for words like “automatic renewal” or “rollover” in the terms, and note any notice you must give.',
        '**Compare before the renewal letter arrives.** Prices for a new contract can be locked in months ahead. A renewal offer is your supplier’s price, not the market’s.',
        '**Give notice in writing.** If you are leaving, send notice by email or letter and keep a copy. For a microbusiness, 30 days is the most you can be asked for.',
        '**Ask your broker three questions.** What commission is in this price? Which redress scheme are you in? Will you ever sign a renewal without asking me?',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Already rolled over? If you are a microbusiness you can usually switch straight away. See [when you can switch business energy](/blog/when-can-you-switch-business-energy-supplier/) for the timeline.',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'Ofgem: microbusiness factsheet on contract notice (30-day maximum from April 2015), guidance for microbusinesses, and its April 2024 decision extending broker-fee disclosure and Standards of Conduct to all non-domestic customers. Citizens Advice: switching your small business to a new energy supplier and microbusiness definitions. Energy Ombudsman: complaints about energy brokers. GOV.UK: Energy Independence Bill factsheet on regulating third-party intermediaries (November 2026).',
    },
    {
      type: 'cta',
      heading: 'Coming up for renewal, or already rolled over?',
      text: 'Send us your latest bill. We will tell you where you stand, benchmark your renewal offer against the market, and never renew anything without your say-so.',
      buttonLabel: 'Check my renewal',
      href: '/contact/',
    },
  ],
  faqs: [
    {
      q: 'Can my business energy contract renew automatically?',
      a: 'Yes, if your contract has a rollover clause. For microbusinesses, a rollover cannot last more than 12 months and you can leave it at any time with no termination fee. Larger businesses depend on their contract terms.',
    },
    {
      q: 'How much notice do I have to give to end my business energy contract?',
      a: 'A microbusiness can never be asked for more than 30 days’ notice. Once a fixed term has ended, or during a rollover, a microbusiness can switch with no notice at all. Larger businesses should check the termination clause in their contract.',
    },
    {
      q: 'Can I get out of a business energy rollover contract?',
      a: 'If you are a microbusiness, yes. You can switch supplier at any time during a rollover without paying a termination fee. Agree your new contract first so you move straight onto it.',
    },
    {
      q: 'Does my broker have to tell me their commission?',
      a: 'For contracts signed on or after 1 October 2024, any broker fee paid through your energy bill must be shown in the contract’s principal terms. You can also ask your supplier or broker for the amount.',
    },
    {
      q: 'Who do I complain to about an energy broker?',
      a: 'Start with the broker’s own complaints process. If it is not resolved within eight weeks, or you get a deadlock letter, a small business can take it to the Energy Ombudsman if the broker is in its scheme.',
    },
  ],
}
