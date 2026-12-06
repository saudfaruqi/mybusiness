'use client'

// app/energy/EnergyClient.tsx
//
// REDESIGN (6 Nov 2026), house rules: no eyebrow labels, no gradients, orbs
// or shadows, no rows of icon cards, no 01/02 numbering, surfaces separated
// by tone only. Per-element GSAP scroll animations replaced by <Reveal>.
//
// FIXES
//  • The quote form sent `monthlySpend`, which $LEAD_FIELDS in
//    public/api/submit-lead.php does not accept, so the spend figure was
//    silently dropped from every energy-page lead. It now goes in
//    `annualSpend`, labelled as a monthly figure so nobody misreads it.
//  • The form posted to the PHP endpoint directly and only checked res.ok:
//    a validation reply (400 / 429) showed nothing, and the GA4 lead event
//    never fired. It now goes through submitLead() and shows an error.
//  • Real <form>, labels on every field, hidden `website` honeypot.
//
// The FAQ list renders ENERGY_FAQS from lib/faqs.ts, which page.tsx also
// feeds to faqSchema(). Keep them the same array.

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, CircleCheckBig, Lock, Paperclip, X } from 'lucide-react'
import { submitLead, type LeadPayload } from '../lib/submitLead'
import {
  validateEnergyForm, validatePhone, validateName, validatePostcode,
  validateNumberRange, formatPostcode, restrictNameInput,
  restrictPhoneInput, restrictNumberInput, restrictDateInput,
  type ValidationErrors,
} from '../lib/validation'
import { ENERGY_FAQS } from '../lib/faqs'
import { SITE } from '../lib/site'
import PanoramaStrip from '../../components/ui/PanoramaStrip'
import Reveal from '../../components/ui/Reveal'

const tabs = [
  { label: 'Gas', desc: 'We compare gas contracts from UK suppliers: fixed rates, variable tariffs and multi-year deals.' },
  { label: 'Electricity', desc: 'From standard tariffs to green energy options, find the electricity deal that fits your business and your budget.' },
  { label: 'Dual Fuel', desc: 'Bundle your gas and electricity with one supplier and get one bill and one renewal date. Often cheaper too.' },
]

const steps = [
  { title: 'Get your quote', desc: 'Tell us about your business and your current energy contract. It takes two minutes.' },
  { title: 'We compare the market', desc: 'We search 30+ suppliers and come back with your options, in order of price.' },
  { title: 'We handle the switch', desc: "You pick your deal and we sort the paperwork. Your supply is not interrupted." },
  { title: 'Start saving', desc: "Your new rates start on your old end date, and we remind you before the next renewal." },
]

const guide = [
  {
    h: 'Fixed vs. variable rates',
    p: 'A fixed-rate contract locks in your unit price and standing charge for the length of the term, usually one to five years. Your bill moves with your usage, not the wholesale market. A variable or deemed rate moves with the market and can rise sharply with little warning. Most businesses on a fixed contract that has lapsed are moved onto a variable or deemed rate automatically, which is usually the most expensive option a supplier offers.',
  },
  {
    h: 'Deemed and out-of-contract rates',
    p: 'If you move into new premises without agreeing a contract, or let an existing one expire without renewing, your supplier will put you on a deemed or out-of-contract rate. These are set by the supplier rather than negotiated, and are typically 30–80% more expensive than a rate you would get by comparing the market. Checking whether you are on one of these rates is often the single biggest saving available to a business that has not switched recently.',
  },
  {
    h: 'Half-hourly vs. non-half-hourly meters',
    p: 'Businesses with higher consumption (broadly, a maximum demand above 100kW) are usually on a half-hourly (HH) meter, which records usage every 30 minutes and is billed on time-of-use rates. Most smaller businesses are on non-half-hourly (NHH) meters, billed on a single unit rate. Your meter type affects which suppliers and tariffs are available to you, and it is one of the details we check before benchmarking your rate.',
  },
  {
    h: 'When to start comparing',
    p: 'Most suppliers will fix a new business energy contract up to 12 months before your current one ends, and British Gas and BG Lite up to 18 months, with no early termination charge because the new contract starts on your end date. Leaving it later than that limits your options, since some suppliers will not quote on a contract with less than a few weeks left to run. We track your renewal date and flag it in good time so you are comparing from a position of choice, not urgency.',
  },
]

