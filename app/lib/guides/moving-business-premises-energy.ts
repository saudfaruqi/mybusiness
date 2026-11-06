import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'moving-business-premises-energy',
  title: 'Moving business premises: how to set up gas and electricity',
  seoTitle: 'Moving Business Premises: Energy Setup',
  description:
    'Setting up business gas and electricity when you move premises: meter readings, finding the supplier, avoiding deemed rates, and a moving-day checklist.',
  category: 'energy-contracts',
  author: TEAM,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['how-to-switch-business-energy-supplier', 'business-energy-rates', 'when-can-you-switch-business-energy-supplier'],
  body: [
    {
      type: 'paragraph',
      text:
        'When you move into new business premises, the gas and electricity normally stay connected, but you are **not** on a contract. From the day you take over, you are supplied on a **deemed contract** at the supplier\'s deemed rates, which are usually the most expensive it offers. To avoid that, take **meter readings on the day**, find out **who supplies each meter**, and agree a fixed contract as soon as you can.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Business energy contracts do not transfer with the building. The new occupier starts on a deemed contract.',
        'Take dated photos of every meter on the day you get the keys. They are your proof of where your usage starts.',
        'Find the gas supplier with your MPRN through **Find My Supplier**, and the electricity supplier through your local network operator.',
        'You can usually agree a fixed contract with the existing supplier straight away, or arrange a switch.',
        'Indicatively, deemed electricity runs at **33 to 45p per kWh** against **23 to 30p** on a fixed deal.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What happens to the energy supply when you move into new premises?',
    },
    {
      type: 'paragraph',
      text:
        "The meters stay with the building, and so does the supplier registered to them. The previous occupier's contract was with that business, not with you. Ofgem's guidance on deemed contracts says a deemed contract will normally exist when **any type of customer moves into new premises** and starts using gas or electricity without agreeing a contract.",
    },
    {
      type: 'paragraph',
      text:
        "Deemed prices are set by the supplier. Ofgem requires them not to be unduly onerous, but there is no price cap on business energy. Our guide to [deemed rates](/blog/deemed-rates-business-energy/) explains the rules in detail. The short version: the longer you stay on them, the more you pay.",
    },
    {
      type: 'table',
      caption: 'Indicative UK business energy prices, 2026, from our business energy rates guide. Ranges only, not a quote.',
      headers: ['', 'Negotiated fixed', 'Deemed or out-of-contract'],
      rows: [
        ['Electricity (per kWh)', '23 to 30p', '33 to 45p'],
        ['Gas (per kWh)', '7 to 9p', '10 to 14p'],
        ['Electricity standing charge (per day)', '40 to 60p', '55 to 80p'],
        ['Gas standing charge (per day)', '30 to 50p', '45 to 70p'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Why do meter readings on moving day matter?',
    },
    {
      type: 'paragraph',
      text:
        "Your opening reading is the line between the previous occupier's usage and yours. Without it, the supplier may estimate, and you can end up disputing a bill that includes energy you never used.",
    },
    {
      type: 'list',
      items: [
        'Photograph **every** gas and electricity meter, with the reading and meter serial number visible. Your phone adds the date and time.',
        'If a meter shows two or more registers (for example day and night), record each one.',
        'Note any sub-meters, and check which areas each meter serves if the building was split.',
        'If you can, agree the readings with the landlord or outgoing tenant and keep a copy of their confirmation.',
        'Send the readings to the supplier as soon as you know who it is.',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Smart meter? Still take a photo',
      text:
        'A smart or half-hourly meter should send readings automatically, but a dated photo costs nothing and settles any argument about when your occupation began.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do I find out who supplies my business premises?',
    },
    {
      type: 'paragraph',
      text:
        'Start by asking the landlord, agent or previous occupier, and look for any old bills left at the premises. If that does not work, use the supply numbers.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Gas: use the MPRN',
    },
    {
      type: 'paragraph',
      text:
        'Every gas supply point has a **Meter Point Reference Number (MPRN)**. You can find the gas supplier and the MPRN by searching the address or postcode on the **Find My Supplier** service, or by calling the **Meter Number Helpline on 0870 608 1524**.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'Electricity: find your network operator',
    },
    {
      type: 'paragraph',
      text:
        "Each electricity supply has a **Meter Point Administration Number (MPAN)**, the long number in a box on electricity bills. To find the supplier, first find your local **distribution network operator**. The Energy Networks Association has a postcode search for this, and in England, Scotland and Wales you can call **105** free to reach your network operator. In Northern Ireland the number is **03457 643643**. Your network operator can then tell you the supplier and the MPAN for the address.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'How quickly can I get a fixed business energy deal?',
    },
    {
      type: 'paragraph',
      text:
        'A deemed contract has no fixed term, so you can replace it whenever you agree a proper contract. You have two options:',
    },
    {
      type: 'list',
      items: [
        '**Agree a contract with the supplier already on the meter.** No switch is needed, so this is usually the fastest way to stop paying deemed prices.',
        '**Switch to another supplier.** You can usually do this from a deemed position at any time. The new supplier handles the transfer once you have signed. See our guide on [how to switch business energy supplier](/blog/how-to-switch-business-energy-supplier/).',
      ],
    },
    {
      type: 'paragraph',
      text:
        'The step that most often slows things down is missing information: the MPAN or MPRN, the legal name of your business, and an idea of usage. A new business has no history at the premises, so the supplier may ask for an estimate. If the previous occupier\'s annual usage is available, it is a useful starting point, but size your estimate around how you will actually use the space.',
    },
    {
      type: 'paragraph',
      text:
        'If you know your moving date in advance, you can often start getting prices before you move. Our [instant quote](/energy/instant-quote/) gives an indication from your postcode and usage.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What about the premises you are leaving?',
    },
    {
      type: 'list',
      items: [
        'Check your current contract end date with our [contract end date checker](/energy/contract-end-date-checker/). A fixed contract may not end just because you move out.',
        'Tell your supplier the date you are leaving, in writing, and ask what your contract says about moving out.',
        'Take closing meter readings with dated photos on the day you hand back the keys.',
        'Give the supplier a forwarding address for the final bill.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Moving-day energy checklist',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Before the move:** ask the landlord or agent for the current suppliers, MPAN and MPRN, and any meter locations.',
        '**Before the move:** gather your business details: legal name, company number if you have one, and billing address.',
        '**On the day:** photograph every meter with the reading and serial number visible.',
        '**On the day:** check the electricity and gas are on, and note the location of the main switches and isolation valves.',
        '**Within days:** confirm the suppliers using Find My Supplier and your network operator if you do not already know them.',
        '**Within days:** send opening readings to each supplier and tell them you are the new occupier from your moving date.',
        '**Within the first week or two:** compare a fixed offer from the current supplier with the market, and agree a contract.',
        '**Once agreed:** keep the principal terms and diary the new contract end date.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'Moving is also a good time to set up the other services the new premises needs, such as [business broadband](/broadband/), [commercial waste collection](/waste/) and [business insurance](/insurance/).',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        "Ofgem, Guidance on Deemed Contracts (6 November 2023). Ofgem, Find your energy supplier. Citizens Advice, Find out who your gas or electricity supplier is. Energy Networks Association, Who's my network operator and the 105 service. Price ranges are the indicative ranges published in our business energy rates guide. General information, not legal advice.",
    },
    {
      type: 'cta',
      heading: 'Moving premises? Get energy sorted first',
      text: 'Tell us the new address and your moving date. We will find the current suppliers and benchmark a fixed deal so you spend as little time on deemed rates as possible.',
      buttonLabel: 'Get my free benchmark',
      href: '/energy/',
    },
  ],
  faqs: [
    {
      q: 'Does a business energy contract transfer to a new tenant?',
      a: "No. The contract belongs to the previous occupier's business. The meters stay with the building, and a new occupier normally starts on a deemed contract with the existing supplier until a new contract is agreed.",
    },
    {
      q: 'How do I find out who supplies gas to my business premises?',
      a: 'Search the address on the Find My Supplier service or call the Meter Number Helpline on 0870 608 1524. Both can give you the gas supplier and the MPRN.',
    },
    {
      q: 'How do I find out who supplies electricity to my business premises?',
      a: 'Find your local distribution network operator using the Energy Networks Association postcode search or by calling 105. The network operator can tell you the supplier and the MPAN for the address.',
    },
    {
      q: 'Am I on deemed rates when I move into new premises?',
      a: "Usually yes. Ofgem says a deemed contract normally exists when a customer moves into new premises and uses energy without agreeing a contract. Deemed rates are usually higher than fixed rates, so it pays to agree a contract quickly.",
    },
    {
      q: 'Can I get a business energy contract before I move in?',
      a: 'You can often start getting prices before you move, and agree a contract once you know the meter details and your occupation date. Ask the supplier when the contract can start.',
    },
  ],
}
