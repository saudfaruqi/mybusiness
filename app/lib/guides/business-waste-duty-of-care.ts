import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'business-waste-duty-of-care',
  title: 'Waste duty of care for businesses: transfer notes, carriers and Simpler Recycling',
  seoTitle: 'Business Waste Duty of Care: UK Guide',
  description:
    'The business waste duty of care explained: who it applies to, waste transfer notes, checking carriers, penalties, and Simpler Recycling rules for England.',
  category: 'waste',
  author: ADVISORS,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['commercial-waste-collection-cost', 'commercial-bin-sizes-and-prices'],
  body: [
    {
      type: 'paragraph',
      text:
        'Every business that produces waste has a legal **duty of care** under section 34 of the Environmental Protection Act 1990. In practice that means storing waste safely, giving it only to an authorised carrier, describing it accurately on a **waste transfer note**, and keeping those notes for at least **two years**. In England, most workplaces must also separate recycling under **Simpler Recycling** rules that started on 31 March 2025.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'The duty of care applies to every business, charity and public body that produces, stores, moves or disposes of waste.',
        'You need a waste transfer note (or equivalent document) for waste leaving your premises. Keep it for 2 years, or 3 years for hazardous waste consignment notes.',
        'Check your carrier is registered with the Environment Agency (or NRW, SEPA or NIEA) before handing over any waste.',
        'Breaking the duty of care is a criminal offence with no upper limit on fines. Failing to produce a transfer note can bring a £300 fixed penalty.',
        'In England, workplaces with 10 or more full-time equivalent staff have had to separate food, paper and card, other dry recyclables and general waste since 31 March 2025. Micro-firms follow from 31 March 2027.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is the waste duty of care?',
    },
    {
      type: 'paragraph',
      text:
        'The duty of care is set out in **section 34(1) of the Environmental Protection Act 1990**. The government code of practice says it applies to anyone who produces, imports, carries, keeps, treats or disposes of controlled waste, or who controls it as a dealer or broker. That covers almost every business: an office producing paper and food waste is a waste holder in the same way as a factory.',
    },
    {
      type: 'paragraph',
      text: 'Under the code, you must take all reasonable steps to:',
    },
    {
      type: 'list',
      items: [
        'Stop your waste being dumped, treated or disposed of illegally or in a way that causes harm.',
        'Stop it escaping your control, for example bins overflowing or blowing across a yard.',
        'Hand it only to someone authorised to take it.',
        'Give an accurate written description of the waste when it changes hands.',
        'Apply the **waste hierarchy**: prevent, reuse and recycle before disposal.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Your duty does not end when the lorry leaves. If your waste is later fly-tipped and you cannot show you took reasonable steps, such as checking the carrier, you can still be held responsible.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is a waste transfer note?',
    },
    {
      type: 'paragraph',
      text:
        'A waste transfer note is the written description of non-hazardous waste that passes from you to someone else. GOV.UK says you need one, or a document with the same information such as an invoice, for each load of waste leaving your premises. For regular collections, a **season ticket** can cover repeated transfers of the same waste for up to a year. Hazardous waste needs a **consignment note** instead.',
    },
    {
      type: 'paragraph',
      text: 'The code of practice says the note must include:',
    },
    {
      type: 'list',
      items: [
        'A description of the waste, its classification code (List of Waste or EWC code), quantity and how it is contained.',
        'The time and place of the transfer, and your SIC code.',
        'Names, addresses and signatures of both parties, their roles and any registration or permit numbers.',
        'A declaration that you have applied the waste hierarchy.',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Ask your collector for the paperwork',
      text:
        'A reputable waste company will issue transfer notes or an annual season ticket as part of the service, often electronically. If yours has never sent one, ask for it. You are the one who has to produce it if an inspector asks.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How long do you keep waste transfer notes?',
    },
    {
      type: 'table',
      caption: 'Record keeping periods under the waste duty of care code of practice',
      headers: ['Document', 'Keep for'],
      rows: [
        ['Waste transfer note (non-hazardous)', '2 years from the transfer'],
        ['Season ticket (regular non-hazardous collections)', '2 years after the last transfer it covers'],
        ['Hazardous waste consignment note (producer)', '3 years'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do you check a waste carrier is registered?',
    },
    {
      type: 'paragraph',
      text:
        "Anyone who carries waste as part of a business must be registered. Before you hand over waste, search the carrier's name or registration number on the public register for your nation:",
    },
    {
      type: 'list',
      items: [
        '**England**: Environment Agency public register of waste carriers, brokers and dealers.',
        '**Wales**: Natural Resources Wales (NRW) public register.',
        '**Scotland**: Scottish Environment Protection Agency (SEPA) register.',
        '**Northern Ireland**: Northern Ireland Environment Agency (NIEA) register.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Check that the registration is current and that the name matches the company on your invoice. Keep a note or screenshot of the check with your waste records. The cheapest quote from an unregistered "man with a van" is a common route to fly-tipping, and the fine can land on you.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What are the penalties for breaching the duty of care?',
    },
    {
      type: 'paragraph',
      text:
        'Breaching the duty of care is a **criminal offence**. The code of practice states that fines on conviction have no upper limit. Regulators can also issue a fixed penalty instead of prosecuting: under section 34A of the Act the fixed penalty for failing to produce your waste documents when asked is **£300**. Separately, a carrier who cannot show evidence of registration on request commits an offence under the Control of Pollution (Amendment) Act 1989.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is Simpler Recycling for businesses?',
    },
    {
      type: 'paragraph',
      text:
        "**Simpler Recycling** is the government's workplace recycling law for England. It applies to all businesses, charities and public sector organisations that produce waste similar to household waste, including offices, shops, hospitality, warehouses, schools and care homes.",
    },
    {
      type: 'paragraph',
      text: 'In-scope workplaces must arrange separate collection of:',
    },
    {
      type: 'list',
      items: [
        '**Food waste**, even if you have no kitchen and produce only small amounts.',
        '**Paper and card**, kept separate from other dry recyclables.',
        '**Dry recyclables**: plastic, metal and glass.',
        '**Residual (general) waste**.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Paper and card can only be mixed with the other dry recyclables if your collector has completed a written assessment showing separate collection is not practicable or brings no significant environmental benefit. Ask to see it if your collector co-collects.',
    },
    {
      type: 'table',
      caption: 'Simpler Recycling deadlines in England',
      headers: ['Workplace', 'Must comply from'],
      rows: [
        ['10 or more full-time equivalent employees', '31 March 2025'],
        ['Micro-firms: fewer than 10 full-time equivalent employees', '31 March 2027'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'The micro-firm count is across the **whole business**, not per site, so three shops with five staff each is not a micro-firm. Part-time staff count pro rata; volunteers, contractors and self-employed workers do not. Micro-firms do not need to apply for the later date. The Environment Agency enforces the rules and can issue compliance notices, and ignoring one is an offence.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What are the workplace recycling rules in Wales?',
    },
    {
      type: 'paragraph',
      text:
        "Wales introduced its workplace recycling rules earlier, from **6 April 2024**. Every workplace must separate paper and card, glass, metal, plastic and cartons, food waste (where the premises produce more than 5kg a week), and unsold small electricals and textiles. Glass must be kept on its own. Food waste cannot go down the drain, and separated recycling cannot be sent to landfill or incineration. Natural Resources Wales enforces most of the rules. Scotland and Northern Ireland have their own separate requirements.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'How to check you are compliant',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Find your waste transfer notes or season ticket for the last two years.',
        'Check each collector on the right public register and save the result.',
        'Count your full-time equivalent staff across the business to see which Simpler Recycling date applies.',
        'Check you have separate containers for food, paper and card, dry recyclables and residual waste, or a written co-collection assessment.',
        'Size your bins to what you actually produce. Our [commercial bin sizes guide](/blog/commercial-bin-sizes-and-prices/) and [bin cost calculator](/waste/bin-cost-calculator/) help here.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Adding food and recycling streams changes your costs, and separate streams are often cheaper per lift than general waste. See [what commercial waste collection costs](/blog/commercial-waste-collection-cost/) for typical prices.',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'Environmental Protection Act 1990, sections 34 and 34A (legislation.gov.uk). Defra: Waste duty of care code of practice (November 2018). GOV.UK: Dispose of business or commercial waste, waste transfer notes. GOV.UK: Simpler recycling, workplace recycling in England (updated 3 October 2025). Welsh Government: Workplace recycling guidance (rules in force from 6 April 2024). General information, not advice: check the guidance for your nation and your type of waste.',
    },
    {
      type: 'cta',
      heading: 'Need compliant waste collection?',
      text: 'We compare registered waste carriers for general waste, recycling and food waste, with transfer notes included.',
      buttonLabel: 'Compare waste collection',
      href: '/waste/',
    },
  ],
  faqs: [
    {
      q: 'Do small businesses need waste transfer notes?',
      a: 'Yes. The duty of care applies to every business regardless of size. You need a transfer note, season ticket or equivalent document for waste leaving your premises and must keep it for at least two years.',
    },
    {
      q: 'How long should I keep waste transfer notes?',
      a: 'Keep non-hazardous waste transfer notes and season tickets for two years. Hazardous waste consignment notes must be kept for three years.',
    },
    {
      q: 'When does Simpler Recycling apply to micro businesses?',
      a: 'Businesses in England with fewer than 10 full-time equivalent employees must comply from 31 March 2027. Staff are counted across the whole business, not per site.',
    },
    {
      q: 'Do offices need a food waste collection?',
      a: 'In England, yes. Simpler Recycling requires in-scope workplaces to separate food waste even if there is no kitchen and the amount is small.',
    },
    {
      q: 'How do I check if a waste carrier is licensed?',
      a: 'Search the public register of waste carriers for your nation: the Environment Agency in England, Natural Resources Wales, SEPA in Scotland or NIEA in Northern Ireland. Check the name and registration are current before handing over waste.',
    },
  ],
}
