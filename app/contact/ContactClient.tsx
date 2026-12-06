'use client'

// app/contact/ContactClient.tsx
//
// REDESIGN + FIXES (6 Nov 2026)
//  • Brand-blue hero (no photo on the critical path). H1 text unchanged.
//  • Split layout: ways to reach us on the left, the form on the right.
//    Plain house style: no eyebrows, badges, orbs, shadows or icon cards.
//  • Real <form>: Enter submits, every field has a <label htmlFor>, and the
//    consent box is a real checkbox (it was a clickable <div>, which a
//    keyboard or screen-reader user could not tick, so they could not send).
//  • `service` and `bestTime` are now sent as their own fields (both are in
//    $LEAD_FIELDS) instead of only being folded into `message`, so the lead
//    email subject names the service. The message keeps the same summary.
//  • Honeypot `website` field added, matching the other forms.
//  • A failed send now tells the visitor and gives the phone number; before,
//    the button just stopped spinning and nothing happened.
//  • Per-element GSAP timelines replaced by the shared <Reveal>.

import { useState, type FormEvent } from 'react'
import { Phone, ArrowRight, CircleCheckBig, Lock } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { SITE } from '../lib/site'
import Reveal from '../../components/ui/Reveal'
import PlaceBand from '../../components/ui/PlaceBand'

// ─── WhatsApp config ─────────────────────────────────────────────────────
// ⚠️ STILL NEEDS A REAL NUMBER — the value below is your 0161 landline,
// reformatted into wa.me's required international-digits-only syntax so the
// link at least resolves correctly. But a landline cannot run WhatsApp, so
// this button will currently fail for anyone who taps it. Replace
// WHATSAPP_NUMBER with a real WhatsApp Business *mobile* number before this
// card goes live — international format, digits only, no leading 0, no
// spaces/dashes (e.g. UK mobile 07123 456789 -> '447123456789').
const WHATSAPP_NUMBER = '441614702343'
const WHATSAPP_MESSAGE = "Hi, I'd like to find out more about a business deal."
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

type Card = { title: string; desc: string; value: string; href: string | null }

const contactCards: Card[] = [
  { title: 'Call us', desc: 'Mon to Fri, 9am to 5pm', value: '0161 470 2343', href: 'tel:01614702343' },
  { title: 'WhatsApp', desc: 'Usually reply within 30 mins. Message us anytime.', value: 'Open WhatsApp', href: WHATSAPP_LINK },
  { title: 'Business hours', desc: 'Same-day callback guaranteed', value: 'Mon to Fri, 9am to 5pm', href: null },
]

const services = ['Energy', 'Insurance', 'Waste Collection', 'Broadband', 'Not sure, help me choose']
const times = ['Morning (9am–12pm)', 'Afternoon (12pm–3pm)', 'Late afternoon (3pm–5pm)', 'Any time']

type ContactForm = {
  fullName: string
  businessName: string
  email: string
  phone: string
  service: string
  bestTime: string
  message: string
  gdpr: boolean
  website: string // honeypot
}