const related = [
  { href: '/blog/business-energy-rates/', text: 'Business Energy Rates 2026: What UK Businesses Are Paying Per kWh' },
  { href: '/blog/when-can-you-switch-business-energy-supplier/', text: 'When Can You Switch Business Energy Supplier?' },
  { href: '/blog/how-to-switch-business-energy-supplier/', text: 'How to Switch Business Energy Supplier: Step-by-Step' },
]

const faqs = ENERGY_FAQS

// Other services, as a plain list (the shared CrossSell renders icon cards).
const more = [
  { href: '/insurance/', title: 'Business insurance', desc: "Public liability, employers' liability and commercial cover, compared." },
  { href: '/waste/', title: 'Commercial waste', desc: 'Cut commercial waste collection costs with a better-fitting contract.' },
  { href: '/broadband/', title: 'Business broadband', desc: 'Business fibre, leased lines and connectivity, compared.' },
]

type EnergyForm = {
  energyType: string
  currentSupplier: string
  contractEndDate: string
  monthlySpend: string
  postcode: string
  name: string
  phone: string
  website: string // honeypot
}

const EMPTY: EnergyForm = {
  energyType: '',
  currentSupplier: '',
  contractEndDate: '',
  monthlySpend: '',
  postcode: '',
  name: '',
  phone: '',
  website: '',
}

