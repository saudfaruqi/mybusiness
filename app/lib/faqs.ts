// lib/faqs.ts
//
// Plain data module — deliberately NO 'use client'.
//
// WHY THIS FILE EXISTS
// This data was previously exported from components/InfoSections.tsx, which
// is a client component. Anything exported from a 'use client' module becomes
// a *client reference* when a server component imports it — so the array
// arrived in app/page.tsx as a proxy, not a real array, and calling .map()
// on it threw:
//
//   "Attempted to call map() from the server but map is on the client."
//
// Shared data must live in a neutral module that neither side marks as
// client. Both the server component (for JSON-LD) and the client component
// (for the visible accordion) import from here, which also guarantees the
// schema and the rendered content can never drift apart — a requirement,
// since Google needs FAQ markup to match what users actually see.

export type Faq = { q: string; a: string }

export const HOMEPAGE_FAQS: Faq[] = [
  {
    q: 'Is business energy covered by the Ofgem price cap?',
    a: 'No. The Ofgem price cap applies to domestic customers only. Business energy contracts have no cap, which is why businesses that roll onto deemed or out-of-contract rates can pay significantly more than the negotiated market rate.',
  },
  {
    q: 'What are deemed or out-of-contract rates?',
    a: 'When a fixed business energy contract ends without a new one agreed, your supplier moves you onto deemed or out-of-contract rates. These are typically the most expensive rates a supplier offers. Check your bill for the words "deemed", "variable", "rollover" or "out of contract".',
  },
  {
    q: 'How is mybusinessdeals paid?',
    a: 'We are paid a commission by the supplier when you take out a contract, never by you.',
  },
  {
    q: 'Do I have to switch supplier?',
    a: 'No. A benchmark review shows you what your rate should be against the current market. If your existing deal is competitive we will tell you so. Many of our best outcomes are renegotiated with a customer\u2019s existing supplier.',
  },
  {
    q: 'How long does a business energy switch take?',
    a: 'Most business energy switches complete within two to four weeks of the contract being signed, though timing depends on your supplier and your current contract end date.',
  },
]

export const ENERGY_FAQS: Faq[] = [
  {
    q: 'How long does switching business energy take?',
    a: 'Most business energy switches complete within two to four weeks of signing. Your new supply usually starts on your current contract end date, so there is no overlap and no gap.',
  },
  {
    q: 'Will my energy supply be interrupted when I switch?',
    a: 'No. Switching supplier is a change of billing arrangement, not a change of physical supply. The same cables and pipes deliver your gas and electricity, so there is no interruption at any point.',
  },
  {
    q: 'Can I switch business energy mid-contract?',
    a: 'Usually not without a charge. Most business energy contracts run for a fixed term and cannot be exited early without a fee. However, you can agree a new contract in advance to start when your current one ends \u2014 many suppliers let you lock in rates up to 12 months ahead.',
  },
  {
    q: 'Do I need to give my supplier a termination notice?',
    a: 'Microbusinesses no longer need to serve a termination notice to switch, following Ofgem\u2019s Microbusiness Strategic Review. Larger businesses may still have notice requirements in their contract terms, so check your agreement or ask us to check it for you.',
  },
  {
    q: 'What are deemed and out-of-contract rates?',
    a: 'If a fixed contract ends without a replacement agreed, your supplier moves you onto deemed or out-of-contract rates. These are typically a supplier\u2019s most expensive rates, and there is no price cap on business energy to limit them. Look for "deemed", "variable", "rollover" or "out of contract" on your bill.',
  },
  {
    q: 'What information do I need to get a business energy quote?',
    a: 'Your business postcode, approximate monthly or annual consumption, and your contract end date if you know it. The quickest route is to upload a recent bill \u2014 it contains your meter numbers, unit rates and contract dates, which lets us benchmark accurately rather than estimate.',
  },
]

export const INSURANCE_FAQS: Faq[] = [
  {
    q: 'Is employers\u2019 liability insurance a legal requirement?',
    a: 'Yes. Under the Employers\u2019 Liability (Compulsory Insurance) Act 1969, most UK businesses with employees must hold at least \u00a35 million of employers\u2019 liability cover. This includes part-time, casual and temporary staff. Some family businesses where all employees are close relatives are exempt.',
  },
  {
    q: 'Do I need public liability insurance?',
    a: 'Public liability insurance is not a legal requirement for most businesses, but it is often a contractual one \u2014 many clients, landlords and local authorities will not work with you without it. It covers claims from members of the public for injury or property damage connected to your business.',
  },
  {
    q: 'What is the difference between public liability and professional indemnity?',
    a: 'Public liability covers physical injury or property damage caused by your business activities. Professional indemnity covers financial loss caused by your advice, designs or professional services. If you advise clients or produce work for them, you generally need both.',
  },
  {
    q: 'When should I start looking at my renewal?',
    a: 'Around four to six weeks before your renewal date. That is enough time to compare the market properly without deadline pressure, and it avoids being auto-renewed onto terms you have not reviewed.',
  },
  {
    q: 'Will switching insurer affect an ongoing claim?',
    a: 'An existing claim stays with the insurer you held cover with when the incident occurred. You should always declare open claims when getting new quotes \u2014 non-disclosure can invalidate a policy.',
  },
  {
    q: 'Is your insurance comparison service free?',
    a: 'Yes. We are paid a commission by the insurer or provider when you take out a policy, never by you.',
  },
]

