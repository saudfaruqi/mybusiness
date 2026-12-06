'use client'

// app/waste/WasteClient.tsx
//
// REDESIGN (6 Nov 2026), matching the new homepage.
//  • Plain brand hero, H1 text unchanged. Follows the "no AI slop"
//    amendment: no eyebrows, badges, gradients, shadows, icon-card rows or
//    numbering; em-dashes in visible copy replaced with commas/full stops.
//  • Per-element GSAP "rise on scroll" replaced with <Reveal>. Nothing starts
//    at opacity 0; reduced motion is respected.
//  • FAQs are <details> elements and still render WASTE_FAQS, which page.tsx
//    feeds to faqSchema().
//
// BUG FIXES
//  • The waste type was sent as `wasteStreams`, which is not in $LEAD_FIELDS
//    in public/api/submit-lead.php, so it was silently dropped from every
//    waste lead. It now sends `wasteType`, the canonical field.
//  • The form posted to the PHP endpoint directly and only looked at
//    res.ok. A JSON `{ success: false }` reply showed nothing, the GA lead
//    event never fired, and the Next-route fallback only ran on a network
//    error. It now goes through submitLead() like every other form.
//  • The optional invoice upload was sent as a `bill` file part, but the PHP
//    endpoint only accepts a file for careers applications (`cv`). Every
//    invoice a visitor uploaded was discarded. The upload is removed rather
//    than left collecting files nobody receives; see the report for how to
//    bring it back server-side.
//  • Real <form>: Enter submits, every input has a label, honeypot `website`
//    field added, failures are shown to the visitor.

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { CircleCheckBig, Lock, ArrowRight, Calculator } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import {
  validateWasteForm, validatePhone, validateName, validatePostcode,
  validateNumberRange, formatPostcode, restrictNameInput,
  restrictPhoneInput, restrictNumberInput,
  type ValidationErrors,
} from '../lib/validation'
import { WASTE_FAQS } from '../lib/faqs'
import { SITE } from '../lib/site'
import PlaceBand from '../../components/ui/PlaceBand'
import Reveal from '../../components/ui/Reveal'

// Titles double as form values, so they stay as written; show them in sentence case.
const sentence = (t: string) => t.charAt(0) + t.slice(1).toLowerCase()

// Rendered in the FAQ list below AND passed to faqSchema(WASTE_FAQS) in
// page.tsx. Must always match.
const faqs = WASTE_FAQS

// Other services, as a plain list (the shared CrossSell renders icon cards).
const more = [
  { href: '/energy/', title: 'Business energy', desc: 'Compare business gas and electricity rates from 30+ UK suppliers.' },
  { href: '/insurance/', title: 'Business insurance', desc: "Public liability, employers' liability and commercial cover, compared." },
  { href: '/broadband/', title: 'Business broadband', desc: 'Business fibre, leased lines and connectivity, compared.' },
]

const wasteTypes = [
  { title: 'General Commercial', description: 'Bins, bags and bulky waste, collected on a schedule that fits around your opening hours.' },
  { title: 'Recycling Collections', description: 'Cardboard, glass and mixed recycling, which often costs less per collection than general waste.' },
  { title: 'Hazardous Waste', description: 'Chemicals, solvents, oils. Hazardous waste needs specialist handling.' },
  { title: 'Skip Hire', description: 'One-off clearance or a regular need? We compare skip hire prices so you get the best deal near you.' },
  { title: 'Clinical Waste', description: 'Clinics, salons, and healthcare businesses: clinical waste has to be handled correctly.' },
]

const schedules = [
  { title: 'Weekly', description: 'For high-volume businesses: restaurants, hospitality, retail.' },
  { title: 'Fortnightly', description: 'For businesses with less waste, so you are not paying for half-empty bins.' },
  { title: 'On-Demand', description: 'A collection only when you book one, for waste that builds up irregularly.' },
]

