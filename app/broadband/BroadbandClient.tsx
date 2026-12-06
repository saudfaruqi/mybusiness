'use client'

// app/broadband/BroadbandClient.tsx
//
// REDESIGN (6 Nov 2026), house rules: no eyebrow labels, gradients, orbs or
// shadows, no rows of icon cards, surfaces separated by tone. The pricing
// bands are now a real comparison table. GSAP scroll animations removed.
//
// FIX: the quote form sent broadbandSupplier, broadbandSpeed,
// broadbandContractEnd and broadbandMonthlySpend. None of them is in
// $LEAD_FIELDS in public/api/submit-lead.php, so the provider, speed,
// contract end date and spend were silently dropped from every broadband
// lead. They now go as currentSupplier, currentSpeed, contractEndDate and
// annualSpend (labelled as a monthly figure). Also: real <form>, labels,
// honeypot, submitLead() so failures show and the GA4 lead event fires.
//
// The FAQ list renders BROADBAND_FAQS from lib/faqs.ts, which page.tsx
// also feeds to faqSchema(). Keep them the same array.

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, CircleCheckBig, Lock, Paperclip, X, Check } from 'lucide-react'
import { submitLead, type LeadPayload } from '../lib/submitLead'
import {
  validateName, validatePhone, validatePostcode,
  validateNumberRange, formatPostcode, restrictNameInput,
  restrictPhoneInput, restrictNumberInput,
  type ValidationErrors,
} from '../lib/validation'
import { BROADBAND_FAQS } from '../lib/faqs'
import { SITE } from '../lib/site'
import PlaceBand from '../../components/ui/PlaceBand'
import Reveal from '../../components/ui/Reveal'

// Copy softened 6 Nov 2026: "99.9% uptime guaranteed" and "No lock-in
// contracts" read as our own guarantees and nobody had verified them. Uptime
// and contract terms are set by each provider, so the points now say that.
const benefits = [
  { title: 'Speed', desc: 'Fibre packages and leased lines compared on download and upload speed, not just the headline price.' },
  { title: 'Reliability', desc: 'Uptime and repair times are set by each provider. Leased lines put them in a service level agreement.' },
  { title: 'Room to grow', desc: 'Packages that can be upgraded as the business grows. Contract length and exit terms vary by provider.' },
  { title: 'Cost', desc: 'Prices from 30+ providers, for your exact address.' },
]

// Indicative market bands only. mybusinessdeals is a broker/introducer, not
// an ISP, so these are not our own fixed prices or a guaranteed quote. Every
// figure is prefixed "From" and the section carries a visible disclaimer,
// consistent with Terms §4 ("Quotes we provide are indicative until
// confirmed by the supplier"). Do not present these as fixed prices.
const pricingTiers = [
  { name: 'Standard', price: 'From £25', speed: 'Up to 100Mbps', features: ['Unlimited data', 'Free installation', 'UK support', '24/7 monitoring'], popular: false },
  { name: 'Business', price: 'From £45', speed: 'Up to 500Mbps', features: ['Priority support', 'Free installation', 'Static IP included', 'SLA backed'], popular: true },
  { name: 'Enterprise', price: 'From £89', speed: 'Up to 1Gbps', features: ['Dedicated account manager', '24/7 priority support', 'Custom solutions', 'Multi-site options'], popular: false },
]

const guide = [
  {
    h: 'Contended vs. uncontended connections',
    p: 'Standard business broadband is contended, meaning the connection is shared with other users in your area. The advertised speed is an “up to” figure, and real-world speed can dip at peak times. A leased line is uncontended and dedicated entirely to your business, so the speed you’re sold is the speed you get, at any time of day.',
  },
  {
    h: 'Service level agreements and fix times',
    p: 'A standard broadband contract is usually sold on a best-efforts basis, with no contractual guarantee on fix time if it goes down. Leased lines come with a service level agreement (SLA) specifying a guaranteed response and repair time, often with financial compensation if the provider misses it. If downtime would cost your business real money, the SLA is often worth more than a marginally cheaper price.',
  },
  {
    h: 'Installation timelines',
    p: 'Switching between providers on the same existing infrastructure typically takes two to four weeks. A new standard fibre installation is usually four to eight weeks. Leased lines take considerably longer, often 30 to 90 working days, because they frequently require new civil works to bring a dedicated line to your premises. If you have a hard deadline (an office move, a contract renewal), starting early matters more for broadband than almost any other utility.',
  },
  {
    h: 'How much speed you actually need',
    p: 'Basic email, web browsing and card payments need relatively little bandwidth. Video conferencing, cloud backups, VoIP phone systems and hosting your own servers need considerably more, and upload speed, which is often overlooked, tends to matter more than download speed for these use cases. Sizing your connection to how the business actually works, rather than buying the fastest available package, is usually the better way to control cost.',
  },
]