const EMPTY: ContactForm = {
  fullName: '', businessName: '', email: '', phone: '',
  service: '', bestTime: '', message: '', gdpr: false, website: '',
}

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sendError, setSendError] = useState('')
  const [form, setForm] = useState<ContactForm>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({})

  const set = <K extends keyof ContactForm>(k: K, v: ContactForm[K]) => {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: undefined }))
  }

  const validate = () => {
    const e: Partial<Record<keyof ContactForm, string>> = {}
    if (!form.fullName.trim()) e.fullName = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (!form.service) e.service = 'Please select a service'
    if (!form.gdpr) e.gdpr = 'Please agree to be contacted'
    return e
  }

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    setSendError('')
    const e = validate()
    if (Object.keys(e).length > 0) {
      setErrors(e)
      const first = Object.keys(e)[0]
      document.getElementById(`ct-${first}`)?.focus()
      return
    }
    setLoading(true)
    const ok = await submitLead({
      source: 'ContactPage',
      fullName: form.fullName,
      businessName: form.businessName,
      email: form.email,
      phone: form.phone,
      service: form.service,
      ...(form.bestTime ? { bestTime: form.bestTime } : {}),
      message: `Service: ${form.service}${form.bestTime ? ` | Best time: ${form.bestTime}` : ''}${form.message ? ` | ${form.message}` : ''}`,
      gdpr: form.gdpr,
      website: form.website,
    })
    setLoading(false)
    if (ok) setSubmitted(true)
    else setSendError(`Something went wrong sending your enquiry. Please call us on ${SITE.phone}.`)
  }

  const fieldClass = (k: keyof ContactForm) =>
    `field ${errors[k] ? 'border-waste focus:border-waste focus:ring-waste/15' : ''}`

  const err = (k: keyof ContactForm) =>
    errors[k] ? <p id={`ct-${k}-err`} className="mt-1.5 text-[13px] font-semibold text-waste">{errors[k]}</p> : null

  const described = (k: keyof ContactForm) =>
    errors[k] ? { 'aria-invalid': true, 'aria-describedby': `ct-${k}-err` } : {}

  return (
    <main className="min-h-svh bg-white">
      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-20 lg:py-24">
          <h1 id="contact-heading" className="max-w-3xl text-display-xl font-black">
            Let&apos;s find you a better deal.
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            Fill in the form and one of our team will be in touch within 2 hours during office hours (Mon to Fri, 9am to 5pm). There is no obligation to switch.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#enquiry" className="btn-primary text-base px-7 py-[18px]">
              Send your enquiry <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="btn-ghost-light text-base px-7 py-[18px]">
              <Phone size={17} aria-hidden="true" /> {SITE.phone}
            </a>
          </div>
        </div>
      </section>

      {/* The area we work in (not our office) */}
      <PlaceBand photo="farnworth-library" />

      {/* Reach us + form */}
      <section id="enquiry" className="scroll-mt-20 bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left: direct routes, plain type */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-display-lg font-black text-ink">Other ways to reach us</h2>
            <Reveal stagger as="ul" className="mt-10 space-y-8">
              {contactCards.map(card => {
                const external = card.href?.startsWith('http')
                return (
                  <li key={card.title}>
                    <p className="font-bold text-ink">{card.title}</p>
                    {card.href ? (
                      <a
                        href={card.href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="mt-1 inline-flex min-h-[44px] items-center text-display-md font-black text-brand hover:text-brand-dark"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-display-md font-black text-ink">{card.value}</p>
                    )}
                    <p className="mt-1 text-ink">{card.desc}</p>
                  </li>
                )
              })}
              <li>
                <p className="font-bold text-ink">Where we are</p>
                <p className="mt-2 max-w-[65ch] text-lg leading-relaxed text-ink">
                  Our registered office is at {SITE.address.street}, {SITE.address.locality} {SITE.address.postcode}.
                  We work with businesses across the North West and the rest of the UK.
                </p>
              </li>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal className="-mx-5 bg-white px-5 py-8 sm:mx-0 sm:rounded-3xl sm:p-10">
            {submitted ? (
              <div className="flex flex-col items-center py-8 text-center" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
                  <CircleCheckBig size={32} aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-display-md font-black text-ink">You&apos;re all set</h2>
                <p className="mt-3 max-w-sm leading-relaxed text-ink">
                  Thanks for getting in touch. One of our team will call you back within 2 hours during business hours.
                </p>
                <p className="mt-2 max-w-sm text-sm text-ink-subtle">
                  If you need us sooner, give us a ring or drop us a WhatsApp. The details are on this page.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setForm(EMPTY)
                    setErrors({})
                  }}
                  className="btn-blue mt-8"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="text-display-md font-black text-ink">Send your enquiry</h2>
                <p className="mt-3 max-w-[65ch] text-lg leading-relaxed text-ink">
                  Tell us which service you need and when suits you for a call. Fields marked * are required.
                </p>

                <Reveal stagger step={60} className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-fullName" className="field-label">Full name *</label>
                    <input id="ct-fullName" type="text" autoComplete="name" value={form.fullName}
                      onChange={e => set('fullName', e.target.value)} className={fieldClass('fullName')} {...described('fullName')} />
                    {err('fullName')}
                  </div>
                  <div>
                    <label htmlFor="ct-businessName" className="field-label">Business name</label>
                    <input id="ct-businessName" type="text" autoComplete="organization" value={form.businessName}
                      onChange={e => set('businessName', e.target.value)} className="field" />
                  </div>
                  <div>
                    <label htmlFor="ct-email" className="field-label">Email address *</label>
                    <input id="ct-email" type="email" autoComplete="email" placeholder="you@business.co.uk" value={form.email}
                      onChange={e => set('email', e.target.value)} className={fieldClass('email')} {...described('email')} />
                    {err('email')}
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="field-label">Phone number *</label>
                    <input id="ct-phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone}
                      onChange={e => set('phone', e.target.value)} className={fieldClass('phone')} {...described('phone')} />
                    {err('phone')}
                  </div>
                  <div>
                    <label htmlFor="ct-service" className="field-label">Service needed *</label>
                    <select id="ct-service" value={form.service} onChange={e => set('service', e.target.value)}
                      className={fieldClass('service')} {...described('service')}>
                      <option value="">Select a service</option>
                      {services.map(s => <option key={s}>{s}</option>)}
                    </select>
                    {err('service')}
                  </div>
                  <div>
                    <label htmlFor="ct-bestTime" className="field-label">Best time to call</label>
                    <select id="ct-bestTime" value={form.bestTime} onChange={e => set('bestTime', e.target.value)} className="field">
                      <option value="">No preference</option>
                      {times.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="ct-message" className="field-label">
                      Message <span className="font-normal text-ink-subtle">(optional)</span>
                    </label>
                    <textarea id="ct-message" rows={4} value={form.message}
                      onChange={e => set('message', e.target.value)} className="field resize-none" />
                  </div>

                  {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="ct-website">Website</label>
                    <input id="ct-website" type="text" tabIndex={-1} autoComplete="off"
                      value={form.website} onChange={e => set('website', e.target.value)} />
                  </div>
                </Reveal>

                <div className="mt-5">
                  <label htmlFor="ct-gdpr" className="flex cursor-pointer items-start gap-3">
                    <input
                      id="ct-gdpr"
                      type="checkbox"
                      checked={form.gdpr}
                      onChange={e => set('gdpr', e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-brand"
                      {...described('gdpr')}
                    />
                    <span className="text-lg leading-relaxed text-ink">
                      I agree to be contacted by mybusinessdeals regarding my enquiry. We&apos;ll never share your details with third parties for marketing purposes. View our{' '}
                      <a href="/privacy/" className="font-semibold text-brand underline underline-offset-2">Privacy Policy</a>. *
                    </span>
                  </label>
                  {err('gdpr')}
                </div>

                {sendError && (
                  <p role="alert" className="mt-5 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">{sendError}</p>
                )}

                <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base">
                  {loading ? 'Sending…' : 'Send my enquiry'}
                  {!loading && <ArrowRight size={18} aria-hidden="true" />}
                </button>
                <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ink-subtle">
                  <Lock size={12} aria-hidden="true" />
                  GDPR compliant. We&apos;ll only contact you about your enquiry.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </main>
  )
}