const guide = [
  {
    title: 'Your Duty of Care obligation',
    body: 'Under the Environmental Protection Act 1990, every UK business has a legal Duty of Care to ensure its waste is stored safely, handled only by a registered waste carrier, and disposed of properly. This responsibility does not end when a bin is collected. Using an unregistered carrier, even unknowingly, can leave your business liable if the waste is later fly-tipped or mishandled.',
  },
  {
    title: 'Waste transfer notes',
    body: 'Every time waste changes hands, from you to your carrier and from your carrier to the disposal or recycling site, a waste transfer note should be raised, describing the waste and confirming both parties are authorised to handle it. You should keep copies for at least two years; they are the paper trail that demonstrates you met your Duty of Care if it is ever queried.',
  },
  {
    title: 'General, recycling, and hazardous waste',
    body: 'General commercial waste covers everyday non-hazardous material and is usually the cheapest stream. Recycling streams (cardboard, glass, mixed dry recyclables) often cost less per collection and can reduce your overall bill if volumes justify a dedicated bin. Hazardous and clinical waste, including certain chemicals, batteries, oils and medical waste, has stricter handling, documentation (consignment notes) and disposal rules, and must go to a specifically licensed facility.',
  },
  {
    title: 'Right-sizing your collections',
    body: 'Bin size and collection frequency are the two levers that most affect your bill. Businesses often overpay by keeping a collection schedule set when they moved in, long after their actual waste volumes changed. A quick audit of what is really going into each bin, and how full it typically is on collection day, is usually enough to spot easy savings.',
  },
]

const costRows = [
  ['240 litre', 'Small shop, office, café', '£5–£12'],
  ['660 litre', 'Busy café, small restaurant', '£10–£20'],
  ['1,100 litre', 'Restaurant, larger premises', '£15–£35'],
  ['Recycling (mixed dry)', 'Cardboard, paper, cans', 'Often less than general waste'],
]

const wasteTypeOptions = ['General Commercial', 'Recycling', 'Hazardous Waste', 'Skip Hire', 'Clinical Waste', 'Mixed, multiple types']
const frequencyOptions = ['Daily', 'Weekly', 'Fortnightly', 'Monthly', 'On-Demand']

type WasteForm = {
  wasteType: string
  wasteFrequency: string
  wasteProvider: string
  wasteSpend: string
  postcode: string
  name: string
  phone: string
  website: string // honeypot
}

const EMPTY: WasteForm = {
  wasteType: '',
  wasteFrequency: '',
  wasteProvider: '',
  wasteSpend: '',
  postcode: '',
  name: '',
  phone: '',
  website: '',
}