const faqs = BROADBAND_FAQS

// Other services, as a plain list (the shared CrossSell renders icon cards).
const more = [
  { href: '/energy/', title: 'Business energy', desc: 'Compare business gas and electricity rates from 30+ UK suppliers.' },
  { href: '/insurance/', title: 'Business insurance', desc: "Public liability, employers' liability and commercial cover, compared." },
  { href: '/waste/', title: 'Commercial waste', desc: 'Cut commercial waste collection costs with a better-fitting contract.' },
]

type BroadbandForm = {
  name: string
  phone: string
  businessName: string
  postcode: string
  currentProvider: string
  currentSpeed: string
  contractEndDate: string
  monthlySpend: string
  businessType: string
  notes: string
  website: string // honeypot
}

const EMPTY: BroadbandForm = {
  name: '',
  phone: '',
  businessName: '',
  postcode: '',
  currentProvider: '',
  currentSpeed: '',
  contractEndDate: '',
  monthlySpend: '',
  businessType: '',
  notes: '',
  website: '',
}

export default function BroadbandPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sendError, setSendError] = useState('')
  const [billFile, setBillFile] = useState<File | null>(null)
  const [billError, setBillError] = useState('')
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<BroadbandForm>(EMPTY)

  const set = (k: keyof BroadbandForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleBillChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png']
      const maxSize = 10 * 1024 * 1024
      if (validTypes.includes(file.type) && file.size <= maxSize) {
        setBillFile(file)
        setBillError('')
      } else {
        setBillError('Please upload a PDF, JPG, or PNG file under 10MB')
      }
    }
  }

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

  const handleMonthlySpendChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = restrictNumberInput(e.target.value)
    setForm(f => ({ ...f, monthlySpend: value }))
    setTouched(t => ({ ...t, monthlySpend: true }))
    setErrors(er => ({ ...er, monthlySpend: value && !validateNumberRange(value, 1, 10000) ? 'Please enter a valid amount between £1 and £10,000' : '' }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSendError('')
    setTouched({ name: true, phone: true, postcode: true, monthlySpend: true })

    const validationErrors: ValidationErrors = {}
    if (!validateName(form.name)) validationErrors.name = 'Please enter a valid name'
    if (!validatePhone(form.phone)) validationErrors.phone = 'Please enter a valid UK phone number'
    if (form.postcode && !validatePostcode(form.postcode)) validationErrors.postcode = 'Please enter a valid UK postcode'
    if (form.monthlySpend && !validateNumberRange(form.monthlySpend, 1, 10000)) {
      validationErrors.monthlySpend = 'Please enter a valid amount between £1 and £10,000'
    }
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    if (!form.phone || !form.name) return
    setLoading(true)

    // Every key here is in $LEAD_FIELDS (see the FIX note at the top).
    const payload = {
      source: 'BroadbandPage',
      service: 'Broadband',
      name: form.name,
      phone: form.phone,
      businessName: form.businessName,
      postcode: form.postcode,
      currentSupplier: form.currentProvider,
      currentSpeed: form.currentSpeed,
      contractEndDate: form.contractEndDate,
      ...(form.monthlySpend ? { annualSpend: `£${form.monthlySpend} per month (monthly figure)` } : {}),
      businessType: form.businessType,
      broadbandNotes: form.notes,
      website: form.website,
      ...(billFile ? { bill: billFile } : {}),
    } as LeadPayload

    const ok = await submitLead(payload)
    setLoading(false)
    if (ok) setSubmitted(true)
    else setSendError(`Something went wrong. Please call us on ${SITE.phone}.`)
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setTouched({})
    setBillFile(null)
    setSendError('')
    setForm(EMPTY)
  }

  const err = (k: keyof BroadbandForm) => (errors[k] && touched[k] ? errors[k] : '')
  const fieldCls = (k: keyof BroadbandForm) => `field ${err(k) ? '!border-waste' : ''}`
  const ErrText = ({ k, id }: { k: keyof BroadbandForm; id: string }) =>
    err(k) ? <p id={id} className="mt-1.5 text-[13px] font-semibold text-waste">{err(k)}</p> : null

  return (
    <main className="min-h-svh overflow-hidden bg-white">
      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="bb-hero-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-20 lg:py-28">
          <h1 id="bb-hero-heading" className="text-[2.1rem] leading-[1.05] tracking-tight font-black text-white sm:text-display-xl">
            Compare Business Broadband <span className="whitespace-nowrap">&amp; Leased Lines</span>
          </h1>
          <div className="mt-6 grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <p className="max-w-xl text-lg sm:text-xl leading-relaxed text-white">
              From fibre to leased lines, we compare 30+ providers to find you faster, more reliable broadband for less.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#broadband-quote" className="btn-primary text-base px-7 py-[18px]">
                Get my broadband quote <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/broadband/leased-line-cost-calculator/" className="btn-ghost-light text-base px-7 py-[18px]">
                Leased line cost calculator
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-brand-dark p-6 sm:p-8">
            <p className="text-lg font-black">Broadband or a leased line?</p>
            <p className="mt-3 leading-relaxed text-white">
              It depends on what an hour of downtime costs you. The calculator works out both sides over a 36-month term.
            </p>
            <Link href="/broadband/leased-line-cost-calculator/" className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-bold text-brass hover:text-white">
              Work it out <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          </div>
        </div>
      </section>

      <PlaceBand photo="deansgate-bolton" />

      {/* Why: heading left, a plain two-by-two of points right */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bb-why-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[42%_1fr] lg:gap-0">
          <h2 id="bb-why-heading" className="text-display-lg font-black text-ink lg:pr-12">
            What we compare for you
          </h2>
          <Reveal stagger as="ul" className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {benefits.map(b => (
              <li key={b.title}>
                <h3 className="text-xl font-black text-ink">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-ink">{b.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Indicative pricing as a real comparison table */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bb-pricing-heading">
        <div className="mx-auto max-w-site">
          <div className="max-w-2xl">
            <h2 id="bb-pricing-heading" className="text-display-lg font-black text-ink">
              Typical monthly prices
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              Indicative market bands, not a fixed quote. Your actual price depends on location, provider and requirements. We compare live options across 30+ providers for your exact address.
            </p>
          </div>

          {/* Phones: the bands stacked, no sideways scrolling. */}
          <ul className="mt-10 space-y-4 md:hidden">
            {pricingTiers.map(t => (
              <li key={t.name} className={`rounded-3xl p-6 ${t.popular ? 'bg-brand-soft' : 'bg-white'}`}>
                <p className="text-xl font-black text-ink">
                  {t.name}{t.popular && <span className="ml-2 text-base font-bold text-brand">Most popular</span>}
                </p>
                <p className="mt-2 text-ink">
                  <span className="text-3xl font-black text-brand">{t.price}</span>
                  <span className="ml-1 font-bold">/month</span>
                </p>
                <p className="mt-1 font-bold text-ink">{t.speed}</p>
                <p className="mt-3 leading-relaxed text-ink">{t.features.join(', ')}.</p>
                <a href="#broadband-quote" className={`${t.popular ? 'btn-primary' : 'btn-blue'} mt-5 w-full`}>
                  Get this plan <span className="sr-only">({t.name})</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 hidden overflow-x-auto rounded-3xl bg-white md:block">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Indicative monthly business broadband price bands</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-1/4 p-5 sm:p-6"><span className="sr-only">Band</span></th>
                  {pricingTiers.map(t => (
                    <th key={t.name} scope="col" className={`p-5 sm:p-6 align-bottom ${t.popular ? 'bg-brand-soft' : ''}`}>
                      {t.popular && <span className="mb-1 block text-sm font-bold text-brand">Most popular</span>}
                      <span className="block text-xl font-black text-ink">{t.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-ink">
                <tr className="border-t border-line">
                  <th scope="row" className="p-5 sm:p-6 font-semibold">Price</th>
                  {pricingTiers.map(t => (
                    <td key={t.name} className={`p-5 sm:p-6 ${t.popular ? 'bg-brand-soft' : ''}`}>
                      <span className="text-display-md font-black text-brand">{t.price}</span>
                      <span className="ml-1 font-bold">/month</span>
                    </td>
                  ))}
                </tr>
                <tr className="border-t border-line">
                  <th scope="row" className="p-5 sm:p-6 font-semibold">Speed</th>
                  {pricingTiers.map(t => (
                    <td key={t.name} className={`p-5 sm:p-6 font-bold ${t.popular ? 'bg-brand-soft' : ''}`}>{t.speed}</td>
                  ))}
                </tr>
                <tr className="border-t border-line">
                  <th scope="row" className="p-5 sm:p-6 align-top font-semibold">Includes</th>
                  {pricingTiers.map(t => (
                    <td key={t.name} className={`p-5 sm:p-6 align-top ${t.popular ? 'bg-brand-soft' : ''}`}>
                      <ul className="space-y-2">
                        {t.features.map(f => (
                          <li key={f} className="flex items-start gap-2">
                            <Check size={16} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-5 sm:p-6" />
                  {pricingTiers.map(t => (
                    <td key={t.name} className={`p-5 sm:p-6 ${t.popular ? 'bg-brand-soft' : ''}`}>
                      <a href="#broadband-quote" className={t.popular ? 'btn-primary w-full' : 'btn-blue w-full'}>
                        Get this plan <span className="sr-only">({t.name})</span>
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bb-guide-heading">
        <div className="mx-auto max-w-site">
          <h2 id="bb-guide-heading" className="max-w-3xl text-display-md font-black text-ink">
            Understanding business broadband
          </h2>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {guide.map(g => (
              <div key={g.h}>
                <h3 className="text-xl font-black text-ink">{g.h}</h3>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-ink">{g.p}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-3xl bg-paper p-6 sm:p-8">
            <h3 className="text-lg font-black text-ink">Related reading</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/blog/business-broadband-vs-leased-line/" className="link-arrow leading-snug">
                  Business Broadband vs Leased Line: Cost, Speed and Which You Need <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
                </Link>
              </li>
              <li>
                <Link href="/broadband/leased-line-cost-calculator/" className="link-arrow leading-snug">
                  Leased line cost calculator <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: every answer open, question left, answer right (as on the homepage) */}
      <section className="bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="bb-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="bb-faq-heading" className="text-display-lg font-black text-ink">Broadband questions, answered</h2>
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
      <section id="broadband-quote" className="bg-ink px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white scroll-mt-20" aria-labelledby="bb-quote-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 id="bb-quote-heading" className="text-display-lg font-black">Get your free broadband quote</h2>
            <p className="mt-5 text-lg leading-relaxed text-white">
              Two minutes, and no obligation. An advisor calls you back with your options.
            </p>
            <p className="mt-8 text-white">
              Rather talk now?{' '}
              <a href={`tel:${SITE.phoneE164}`} className="font-bold text-brass underline-offset-4 hover:underline">{SITE.phone}</a>
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink" role="status">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
                <CircleCheckBig size={32} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-black">We&apos;ll be in touch</h3>
              <p className="mt-2 max-w-sm text-ink">Expect a call within 2 hours during business hours.</p>
              <button type="button" onClick={handleReset} className="link-arrow mt-5 min-h-[44px]">
                Get another quote <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="relative rounded-3xl bg-white p-5 sm:p-8 text-ink">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="bb-name" className="field-label">Your name <span className="text-waste">*</span></label>
                  <input id="bb-name" type="text" autoComplete="name" required value={form.name}
                    onChange={handleNameChange} onBlur={() => setTouched(t => ({ ...t, name: true }))}
                    aria-invalid={!!err('name')} aria-describedby={err('name') ? 'bb-name-err' : undefined}
                    className={fieldCls('name')} />
                  <ErrText k="name" id="bb-name-err" />
                </div>
                <div>
                  <label htmlFor="bb-phone" className="field-label">Phone number <span className="text-waste">*</span></label>
                  <input id="bb-phone" type="tel" autoComplete="tel" inputMode="tel" required value={form.phone}
                    onChange={handlePhoneChange} onBlur={() => setTouched(t => ({ ...t, phone: true }))}
                    aria-invalid={!!err('phone')} aria-describedby={err('phone') ? 'bb-phone-err' : undefined}
                    className={fieldCls('phone')} />
                  <ErrText k="phone" id="bb-phone-err" />
                </div>
                <div>
                  <label htmlFor="bb-business" className="field-label">Business name</label>
                  <input id="bb-business" type="text" autoComplete="organization" value={form.businessName}
                    onChange={set('businessName')} className="field" />
                </div>
                <div>
                  <label htmlFor="bb-postcode" className="field-label">Business postcode</label>
                  <input id="bb-postcode" type="text" autoComplete="postal-code" value={form.postcode}
                    onChange={handlePostcodeChange} onBlur={() => setTouched(t => ({ ...t, postcode: true }))}
                    aria-invalid={!!err('postcode')} aria-describedby={err('postcode') ? 'bb-postcode-err' : undefined}
                    className={fieldCls('postcode')} />
                  <ErrText k="postcode" id="bb-postcode-err" />
                </div>
                <div>
                  <label htmlFor="bb-provider" className="field-label">Current provider</label>
                  <input id="bb-provider" type="text" placeholder="e.g. BT, Virgin" value={form.currentProvider}
                    onChange={set('currentProvider')} className="field" />
                </div>
                <div>
                  <label htmlFor="bb-speed" className="field-label">Current speed</label>
                  <input id="bb-speed" type="text" placeholder="e.g. 100Mbps" value={form.currentSpeed}
                    onChange={set('currentSpeed')} className="field" />
                </div>
                <div>
                  <label htmlFor="bb-ced" className="field-label">Contract end date</label>
                  <input id="bb-ced" type="text" placeholder="e.g. Dec 2025" value={form.contractEndDate}
                    onChange={set('contractEndDate')} className="field" />
                </div>
                <div>
                  <label htmlFor="bb-spend" className="field-label">Monthly spend (£)</label>
                  <input id="bb-spend" type="text" inputMode="decimal" value={form.monthlySpend}
                    onChange={handleMonthlySpendChange} onBlur={() => setTouched(t => ({ ...t, monthlySpend: true }))}
                    aria-invalid={!!err('monthlySpend')} aria-describedby={err('monthlySpend') ? 'bb-spend-err' : undefined}
                    className={fieldCls('monthlySpend')} />
                  <ErrText k="monthlySpend" id="bb-spend-err" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bb-type" className="field-label">
                    Business type <span className="font-normal text-ink-muted">(optional)</span>
                  </label>
                  <select id="bb-type" value={form.businessType} onChange={set('businessType')} className="field">
                    <option value="">Choose…</option>
                    <option value="Sole Trader">Sole Trader</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Limited Company">Limited Company</option>
                    <option value="Charity">Charity</option>
                    <option value="Public Sector">Public Sector</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="bb-notes" className="field-label">
                    Additional requirements <span className="font-normal text-ink-muted">(optional)</span>
                  </label>
                  <textarea id="bb-notes" rows={3} value={form.notes} onChange={set('notes')} className="field resize-none" />
                </div>

                <div className="sm:col-span-2">
                  <p className="field-label" id="bb-bill-label">
                    Upload your current bill <span className="font-normal text-ink-muted">(optional)</span>
                  </p>
                  {billFile ? (
                    <div className="flex items-center gap-3 rounded-xl bg-brand-soft px-4 py-3">
                      <Paperclip size={16} className="shrink-0 text-brand" aria-hidden="true" />
                      <span className="flex-1 truncate text-sm font-semibold text-ink">{billFile.name}</span>
                      <button type="button" onClick={() => setBillFile(null)} aria-label="Remove file"
                        className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-white">
                        <X size={16} aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <label htmlFor="bb-bill" className="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl bg-paper px-4 py-4 transition-colors hover:bg-brand-soft focus-within:ring-4 focus-within:ring-brand/15">
                      <Paperclip size={18} className="shrink-0 text-brand" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-bold text-ink">Click to upload your current bill</span>
                        <span className="block text-[13px] text-ink-muted">PDF, JPG or PNG, max 10MB</span>
                      </span>
                      <input id="bb-bill" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleBillChange}
                        aria-labelledby="bb-bill-label" className="sr-only" />
                    </label>
                  )}
                  {billError && <p role="alert" className="mt-1.5 text-[13px] font-semibold text-waste">{billError}</p>}
                </div>

                {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="bb-website">Website</label>
                  <input id="bb-website" type="text" tabIndex={-1} autoComplete="off"
                    value={form.website} onChange={set('website')} />
                </div>
              </div>

              {sendError && (
                <p role="alert" className="mt-4 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">{sendError}</p>
              )}

              <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base">
                {loading ? 'Submitting…' : 'Get my free broadband quote'}
                {!loading && <ArrowRight size={18} aria-hidden="true" />}
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ink-muted">
                <Lock size={12} aria-hidden="true" />
                Your details are safe with us. We&apos;ll never share them.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
