'use client'

// app/careers/CareersClient.tsx
//
// Applications for the two self-employed sales roles. Interactive half of
// /careers/ — page.tsx owns metadata and schema.
//
// REBUILT 12 Oct 2026 — the form had ten required fields.
//
// The old version screened on the same knockout criteria as the structured
// phone interview: UK-based, right to work, willing to work commission-only,
// years in sales, hours per week. The reasoning was that the call should
// start from a qualified applicant. That reasoning is wrong for this role.
//
// These are commission-only, self-employed sales seats. They cost nothing to
// fill badly and everything to leave empty, so the number that matters is
// applications received, not applications pre-qualified. Every one of those
// knockouts takes about fifteen seconds to ask on the phone — and the call
// has to happen anyway, because you cannot assess whether someone can hold a
// conversation with a business owner from a dropdown. Ten required fields
// bought roughly a minute of call time at the cost of an unknown number of
// applicants who closed the tab.
//
// What actually filters applicants is the "Before you apply" section further
// down the page. Someone who reads "there is no basic salary" and keeps
// scrolling has self-selected harder than any form field can.
//
// So: name, phone and email are required, role is a tap with a sensible
// default, a CV is optional, everything else is gone.
//
// Email became required on 12 Oct 2026 — interview details and the contractor
// agreement go out by email, so an application without one cannot progress.
// The CV is optional for the same reason the knockouts went: plenty of good
// telesales people have never written one, and the call is the real screen.
// When one is attached it arrives as a real attachment on the [APPLICATION]
// email, named "CV - <applicant>.pdf". It is never stored on the web server.
//
// Two bugs fixed in the same pass:
//
//  1. `Field` was declared inside the component body, so every render created
//     a NEW component type and React unmounted and remounted every dropdown
//     on each keystroke in the name box. Focus and open-state were lost
//     constantly. Nothing is declared inside the render now.
//
//  2. Inputs were `text-[13px]` (12px). iOS Safari zooms the viewport whenever a
//     focused input is under 16px, so tapping the first field threw the page
//     sideways on an iPhone. All inputs are 16px (`text-base`) now, which is
//     the real reason this felt awkward on a phone.
//
// Submission goes through submitLead() → api/submit-lead.php. `source` is
// 'CareersPage', which both endpoints use to tag the subject line
// [APPLICATION] instead of [Lead]. Adding a field here means adding it to
// LeadPayload, $LEAD_FIELDS in the PHP and LEAD_FIELDS in route.ts — all
// three, or it is sent and silently discarded. Removing one is safe: the
// payload type marks every field optional.

// REDESIGN (6 Nov 2026), plain house style: no eyebrows, badges, orbs,
// shadows or icon-card rows. H1 cut to two lines (was "Field sales &
// telesales. Commission only. 50% of every deal."); the commission terms
// moved into the first sentence of the intro. The form
// still sits in the hero (see above for why). Now a real <form>, so Enter
// submits; the consent checkbox has a proper htmlFor label; the CV is still
// sent as a File part named `cv`, which the PHP endpoint reads from $_FILES.
// Field names unchanged (fullName, email, phone, service, roleType, message,
// gdpr, website, cv) and all accepted by the endpoint.

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import {
  ArrowRight, CircleCheckBig, X, Paperclip, Plus, TriangleAlert,
} from 'lucide-react'
import { submitLead, CV_MAX_BYTES, CV_ACCEPT } from '../lib/submitLead'
import { SITE } from '../lib/site'
import Reveal from '../../components/ui/Reveal'
import PlaceBand from '../../components/ui/PlaceBand'

const DEAL_VALUE = 1000      // average commission to the business, per deal
const REP_SHARE = 0.5        // rep takes 50% of net

type CareersForm = {
  fullName: string
  phone: string
  email: string
  roleType: string
  notes: string
  cv: File | null
  gdpr: boolean
  website: string           // honeypot — must stay empty
}

// Defaults to 'Either' so the role question can never block a submission.
// Someone unsure which seat they want is still an applicant.
const EMPTY: CareersForm = {
  fullName: '', phone: '', email: '', roleType: 'Either',
  notes: '', cv: null, gdpr: false, website: '',
}

const CV_TYPES = /\.(pdf|docx?)$/i

const ROLES = [
  { value: 'Field sales', label: 'Field sales', hint: 'Out meeting businesses' },
  { value: 'Telesales', label: 'Telesales', hint: 'Dialler, from home' },
  { value: 'Either', label: 'Either', hint: 'Not sure yet' },
]

