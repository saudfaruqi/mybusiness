import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'employers-liability-insurance-requirements',
  title: "Employers' liability insurance requirements: when it is a legal must in the UK",
  seoTitle: "Employers' Liability Insurance: The Rules",
  description:
    "When employers' liability insurance is a legal must, £5m minimum, who counts as an employee, exemptions, fines, and how it differs from public liability.",
  category: 'insurance',
  author: ADVISORS,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['business-insurance-guide', 'public-liability-insurance-cost'],
  body: [
    {
      type: 'paragraph',
      text:
        "If you employ anyone in England, Scotland or Wales, you are legally required to have **employers' liability insurance** from the day they start, unless you fall into a small number of exemptions. The policy must provide at least **£5 million** of cover from an authorised insurer, and you can be fined up to **£2,500 for every day** you are not properly insured.",
    },
    {
      type: 'keyTakeaways',
      items: [
        "Employers' liability (EL) insurance is compulsory under the Employers' Liability (Compulsory Insurance) Act 1969 once you employ someone.",
        'The legal minimum is £5 million of cover, and that figure includes legal costs. Many insurers offer £10 million as standard.',
        'Who counts as an employee depends on the real working relationship, not the job title or tax status.',
        'Fines: up to £2,500 a day without cover, and up to £1,000 for not displaying the certificate or refusing to show it to an inspector.',
        'Public liability covers claims from customers and the public. It does not cover your employees.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: "What is employers' liability insurance?",
    },
    {
      type: 'paragraph',
      text:
        "Employers' liability insurance pays compensation and legal costs if an employee, or a former employee, is injured or becomes ill because of their work for you and claims you are responsible. The Health and Safety Executive (HSE) notes that it covers injuries and illness whether they happen on or off site.",
    },
    {
      type: 'paragraph',
      text:
        'It matters most for claims that arrive years later. Some work-related diseases can take decades to appear, and a former employee can claim against the business that employed them at the time.',
    },
    {
      type: 'heading',
      level: 2,
      text: "Do I need employers' liability insurance?",
    },
    {
      type: 'paragraph',
      text:
        "GOV.UK says you must get EL insurance **as soon as you become an employer**. That applies to sole traders, partnerships and limited companies alike, and to part-time and temporary staff as well as full-timers. If any of your employees are normally based in England, Scotland or Wales, the law applies to you. Northern Ireland has its own equivalent law.",
    },
    {
      type: 'paragraph',
      text:
        'HSE also notes that staff normally based abroad need cover under Great Britain law if they spend more than 14 days continuously in Great Britain.',
    },
    {
      type: 'heading',
      level: 2,
      text: "Who is exempt from employers' liability insurance?",
    },
    {
      type: 'paragraph',
      text: 'The main exemptions listed by HSE and GOV.UK are:',
    },
    {
      type: 'list',
      items: [
        '**Family businesses** where every employee is a close relative (spouse or civil partner, parent, grandparent, child, grandchild, sibling, half-sibling or step-relative). This exemption **does not apply if the business is a limited company**.',
        '**A company whose only employee is the owner**, where that person owns 50% or more of the issued share capital.',
        "**Employers whose only staff are based outside England, Scotland and Wales.**",
        '**Most public bodies**, including government departments, local authorities and NHS bodies.',
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Limited company directors',
      text:
        'A one-person limited company where the director owns at least half the shares is exempt. Take on a single employee and you will normally need cover from that day.',
    },
    {
      type: 'heading',
      level: 2,
      text: "Who counts as an employee for employers' liability?",
    },
    {
      type: 'paragraph',
      text:
        "You need cover for anyone working for you under a contract of service or apprenticeship. HSE is clear that the label does not decide it: calling someone self-employed or a contractor makes no difference if, in reality, they work like an employee. What matters is the nature of the relationship and how much control you have over the work.",
    },
    {
      type: 'table',
      caption: 'Signs someone may count as an employee for EL purposes (HSE guidance)',
      headers: ['More likely to need cover', 'Less likely to need cover'],
      rows: [
        ['You deduct tax and National Insurance', 'They work for other clients too'],
        ['You decide where, when and how they work', 'They supply most of their own tools and materials'],
        ['You supply their tools and materials', 'They are clearly running their own business'],
        ['They cannot send a substitute', 'They can send someone else to do the job'],
        ['They are treated like your other staff', 'You do not deduct tax or NI (but this alone is not enough)'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'Volunteers, unpaid students, trainees and school work experience pupils are usually covered under an existing EL policy without telling your insurer. HSE suggests speaking to your insurer if they are with you for long periods or doing work outside your normal business. Subcontractors in trades such as building are a common grey area, so check with the insurer before they start.',
    },
    {
      type: 'heading',
      level: 2,
      text: "How much employers' liability cover do I need?",
    },
    {
      type: 'paragraph',
      text:
        'The legal minimum is **£5 million**, and HSE points out that this figure includes costs, which is why many insurers offer **£10 million** as standard. If your business is part of a group, a group policy is allowed as long as the group as a whole has at least £5 million of cover. Your insurer must be authorised, which you can check on the FCA register.',
    },
    {
      type: 'heading',
      level: 2,
      text: "What are the penalties for not having employers' liability insurance?",
    },
    {
      type: 'table',
      caption: "Employers' liability insurance penalties in Great Britain",
      headers: ['Breach', 'Maximum fine'],
      rows: [
        ['No valid EL insurance (or cover below £5m)', '£2,500 for each day without it'],
        ['Not displaying the certificate, or refusing to show it to an HSE inspector', '£1,000'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'HSE enforces the law and inspectors can ask to see your certificate. The bigger risk is an uninsured claim: without a policy, the business has to pay the compensation and legal costs itself.',
    },
    {
      type: 'heading',
      level: 2,
      text: "Do I have to display my employers' liability certificate?",
    },
    {
      type: 'paragraph',
      text:
        'Yes. Your insurer issues a certificate each time you take out or renew the policy, and you must display it where employees can easily read it. Since 1 October 2008 you can display it electronically, for example on an intranet, as long as all staff know where to find it and can reasonably access it.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Should I keep old certificates?',
    },
    {
      type: 'paragraph',
      text:
        "Since 1 October 2008 there has been no legal requirement to keep expired certificates. HSE still **strongly advises** keeping as complete a record of your EL insurance as you can, because disease claims can surface decades later. If you cannot show who insured you at the time, you may have to meet the claim yourself. Keep a copy of each year's certificate, the insurer's name and the policy number somewhere safe and permanent.",
    },
    {
      type: 'heading',
      level: 2,
      text: "What does employers' liability insurance not cover?",
    },
    {
      type: 'list',
      items: [
        "**Claims from customers or the public.** That is [public liability insurance](/insurance/public-liability-insurance/).",
        "**Injuries in road accidents while driving for work**, which HSE notes may be covered by your motor insurance instead.",
        '**Damage to your own property or stock**, which needs property or contents cover.',
        '**Genuine contractors** working on their own account, who should hold their own insurance.',
      ],
    },
    {
      type: 'table',
      caption: "Employers' liability vs public liability",
      headers: ['', "Employers' liability", 'Public liability'],
      rows: [
        ['Covers claims from', 'Employees and former employees', 'Customers, visitors, the public, other businesses'],
        ['Legally required?', 'Yes, if you have employees (with limited exemptions)', 'No, though clients or landlords often require it'],
        ['Legal minimum', '£5 million', 'None'],
      ],
    },
    {
      type: 'paragraph',
      text:
        "Most businesses with staff hold both. Our guide to [public liability insurance costs](/blog/public-liability-insurance-cost/) covers typical prices, and the [business insurance guide](/blog/business-insurance-guide/) explains the other main covers. Policies are arranged through our FCA-authorised insurance partner; we introduce you and compare options, and the partner handles the policy.",
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        "HSE: Employers' Liability (Compulsory Insurance) Act 1969, a brief guide for employers (HSE40, rev4). GOV.UK: Employers' liability insurance. Employers' Liability (Compulsory Insurance) Act 1969 and the 1998 and 2008 Regulations. General information, not advice: the rules for your business depend on your circumstances, and your insurer or a legal adviser can confirm what applies.",
    },
    {
      type: 'cta',
      heading: "Compare employers' liability cover",
      text: 'Tell us about your business and staff and we will compare employers’ liability options through our FCA-authorised partner.',
      buttonLabel: 'Compare EL insurance',
      href: '/insurance/employers-liability-insurance/',
    },
  ],
  faqs: [
    {
      q: "Is employers' liability insurance a legal requirement in the UK?",
      a: "Yes, for most employers in England, Scotland and Wales. You must have at least £5 million of cover from an authorised insurer as soon as you employ someone, unless an exemption applies. Northern Ireland has its own equivalent law.",
    },
    {
      q: "Do I need employers' liability insurance if I only employ family?",
      a: "Not if every employee is a close relative and the business is not a limited company. A limited company employing family members still needs cover.",
    },
    {
      q: "Does a sole director limited company need employers' liability insurance?",
      a: 'Not if the director is the only employee and owns 50% or more of the shares. Once you employ anyone else, you normally need cover.',
    },
    {
      q: "What is the fine for not having employers' liability insurance?",
      a: 'Up to £2,500 for each day you are without suitable cover. Failing to display the certificate or show it to an inspector can lead to a fine of up to £1,000.',
    },
    {
      q: "Do I need employers' liability insurance for volunteers?",
      a: 'Volunteers, unpaid students and work experience pupils are usually covered under an existing EL policy. HSE suggests telling your insurer if they work with you for long periods or do work outside your usual business.',
    },
  ],
}