export default function WastePage() {
  const formSectionRef = useRef<HTMLElement>(null)

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<WasteForm>(EMPTY)

  const scrollToForm = () => formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = restrictNameInput(e.target.value)
    setForm(f => ({ ...f, name: value }))
    setTouched(t => ({ ...t, name: true }))
    setErrors(er => ({ ...er, name: validateName(value) ? '' : 'Please enter a valid name (letters only, at least 2 characters)' }))
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictPhoneInput(e.target.value)
    if (value.length > 15) value = value.slice(0, 15)
    setForm(f => ({ ...f, phone: value }))
    setTouched(t => ({ ...t, phone: true }))
    setErrors(er => ({ ...er, phone: validatePhone(value) ? '' : 'Please enter a valid UK phone number' }))
  }

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')
    const formatted = formatPostcode(value)
    setForm(f => ({ ...f, postcode: formatted }))
    setTouched(t => ({ ...t, postcode: true }))
    setErrors(er => ({ ...er, postcode: formatted && !validatePostcode(formatted) ? 'Please enter a valid UK postcode' : '' }))
  }

  const handleSpendChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = restrictNumberInput(e.target.value)
    setForm(f => ({ ...f, wasteSpend: value }))
    setTouched(t => ({ ...t, wasteSpend: true }))
    setErrors(er => ({ ...er, wasteSpend: value && !validateNumberRange(value, 1, 50000) ? 'Please enter a valid amount between £1 and £50,000' : '' }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setTouched({ name: true, phone: true, wasteSpend: true, postcode: true })

    const validationErrors = validateWasteForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    if (!form.phone || !form.name) return
    setLoading(true)

    const ok = await submitLead({
      source: 'WastePage',
      wasteType: form.wasteType,
      wasteFrequency: form.wasteFrequency,
      wasteProvider: form.wasteProvider,
      wasteSpend: form.wasteSpend,
      postcode: form.postcode,
      name: form.name,
      phone: form.phone,
      website: form.website,
    })

    setLoading(false)
    if (ok) setSubmitted(true)
    else setSubmitError(`Something went wrong. Please call us on ${SITE.phone}.`)
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setTouched({})
    setSubmitError('')
    setForm(EMPTY)
  }

  const fieldErr = (k: string) => (errors[k] && touched[k] ? errors[k] : '')
  const errCls = (k: string) => (fieldErr(k) ? ' border-waste focus:border-waste focus:ring-waste/15' : '')

  return (
    <main className="min-h-svh bg-white">
      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="waste-hero-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-24 lg:py-32">
          <h1 id="waste-hero-heading" className="max-w-5xl text-[1.8rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">
            Compare Commercial Waste Collection Prices
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            Compare the best business waste management prices and deals (general, recycling,
            hazardous and skip hire) across the UK. Find the right service, at the right price,
            for your business.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={scrollToForm} className="btn-primary text-base px-7 py-[18px]">
              Get my waste quote <ArrowRight size={18} aria-hidden="true" />
            </button>
            <Link href="/waste/bin-cost-calculator/" className="btn-ghost-light text-base px-7 py-[18px]">
              <Calculator size={18} aria-hidden="true" /> Bin cost calculator
            </Link>
          </div>
        </div>
      </section>

      <PlaceBand photo="bolton-market-hall" />

      {/* Waste types: heading left, list right */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="waste-types-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="waste-types-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg lg:sticky lg:top-28 lg:self-start">
            What do you need collected?
          </h2>
          <Reveal stagger as="ul" className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {wasteTypes.map(item => (
              <li key={item.title}>
                <h3 className="text-2xl font-black text-ink">{sentence(item.title)}</h3>
                <p className="mt-3 leading-relaxed text-ink">{item.description}</p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(f => ({ ...f, wasteType: item.title }))
                    scrollToForm()
                  }}
                  className="link-arrow mt-3 min-h-[44px]"
                >
                  Get a quote <ArrowRight size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Schedules: three big words on paper */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="schedules-heading">
        <div className="mx-auto max-w-site">
          <h2 id="schedules-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
            Collections on your schedule
          </h2>
          <Reveal stagger as="ul" className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
            {schedules.map(item => (
              <li key={item.title}>
                <h3 className="text-display-md font-black text-brand">{sentence(item.title)}</h3>
                <p className="mt-3 text-lg leading-relaxed text-ink">{item.description}</p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(f => ({ ...f, wasteFrequency: item.title }))
                    scrollToForm()
                  }}
                  className="link-arrow mt-3 min-h-[44px]"
                >
                  Get a quote <ArrowRight size={15} aria-hidden="true" />
                </button>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="waste-guide-heading">
        <div className="mx-auto max-w-site">
          <h2 id="waste-guide-heading" className="max-w-3xl text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
            Commercial waste contracts explained
          </h2>
          <Reveal stagger as="ol" className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {guide.map(g => (
              <li key={g.title}>
                <h3 className="text-2xl font-black text-ink">{g.title}</h3>
                <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-ink">{g.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* How much does it cost? (answer-first), full-width brand field */}
      <section className="photo-band photo-trafford px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white" aria-labelledby="waste-cost-heading">
        <div className="mx-auto max-w-site">
          <h2 id="waste-cost-heading" className="max-w-4xl text-[1.75rem] leading-tight font-black sm:text-display-lg">
            What commercial waste collection costs
          </h2>
          <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <p className="text-lg leading-relaxed text-white">
              As a rough guide for 2026, commercial waste collection typically costs
              around <strong>£5&ndash;£30 per bin, per collection</strong>, driven mainly
              by bin size, how often it&rsquo;s emptied and the type of waste. A small
              business on a fortnightly 240-litre general-waste bin might pay roughly
              £8&ndash;£15 a lift, while a larger 1,100-litre bin collected weekly runs
              closer to £20&ndash;£35. The figures below are indicative market ranges to
              benchmark against, not a quote.
            </p>

            <div className="self-start overflow-hidden rounded-3xl bg-white text-ink">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <caption className="sr-only">Indicative commercial waste collection cost per lift by bin size, 2026</caption>
                  <thead>
                    <tr className="bg-brand-soft text-[14px] text-ink">
                      <th scope="col" className="px-5 py-4 font-bold">Bin size</th>
                      <th scope="col" className="px-5 py-4 font-bold">Typical use</th>
                      <th scope="col" className="px-5 py-4 font-bold">Indicative cost per lift</th>
                    </tr>
                  </thead>
                  <tbody className="text-ink">
                    {costRows.map(([size, use, cost]) => (
                      <tr key={size} className="border-t border-line">
                        <th scope="row" className="px-5 py-4 font-bold">{size}</th>
                        <td className="px-5 py-4">{use}</td>
                        <td className="px-5 py-4 font-bold">{cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-2xl font-black">What actually moves the price</h3>
              <p className="mt-3 leading-relaxed text-white">
                Four things decide your bill more than anything else: <strong>bin size</strong>,{' '}
                <strong>collection frequency</strong>, <strong>waste type</strong> (general vs
                recycling vs hazardous), and your <strong>location and access</strong>. Landfill
                tax also pushes up the cost of general waste that could have been recycled,
                which is why segregating recycling is often the quickest way to bring a waste bill
                down. A good rate isn&rsquo;t the lowest headline price; it&rsquo;s the right bin
                size and frequency for what you actually throw away.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-black">The best price for waste management</h3>
              <p className="mt-3 leading-relaxed text-white">
                There&rsquo;s no single &ldquo;best&rdquo; price. The best deal is the
                cheapest quote for a bin size and collection frequency that actually matches your
                volumes, from a registered carrier, with no hidden container-rental or admin fees.
                We compare quotes from multiple UK commercial waste providers against your postcode,
                bin size and waste type, so you can see the best business waste management prices
                available to you rather than accepting the first quote a single provider offers.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#quoteform" className="btn-primary">
              Benchmark my waste bill <ArrowRight size={17} aria-hidden="true" />
            </a>
            <Link href="/blog/commercial-waste-collection-cost/" className="btn-ghost-light">
              Read the full cost guide
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs: visible content that the FAQPage schema describes. All open,
          question left, answer right, as on the homepage. */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="waste-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="waste-faq-heading" className="text-display-lg font-black text-ink">Waste questions, answered</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink">
            Question not here? Talk to an advisor, Monday to Friday, 9am to 5pm, on{' '}
            <a href={`tel:${SITE.phoneE164}`} className="whitespace-nowrap font-bold underline underline-offset-4 hover:text-brand">{SITE.phone}</a>.
          </p>
          <dl className="mt-14 grid gap-12 lg:gap-14">
            {faqs.map(faq => (
              <Reveal key={faq.q} className="grid gap-3 lg:grid-cols-[42%_1fr]">
                <dt className="text-xl font-black leading-snug text-ink lg:pr-12">{faq.q}</dt>
                <dd className="max-w-[62ch] text-lg leading-relaxed text-ink">{faq.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Other services: a plain list in large type */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="more-costs-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-0">
          <h2 id="more-costs-heading" className="text-display-lg font-black text-ink lg:pr-12">More of your business costs</h2>
          <Reveal stagger as="ul" className="grid gap-10">
            {more.map(m => (
              <li key={m.href}>
                <Link href={m.href} className="inline-flex min-h-[44px] items-center text-display-md font-black text-ink underline-offset-[6px] hover:text-brand hover:underline">
                  {m.title}
                </Link>
                <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-ink">{m.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>


      {/* Quote form */}
      <section
        id="quoteform"
        ref={formSectionRef}
        className="bg-ink px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white scroll-mt-20"
        aria-labelledby="waste-form-heading"
      >
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 id="waste-form-heading" className="text-[1.75rem] leading-tight font-black sm:text-display-lg">
              Get your free waste quote
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white">
              Tell us a bit about what you need and we&apos;ll come back with your options.
              Have your latest waste invoice to hand: it helps us find a better deal.
            </p>
            <p className="mt-10 text-white">
              Rather talk now?{' '}
              <a href={`tel:${SITE.phoneE164}`} className="font-bold text-brass underline-offset-4 hover:underline">
                {SITE.phone}
              </a>
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink" role="status">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
                <CircleCheckBig size={32} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-black">We&apos;ll be in touch</h3>
              <p className="mt-2 max-w-sm text-ink">Expect a call within 2 hours during business hours.</p>
              <button type="button" onClick={handleReset} className="link-arrow mt-6 min-h-[44px]">
                Get another quote <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="relative rounded-3xl bg-white p-5 sm:p-8 text-ink">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="w-type" className="field-label">Waste type</label>
                  <select id="w-type" value={form.wasteType} onChange={e => setForm(f => ({ ...f, wasteType: e.target.value }))} className="field">
                    <option value="">Choose a waste type</option>
                    {/* Hub cards pre-fill their own titles, which are not all in this list. */}
                    {form.wasteType && !wasteTypeOptions.includes(form.wasteType) && <option>{form.wasteType}</option>}
                    {wasteTypeOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="w-freq" className="field-label">Collection frequency</label>
                  <select id="w-freq" value={form.wasteFrequency} onChange={e => setForm(f => ({ ...f, wasteFrequency: e.target.value }))} className="field">
                    <option value="">Choose a frequency</option>
                    {frequencyOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="w-provider" className="field-label">Current waste provider</label>
                  <input id="w-provider" type="text" placeholder="If you have one"
                    value={form.wasteProvider} onChange={e => setForm(f => ({ ...f, wasteProvider: e.target.value }))} className="field" />
                </div>
                <div>
                  <label htmlFor="w-spend" className="field-label">Current monthly spend on waste (£)</label>
                  <input
                    id="w-spend" type="text" inputMode="numeric" placeholder="e.g. 120"
                    value={form.wasteSpend} onChange={handleSpendChange}
                    onBlur={() => setTouched(t => ({ ...t, wasteSpend: true }))}
                    aria-invalid={!!fieldErr('wasteSpend')}
                    aria-describedby={fieldErr('wasteSpend') ? 'w-spend-err' : undefined}
                    className={'field' + errCls('wasteSpend')}
                  />
                  {fieldErr('wasteSpend') && <p id="w-spend-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('wasteSpend')}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="w-postcode" className="field-label">Business postcode</label>
                  <input
                    id="w-postcode" type="text" autoComplete="postal-code" placeholder="e.g. BL4 7AA"
                    value={form.postcode} onChange={handlePostcodeChange}
                    onBlur={() => setTouched(t => ({ ...t, postcode: true }))}
                    aria-invalid={!!fieldErr('postcode')}
                    aria-describedby={fieldErr('postcode') ? 'w-postcode-err' : undefined}
                    className={'field' + errCls('postcode')}
                  />
                  {fieldErr('postcode') && <p id="w-postcode-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('postcode')}</p>}
                </div>

                <div>
                  <label htmlFor="w-name" className="field-label">Your name <span className="text-waste">*</span></label>
                  <input
                    id="w-name" type="text" autoComplete="name" placeholder="Full name" required
                    value={form.name} onChange={handleNameChange}
                    onBlur={() => setTouched(t => ({ ...t, name: true }))}
                    aria-invalid={!!fieldErr('name')}
                    aria-describedby={fieldErr('name') ? 'w-name-err' : undefined}
                    className={'field' + errCls('name')}
                  />
                  {fieldErr('name') && <p id="w-name-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('name')}</p>}
                </div>
                <div>
                  <label htmlFor="w-phone" className="field-label">Phone number <span className="text-waste">*</span></label>
                  <input
                    id="w-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Best number to reach you" required
                    value={form.phone} onChange={handlePhoneChange}
                    onBlur={() => setTouched(t => ({ ...t, phone: true }))}
                    aria-invalid={!!fieldErr('phone')}
                    aria-describedby={fieldErr('phone') ? 'w-phone-err' : undefined}
                    className={'field' + errCls('phone')}
                  />
                  {fieldErr('phone') && <p id="w-phone-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('phone')}</p>}
                </div>

                {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="w-website">Website</label>
                  <input id="w-website" type="text" tabIndex={-1} autoComplete="off"
                    value={form.website} onChange={e => setForm(f => ({ ...f, website: e.target.value }))} />
                </div>
              </div>

              {submitError && (
                <p role="alert" className="mt-4 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">{submitError}</p>
              )}

              <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base">
                {loading ? 'Submitting…' : 'Get my free quote'}
                {!loading && <ArrowRight size={18} aria-hidden="true" />}
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ink-muted">
                <Lock size={12} aria-hidden="true" />
                We never sell your details.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