export const WASTE_FAQS: Faq[] = [
  {
    q: 'Do I legally need a commercial waste contract?',
    a: 'Yes. Under the Environmental Protection Act 1990, UK businesses have a legal Duty of Care for the waste they produce. You must ensure it is handled by a registered waste carrier and disposed of correctly. Household collections cannot legally be used for business waste.',
  },
  {
    q: 'What is a waste transfer note and do I need one?',
    a: 'A waste transfer note is the written record of waste passing from your business to a licensed carrier. You need one for every transfer and must keep copies for at least two years \u2014 three years for hazardous waste. Failing to produce them on request can result in a fine.',
  },
  {
    q: 'How do I know if my waste is classed as hazardous?',
    a: 'Hazardous waste includes chemicals, solvents, oils, batteries, fluorescent tubes and certain electrical equipment. It requires specialist handling, a consignment note rather than a standard transfer note, and a registered hazardous waste carrier. If you are unsure, we can review what your business produces.',
  },
  {
    q: 'Can I cut costs by recycling more?',
    a: 'Often, yes. Segregated recycling is usually cheaper per lift than general commercial waste because it has resale value and avoids landfill tax. Reviewing what actually goes into your general bin is one of the quickest ways to reduce a waste bill.',
  },
  {
    q: 'How quickly can collections start?',
    a: 'Most commercial waste collections can be arranged within one to two weeks, including bin delivery. Skip hire and one-off clearances can usually be booked sooner.',
  },
  {
    q: 'Can I change collection frequency later?',
    a: 'Usually yes. Many businesses find volumes change seasonally. We can build flexibility into the contract so you are not paying for collections you do not need.',
  },
  {
    q: "What's the best price for business waste management?",
    a: 'There is no single best price \u2014 the best deal is the cheapest quote for a bin size and collection frequency that matches your actual volumes, from a registered carrier, with no hidden container-rental or admin fees. Comparing quotes from multiple providers against your postcode, bin size and waste type is the only reliable way to find the best business waste management price for your business, rather than accepting the first quote you are offered.',
  },
]

export const BROADBAND_FAQS: Faq[] = [
  {
    q: 'How long does switching business broadband take?',
    a: 'A switch between providers on the same network typically takes two to four weeks. Installing a new line, or a leased line, takes longer \u2014 often 30 to 90 working days, depending on whether civil works are needed at your premises.',
  },
  {
    q: 'Will my internet be down during the switch?',
    a: 'A like-for-like switch on the same infrastructure is usually completed with minimal or no downtime. Where new infrastructure is being installed, the existing service can normally run until the new one is live so there is no gap.',
  },
  {
    q: 'What is the difference between business broadband and a leased line?',
    a: 'Standard business broadband is a shared connection with asymmetric speeds \u2014 downloads faster than uploads \u2014 and best-efforts support. A leased line is a dedicated, uncontended connection with symmetric speeds and a contractual service level agreement including guaranteed fix times. Leased lines cost more but suit businesses that cannot tolerate downtime.',
  },
  {
    q: 'Can I keep my existing phone number?',
    a: 'In most cases yes \u2014 numbers can usually be ported to a new provider, and porting is normally arranged alongside the broadband switch. Timings vary between providers.',
  },
  {
    q: 'What speed does my business actually need?',
    a: 'It depends on how many people are online at once and what they do. Email, web and card payments need far less than video conferencing, cloud backups or hosting your own systems. Upload speed usually matters more than businesses expect, particularly for video calls and cloud file sync.',
  },
  {
    q: 'How long are business broadband contracts?',
    a: 'Most business broadband contracts run for 12 to 36 months, and leased lines are commonly 36 to 60 months. Longer terms usually mean lower monthly costs. We tell you the term alongside the price so you can weigh the trade-off.',
  },
]

export const PARTNER_FAQS: Faq[] = [
  {
    q: 'How much do I actually earn as a referral partner?',
    a: 'You earn 50% of the value of every deal we close from your referral. On a typical £1,200 energy deal that\u2019s around £600, with no cap on how many clients you refer.',
  },
  {
    q: 'Is there any cost to join the partner programme?',
    a: 'No. Joining is free and there is no minimum commitment.',
  },
  {
    q: 'Do I have to sell anything as a partner?',
    a: 'No. Your only job is the introduction. We handle every conversation, quote and negotiation with the client.',
  },
  {
    q: 'How do I track the status of leads I refer?',
    a: 'You get your own CRM login and can see each lead\u2019s status from first contact through to completion.',
  },
  {
    q: 'When do referral partners get paid?',
    a: 'You are paid your 50% share once the deal completes and commission clears. We confirm the exact schedule when you join.',
  },
  {
    q: 'What kind of clients should I refer?',
    a: 'Any UK business — especially those out of contract, on rollover rates, or that have recently moved premises. If they get a business energy bill, they\u2019re a fit.',
  },
  {
    q: 'Is my client relationship protected?',
    a: 'Yes. We work in the background and to your standards. You stay the trusted adviser; we just deliver the saving.',
  },
  {
    q: 'How can you afford to pay 50%?',
    a: 'Suppliers pay us to place business. We\u2019d rather share that generously with partners who send us quality clients than spend it chasing cold leads.',
  },
]