export default function EnergyPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sendError, setSendError] = useState('')
  const [billFile, setBillFile] = useState<File | null>(null)
  const [billError, setBillError] = useState('')
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<EnergyForm>(EMPTY)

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
    setErrors(er => ({ ...er, monthlySpend: value && !validateNumberRange(value, 1, 100000) ? 'Please enter a valid amount between £1 and £100,000' : '' }))
  }

  const handleContractEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictDateInput(e.target.value)
    if (value.length === 2 && !value.includes('/')) value = value + '/'
    setForm(f => ({ ...f, contractEndDate: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSendError('')
    setTouched({ name: true, phone: true, energyType: true, monthlySpend: true, postcode: true })

    const validationErrors = validateEnergyForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    if (!form.phone || !form.name) return
    setLoading(true)

    // Every key here is in $LEAD_FIELDS. `bill` is sent as a file part; see
    // the note in the report: the PHP endpoint does not attach it yet.
    const payload = {
      source: 'EnergyPage',
      service: 'Energy',
      energyType: form.energyType,
      currentSupplier: form.currentSupplier,
      contractEndDate: form.contractEndDate,
      ...(form.monthlySpend ? { annualSpend: `£${form.monthlySpend} per month (monthly figure)` } : {}),
      postcode: form.postcode,
      name: form.name,
      phone: form.phone,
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

  const err = (k: keyof EnergyForm) => (errors[k] && touched[k] ? errors[k] : '')
  const fieldCls = (k: keyof EnergyForm) => `field ${err(k) ? '!border-waste' : ''}`

  return (
    <main className="min-h-svh overflow-hidden bg-white">
      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="energy-hero-heading">
        <div className="mx-auto grid max-w-site items-end gap-12 px-5 sm:px-8 py-12 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16 lg:py-28">
          <div>
            <h1 id="energy-hero-heading" className="text-display-xl font-black text-cream">
              Compare Business<br />Energy Rates
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-white">
              We compare 30+ suppliers to find you the best business energy rates. Switching is easier than you think.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#energy-quote" className="btn-primary text-base px-7 py-[18px]">
                Get my energy quote <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/energy/instant-quote/" className="btn-ghost-light text-base px-7 py-[18px]">
                See live prices now
              </Link>
            </div>
          </div>

          <nav aria-label="Energy tools" className="rounded-3xl bg-brand-dark p-6 sm:p-8">
            <p className="text-lg font-black">Free energy tools</p>
            <ul className="mt-4 space-y-1">
              {[
                { href: '/energy/instant-quote/', text: 'Live prices in about 3 minutes' },
                { href: '/energy/contract-end-date-checker/', text: 'Contract end date checker' },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="group flex min-h-[48px] items-center justify-between gap-3 rounded-2xl px-3 py-3 -mx-3 font-semibold text-white hover:bg-white/10">
                    {l.text}
                    <ArrowRight size={17} aria-hidden="true" className="shrink-0 text-brass transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <PanoramaStrip photo="winter-hill-panorama" />

      {/* What we compare: real tabs, one large panel */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="compare-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="compare-heading" className="text-display-lg font-black text-ink">What we compare</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink">
              Gas, electricity, or both on one contract.
            </p>
          </div>
          <div>
            <div role="tablist" aria-label="Energy type" className="inline-flex flex-wrap gap-1.5 rounded-full bg-paper p-1.5">
              {tabs.map((tab, i) => (
                <button
                  key={tab.label}
                  id={`energy-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === i}
                  aria-controls="energy-tabpanel"
                  onClick={() => setActiveTab(i)}
                  className={`min-h-[44px] rounded-full px-5 py-2.5 text-[15px] font-bold transition-colors ${
                    activeTab === i ? 'bg-brand text-white' : 'text-ink hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div id="energy-tabpanel" role="tabpanel" aria-labelledby={`energy-tab-${activeTab}`} className="mt-8 rounded-3xl bg-brand-soft p-8 sm:p-10">
              <p className="text-display-md font-black text-ink">{tabs[activeTab].label}</p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink">{tabs[activeTab].desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How switching works: an ordered list, position shows the order */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="switch-heading">
        <div className="mx-auto max-w-site">
          <h2 id="switch-heading" className="max-w-2xl text-display-lg font-black text-ink">How switching works</h2>
          <Reveal stagger as="ol" className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(step => (
              <li key={step.title}>
                <h3 className="text-xl font-black text-ink">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-ink">{step.desc}</p>
              </li>
            ))}
          </Reveal>
          <a href="#energy-quote" className="btn-blue mt-14">
            Start with your quote <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Guide: long-form, two-column reading layout */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="guide-heading">
        <div className="mx-auto max-w-site">
          <h2 id="guide-heading" className="max-w-3xl text-display-md font-black text-ink">
            Understanding business energy contracts
          </h2>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {guide.map(g => (
              <div key={g.h}>
                <h3 className="text-xl font-black text-ink">{g.h}</h3>
                <p className="mt-3 leading-relaxed text-ink">{g.p}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 rounded-3xl bg-paper p-6 sm:p-8">
            <h3 className="text-lg font-black text-ink">Related reading</h3>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {related.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="link-arrow leading-snug">
                    {l.text} <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ: every answer open, question left, answer right (as on the homepage) */}
      <section className="bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="energy-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="energy-faq-heading" className="text-display-lg font-black text-ink">Energy questions, answered</h2>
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
      <section id="energy-quote" className="bg-ink px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white scroll-mt-20" aria-labelledby="energy-quote-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 id="energy-quote-heading" className="text-display-lg font-black">Get your free energy quote</h2>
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
                <div className="sm:col-span-2">
                  <label htmlFor="en-energyType" className="field-label">Energy type</label>
                  <select id="en-energyType" value={form.energyType} onChange={e => setForm(f => ({ ...f, energyType: e.target.value }))} className="field">
                    <option value="">Choose…</option>
                    <option>Gas</option>
                    <option>Electricity</option>
                    <option>Both (Dual Fuel)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="en-supplier" className="field-label">Current supplier</label>
                  <input id="en-supplier" type="text" placeholder="e.g. British Gas" value={form.currentSupplier}
                    onChange={e => setForm(f => ({ ...f, currentSupplier: e.target.value }))} className="field" />
                </div>
                <div>
                  <label htmlFor="en-ced" className="field-label">Contract end date</label>
                  <input id="en-ced" type="text" inputMode="numeric" placeholder="MM/YYYY" value={form.contractEndDate}
                    onChange={handleContractEndDateChange} className="field" />
                </div>
                <div>
                  <label htmlFor="en-spend" className="field-label">Estimated monthly spend (£)</label>
                  <input id="en-spend" type="text" inputMode="decimal" placeholder="e.g. 450" value={form.monthlySpend}
                    onChange={handleMonthlySpendChange} onBlur={() => setTouched(t => ({ ...t, monthlySpend: true }))}
                    aria-invalid={!!err('monthlySpend')} aria-describedby={err('monthlySpend') ? 'en-spend-err' : undefined}
                    className={fieldCls('monthlySpend')} />
                  {err('monthlySpend') && <p id="en-spend-err" className="mt-1.5 text-[13px] font-semibold text-waste">{err('monthlySpend')}</p>}
                </div>
                <div>
                  <label htmlFor="en-postcode" className="field-label">Business postcode</label>
                  <input id="en-postcode" type="text" autoComplete="postal-code" value={form.postcode}
                    onChange={handlePostcodeChange} onBlur={() => setTouched(t => ({ ...t, postcode: true }))}
                    aria-invalid={!!err('postcode')} aria-describedby={err('postcode') ? 'en-postcode-err' : undefined}
                    className={fieldCls('postcode')} />
                  {err('postcode') && <p id="en-postcode-err" className="mt-1.5 text-[13px] font-semibold text-waste">{err('postcode')}</p>}
                </div>
                <div>
                  <label htmlFor="en-name" className="field-label">Your name <span className="text-waste">*</span></label>
                  <input id="en-name" type="text" autoComplete="name" required value={form.name}
                    onChange={handleNameChange} onBlur={() => setTouched(t => ({ ...t, name: true }))}
                    aria-invalid={!!err('name')} aria-describedby={err('name') ? 'en-name-err' : undefined}
                    className={fieldCls('name')} />
                  {err('name') && <p id="en-name-err" className="mt-1.5 text-[13px] font-semibold text-waste">{err('name')}</p>}
                </div>
                <div>
                  <label htmlFor="en-phone" className="field-label">Phone number <span className="text-waste">*</span></label>
                  <input id="en-phone" type="tel" autoComplete="tel" inputMode="tel" required value={form.phone}
                    onChange={handlePhoneChange} onBlur={() => setTouched(t => ({ ...t, phone: true }))}
                    aria-invalid={!!err('phone')} aria-describedby={err('phone') ? 'en-phone-err' : undefined}
                    className={fieldCls('phone')} />
                  {err('phone') && <p id="en-phone-err" className="mt-1.5 text-[13px] font-semibold text-waste">{err('phone')}</p>}
                </div>

                <div className="sm:col-span-2">
                  <p className="field-label" id="en-bill-label">
                    Upload your latest bill <span className="font-normal text-ink-muted">(optional, helps us find a better deal)</span>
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
                    <label htmlFor="en-bill" className="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl bg-paper px-4 py-4 transition-colors hover:bg-brand-soft focus-within:ring-4 focus-within:ring-brand/15">
                      <Paperclip size={18} className="shrink-0 text-brand" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-bold text-ink">Click to upload your energy bill</span>
                        <span className="block text-[13px] text-ink-muted">PDF, JPG or PNG, max 10MB</span>
                      </span>
                      <input id="en-bill" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleBillChange}
                        aria-labelledby="en-bill-label" className="sr-only" />
                    </label>
                  )}
                  {billError && <p role="alert" className="mt-1.5 text-[13px] font-semibold text-waste">{billError}</p>}
                </div>

                {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="en-website">Website</label>
                  <input id="en-website" type="text" tabIndex={-1} autoComplete="off"
                    value={form.website} onChange={e => setForm(f => ({ ...f, website: e.target.value }))} />
                </div>
              </div>

              {sendError && (
                <p role="alert" className="mt-4 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">{sendError}</p>
              )}

              <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base">
                {loading ? 'Submitting…' : 'Get my free energy quote'}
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