const perks = [
  { title: '50% of net commission', desc: 'Average commission to the business is around £1,000 a deal, so roughly £500 to you. Uncapped.' },
  { title: 'CRM and renewal data provided', desc: "You're not cold-guessing. You get the system with freshly validated information." },
  { title: 'Full rate visibility', desc: 'Every rate and every commission figure is visible to you in the CRM. Nothing hidden behind a manager.' },
  { title: 'You set the hours', desc: 'Self-employed. Work the hours that suit you, but the results are yours to make.' },
]

const honest = [
  'There is no basic salary. Commission only, and it lands after the deal completes: weeks, not days.',
  'Nobody will chase you to start in the morning. That is the upside and it is also what ends most people.',
  'Rejection is the job. Roughly one in ten on a normal day.',
  'You are self-employed. You handle your own tax and National Insurance.',
]

const FieldError = ({ id, msg }: { id: string; msg?: string }) =>
  msg ? <p id={id} className="mt-1.5 text-[13px] font-semibold text-waste">{msg}</p> : null

export default function CareersClient() {
  const [form, setForm] = useState<CareersForm>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof CareersForm, string>>>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [deals, setDeals] = useState(4)

  const monthly = deals * DEAL_VALUE * REP_SHARE

  const inputClass = (field: keyof CareersForm) =>
    `field ${errors[field] ? 'border-waste focus:border-waste focus:ring-waste/15' : ''}`

  const described = (k: keyof CareersForm) =>
    errors[k] ? { 'aria-invalid': true, 'aria-describedby': `cr-${k}-err` } : {}

  // Name, phone and email. The CV checks mirror the server's, so an
  // applicant hears about a wrong file type here, instantly, rather than
  // after the upload has finished.
  const validate = () => {
    const e: Partial<Record<keyof CareersForm, string>> = {}
    if (!form.fullName.trim()) e.fullName = 'Please tell us your name'
    if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Please enter a valid UK phone number'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      e.email = 'Please enter your email address'
    }
    if (form.cv) {
      if (!CV_TYPES.test(form.cv.name)) e.cv = 'Please attach a PDF or Word document'
      else if (form.cv.size > CV_MAX_BYTES) e.cv = 'That file is over 5 MB. Attach a smaller one, or apply without it'
    }
    if (!form.gdpr) e.gdpr = 'Please tick this so we can call you back'
    return e
  }

  const pickCv = (file: File | null) => {
    setForm(f => ({ ...f, cv: file }))
    setErrors(er => ({ ...er, cv: undefined }))
  }

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length > 0) {
      setErrors(e)
      const first = Object.keys(e)[0]
      document.getElementById(first === 'cv' ? 'cv' : first)?.focus()
      return
    }
    setErrors({})
    setLoading(true)
    setFailed(false)

    const ok = await submitLead({
      source: 'CareersPage',
      fullName: form.fullName,
      email: form.email.trim(),
      phone: form.phone,
      service: form.roleType,
      roleType: form.roleType,
      message: form.notes,
      gdpr: form.gdpr,
      website: form.website,
      cv: form.cv ?? undefined,
    })

    setLoading(false)
    // Never show a success screen for a submission that didn't land — an
    // applicant who thinks they applied and hears nothing is worse than one
    // who knows it failed and can email instead.
    if (ok) setSubmitted(true)
    else setFailed(true)
  }

  /* ── the form, rendered once, high on the page ───────────────────────── */
  const formBlock = submitted ? (
    <div className="flex flex-col items-center py-10 text-center" role="status">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
        <CircleCheckBig size={32} aria-hidden="true" />
      </span>
      <h2 className="mt-6 text-2xl font-black text-ink">
        Got it. We&apos;ll call you.
      </h2>
      <p className="mt-2 max-w-md leading-relaxed text-ink">
        Usually within a couple of working days. It&apos;s a short call about what
        you&apos;ve done before, how the split works, and whether it suits you.
      </p>
      <Link href="/" className="link-arrow mt-7 text-sm">
        Back to the site <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  ) : (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
      <div>
        <label htmlFor="fullName" className="field-label">Your name</label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className={inputClass('fullName')}
          placeholder="First and last name"
          {...described('fullName')}
        />
        <FieldError id="cr-fullName-err" msg={errors.fullName} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="field-label">Mobile number</label>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass('phone')}
            placeholder="07…"
            {...described('phone')}
          />
          <FieldError id="cr-phone-err" msg={errors.phone} />
        </div>

        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass('email')}
            placeholder="you@example.com"
            {...described('email')}
          />
          <FieldError id="cr-email-err" msg={errors.email} />
        </div>
      </div>

      {/* Tap targets, not a <select>. A native picker on mobile is three
          interactions; these are one, and the options are readable without
          opening anything. */}
      <fieldset>
        <legend className="field-label">Which role?</legend>
        <div className="grid grid-cols-3 gap-2.5">
          {ROLES.map((r) => {
            const active = form.roleType === r.value
            return (
              <button
                key={r.value}
                type="button"
                aria-pressed={active}
                onClick={() => setForm({ ...form, roleType: r.value })}
                className={`min-h-[64px] rounded-xl px-2 py-3 text-center transition-colors ${
                  active
                    ? 'bg-brand text-white'
                    : 'bg-paper text-ink hover:bg-brand-soft'
                }`}
              >
                <span className="block text-sm font-black leading-tight">{r.label}</span>
                <span className="mt-1 block text-[13px] leading-tight">{r.hint}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {/* CV — optional. The native file input is visually hidden but stays
          in the label, so tapping anywhere on the box opens the picker (Files
          on iPhone, Drive/Downloads on Android) and it remains reachable by
          keyboard and screen reader. */}
      <div>
        <span className="field-label">
          CV <span className="font-normal text-ink-subtle">(optional)</span>
        </span>
        {form.cv ? (
          <div className="flex items-center gap-3 rounded-xl bg-brand-soft px-4 py-3">
            <Paperclip size={16} className="shrink-0 text-brand" aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">
              {form.cv.name}
            </span>
            <button
              type="button"
              onClick={() => pickCv(null)}
              aria-label="Remove CV"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink-muted hover:bg-white hover:text-ink"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <label
            htmlFor="cv"
            className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl px-4 py-3.5 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-brand ${
              errors.cv ? 'bg-waste-soft' : 'bg-paper hover:bg-brand-soft'
            }`}
          >
            <Paperclip size={16} className="shrink-0 text-brand" aria-hidden="true" />
            <span className="text-sm text-ink">
              <span className="font-bold text-brand">Attach a CV</span>. PDF or Word, up to 5 MB
            </span>
            <input
              id="cv"
              type="file"
              accept={CV_ACCEPT}
              className="sr-only"
              onChange={(e) => pickCv(e.target.files?.[0] ?? null)}
              {...described('cv')}
            />
          </label>
        )}
        <FieldError id="cr-cv-err" msg={errors.cv} />
      </div>

      <details className="group">
        <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-sm font-bold text-brand hover:text-brand-dark [&::-webkit-details-marker]:hidden">
          <Plus size={16} aria-hidden="true" className="transition-transform group-open:rotate-45" />
          Add a note (optional)
        </summary>
        <div className="mt-3">
          <label htmlFor="notes" className="field-label">Anything you want us to know</label>
          <textarea
            id="notes"
            rows={3}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className="field"
            placeholder="What you've sold before, why this, when you can start."
          />
        </div>
      </details>

      {/* Honeypot — hidden from people, filled by bots. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor="cr-gdpr" className="flex cursor-pointer items-start gap-3">
          <input
            id="cr-gdpr"
            type="checkbox"
            checked={form.gdpr}
            onChange={(e) => setForm({ ...form, gdpr: e.target.checked })}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-brand"
            {...described('gdpr')}
          />
          <span className="text-base leading-relaxed text-ink">
            I&apos;m happy for mybusinessdeals to call me about this role.
          </span>
        </label>
        <FieldError id="cr-gdpr-err" msg={errors.gdpr} />
      </div>

      {failed && (
        <div role="alert" className="flex gap-3 rounded-xl bg-brass-soft p-4">
          <TriangleAlert size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-waste" />
          <p className="text-sm leading-relaxed text-ink">
            Something went wrong sending that.{form.cv ? ' Try once without the CV attached. If that works, email the CV to us afterwards. ' : ' '}Or call{' '}
            <a href={`tel:${SITE.phoneE164}`} className="font-bold underline">{SITE.phone}</a>{' '}
            or email{' '}
            <a href={`mailto:${SITE.email}`} className="font-bold underline">{SITE.email}</a>{' '}
            and we&apos;ll pick it up from there.
          </p>
        </div>
      )}

      <button type="submit" disabled={loading} className="btn-primary w-full py-[18px] text-base">
        {loading ? 'Sending…' : 'Apply'}
        {!loading && <ArrowRight size={18} aria-hidden="true" />}
      </button>

      <p className="text-center text-[13px] leading-relaxed text-ink-subtle">
        We use this to consider your application and nothing else. See
        our{' '}
        <Link href="/privacy/" className="underline hover:text-brand">
          privacy policy
        </Link>
        .
      </p>
    </form>
  )

  return (
    <main className="min-h-svh bg-white">
      {/* Hero + form together.
          The form used to sit below four sections of persuasion. Most of this
          page's traffic arrives from the recruitment posts, having already
          read the pitch — making them scroll past it again to find two input
          boxes was the whole problem. The persuasion is still here, below,
          for anyone who needs it. */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="careers-heading">
        <div className="mx-auto grid max-w-site items-start gap-12 px-5 sm:px-8 py-14 sm:py-20 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-24">
          <div className="lg:pt-6">
            <h1 id="careers-heading" className="text-display-xl font-black">
              Field sales &amp; telesales jobs
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-white">
              Commission only, 50% of every deal, UK only. We broker energy,
              insurance, waste and broadband for UK businesses. Average
              commission to us is around £1,000 a deal and half of it is yours.
              You get the CRM, the renewal data and full sight of every rate.
            </p>
            <p className="mt-6 leading-relaxed text-white">
              Name, number and email. CV if you have one, no cover letter.
              We&apos;ll call you.
            </p>
            <a href="#before-you-apply" className="btn-ghost-light mt-8 hidden lg:inline-flex">
              Read the honest bit first
            </a>
          </div>

          <div id="apply" className="-mx-5 scroll-mt-28 bg-white px-5 py-8 text-ink sm:mx-0 sm:rounded-4xl sm:p-8">
            {formBlock}
          </div>
        </div>
      </section>

      {/* A place photograph of the town we work from (not our team or office) */}
      <PlaceBand photo="octagon-theatre" />

      {/* What you get: two-column text, no cards */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="perks-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="perks-heading" className="text-display-lg font-black text-ink">What you get</h2>
          <Reveal stagger as="ul" className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {perks.map((p) => (
              <li key={p.title}>
                <h3 className="text-xl font-black text-ink">{p.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-ink">{p.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Earnings calculator: centred, big number */}
      <section className="photo-band photo-mill px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white" aria-labelledby="pay-heading">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pay-heading" className="text-display-lg font-black">What it pays</h2>
          <p className="mt-4 text-lg text-white">Drag to set how many deals you close in a month.</p>
          <label htmlFor="deals" className="sr-only">Deals closed per month</label>
          <input
            id="deals"
            type="range"
            min={1}
            max={20}
            value={deals}
            onChange={(e) => setDeals(Number(e.target.value))}
            className="mt-10 h-11 w-full max-w-md cursor-pointer accent-brass"
          />
          <p className="mt-4 text-display-xl font-black tabular-nums text-brass" aria-live="polite">
            £{monthly.toLocaleString('en-GB')}
          </p>
          <output htmlFor="deals" className="mt-1 block text-lg font-bold text-white">
            a month from {deals} {deals === 1 ? 'deal' : 'deals'}
          </output>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-white">
            Illustrative, based on a ~£1,000 average commission and a 50% share
            of net commission actually received. Your earnings depend entirely
            on what you close.
          </p>
        </div>
      </section>

      {/* The honest bit: this is the real filter, and it costs nothing. */}
      <section id="before-you-apply" className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="honest-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="honest-heading" className="text-display-lg font-black text-ink">Before you apply</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink">
            We would rather talk you out of it now than have you leave in three
            weeks. Read this properly.
          </p>
          <Reveal stagger as="ul" className="mt-10 space-y-6">
            {honest.map((h) => (
              <li key={h} className="text-xl font-bold leading-relaxed text-ink">{h}</li>
            ))}
          </Reveal>
          <p className="mt-10 text-lg leading-relaxed text-ink">
            Still here? Then it probably is for you. The people who do well at
            this are the ones who read that list and shrugged.
          </p>

          {!submitted && (
            <a href="#apply" className="btn-blue mt-8">
              Apply, it takes a minute <ArrowRight size={16} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>
    </main>
  )
}
