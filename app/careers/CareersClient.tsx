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
//  2. Inputs were `text-xs` (12px). iOS Safari zooms the viewport whenever a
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

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowRight, CircleCheckBig, PoundSterling, Clock, Database, Lock, X, Paperclip,
} from 'lucide-react'
import { submitLead, CV_MAX_BYTES, CV_ACCEPT } from '../lib/submitLead'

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
  { icon: PoundSterling, title: '50% of net commission', desc: 'Average commission to the business is around £1,000 a deal, so roughly £500 to you. Uncapped.' },
  { icon: Database, title: 'CRM and renewal data provided', desc: "You're not cold-guessing. You get the system with freshly validated information." },
  { icon: Lock, title: 'Full rate visibility', desc: 'Every rate and every commission figure is visible to you in the CRM. Nothing hidden behind a manager.' },
  { icon: Clock, title: 'You set the hours', desc: 'Self-employed. Work the hours that suit you — but the results are yours to make.' },
]

const honest = [
  'There is no basic salary. Commission only, and it lands after the deal completes — weeks, not days.',
  'Nobody will chase you to start in the morning. That is the upside and it is also what ends most people.',
  'Rejection is the job. Roughly one in ten on a normal day.',
  'You are self-employed. You handle your own tax and National Insurance.',
]

const FieldError = ({ msg }: { msg?: string }) =>
  msg ? <p className="text-red-500 text-xs font-bold mt-1.5">{msg}</p> : null

// 16px minimum. Below that, iOS Safari zooms the page on focus.
const INPUT_BASE =
  'w-full border-2 rounded-xl px-4 py-3.5 text-base font-medium bg-white ' +
  'placeholder:text-gray-400 text-[#1A1A2E] focus:outline-none transition-colors'

export default function CareersClient() {
  const [form, setForm] = useState<CareersForm>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof CareersForm, string>>>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [deals, setDeals] = useState(4)

  const monthly = deals * DEAL_VALUE * REP_SHARE

  const inputClass = (field: keyof CareersForm) =>
    `${INPUT_BASE} ${
      errors[field]
        ? 'border-red-400 focus:border-red-400'
        : 'border-gray-200 focus:border-[#0057C2]'
    }`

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
      else if (form.cv.size > CV_MAX_BYTES) e.cv = 'That file is over 5 MB — attach a smaller one, or apply without it'
    }
    if (!form.gdpr) e.gdpr = 'Please tick this so we can call you back'
    return e
  }

  const pickCv = (file: File | null) => {
    setForm({ ...form, cv: file })
    setErrors({ ...errors, cv: undefined })
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) {
      setErrors(e)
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
    <div className="text-center py-10">
      <div className="w-14 h-14 rounded-full bg-[#00C48C] text-white flex items-center justify-center mx-auto mb-5">
        <CircleCheckBig size={26} aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-black tracking-tight text-[#1A1A2E] mb-3">
        Got it. We'll call you.
      </h2>
      <p className="text-sm text-[#4A4A5E] max-w-md mx-auto leading-relaxed">
        Usually within a couple of working days. It's a short call — what
        you've done before, how the split works, and whether it suits you.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#0057C2] hover:text-[#003E8A]"
      >
        Back to the site <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>
  ) : (
    <div className="space-y-5">
      <div>
        <label htmlFor="fullName" className="block text-sm font-bold text-[#1A1A2E] mb-2">
          Your name
        </label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
          className={inputClass('fullName')}
          placeholder="First and last name"
        />
        <FieldError msg={errors.fullName} />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-bold text-[#1A1A2E] mb-2">
          Mobile number
        </label>
        <input
          id="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={inputClass('phone')}
          placeholder="07…"
        />
        <FieldError msg={errors.phone} />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-bold text-[#1A1A2E] mb-2">
          Email
        </label>
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={inputClass('email')}
          placeholder="you@example.com"
        />
        <FieldError msg={errors.email} />
      </div>

      {/* Tap targets, not a <select>. A native picker on mobile is three
          interactions; these are one, and the options are readable without
          opening anything. */}
      <div>
        <span className="block text-sm font-bold text-[#1A1A2E] mb-2">
          Which role?
        </span>
        <div className="grid grid-cols-3 gap-2.5">
          {ROLES.map((r) => {
            const active = form.roleType === r.value
            return (
              <button
                key={r.value}
                type="button"
                aria-pressed={active}
                onClick={() => setForm({ ...form, roleType: r.value })}
                className={`rounded-xl border-2 px-2 py-3 text-center transition-colors ${
                  active
                    ? 'border-[#0057C2] bg-[#E0ECFB]'
                    : 'border-gray-200 bg-white hover:border-[#8FB4E4]'
                }`}
              >
                <span className="block text-sm font-black text-[#1A1A2E] leading-tight">
                  {r.label}
                </span>
                <span className="mt-1 block text-[11px] text-[#4A4A5E] leading-tight">
                  {r.hint}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* CV — optional. The native file input is visually hidden but stays
          in the label, so tapping anywhere on the box opens the picker (Files
          on iPhone, Drive/Downloads on Android) and it remains reachable by
          keyboard and screen reader. */}
      <div>
        <span className="block text-sm font-bold text-[#1A1A2E] mb-2">
          CV <span className="font-medium text-[#4A4A5E]">(optional)</span>
        </span>
        {form.cv ? (
          <div className="flex items-center gap-3 rounded-xl border-2 border-[#0057C2] bg-[#E0ECFB] px-4 py-3">
            <Paperclip size={16} className="text-[#0057C2] flex-shrink-0" aria-hidden="true" />
            <span className="flex-1 min-w-0 truncate text-sm font-semibold text-[#1A1A2E]">
              {form.cv.name}
            </span>
            <button
              type="button"
              onClick={() => pickCv(null)}
              aria-label="Remove CV"
              className="rounded-full p-1 text-[#4A4A5E] hover:bg-white hover:text-[#1A1A2E]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <label
            htmlFor="cv"
            className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-4 py-3.5 transition-colors ${
              errors.cv ? 'border-red-400' : 'border-gray-300 hover:border-[#0057C2]'
            }`}
          >
            <Paperclip size={16} className="text-[#0057C2] flex-shrink-0" aria-hidden="true" />
            <span className="text-sm text-[#4A4A5E]">
              <span className="font-bold text-[#0057C2]">Attach a CV</span> — PDF or Word, up to 5 MB
            </span>
            <input
              id="cv"
              type="file"
              accept={CV_ACCEPT}
              className="sr-only"
              onChange={(e) => pickCv(e.target.files?.[0] ?? null)}
            />
          </label>
        )}
        <FieldError msg={errors.cv} />
      </div>

      <details className="group">
        <summary className="cursor-pointer text-sm font-bold text-[#0057C2] hover:underline list-none">
          + Add a note (optional)
        </summary>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="notes" className="block text-sm font-bold text-[#1A1A2E] mb-2">
              Anything you want us to know
            </label>
            <textarea
              id="notes"
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className={inputClass('notes')}
              placeholder="What you've sold before, why this, when you can start."
            />
          </div>
        </div>
      </details>

      {/* Honeypot — hidden from people, filled by bots. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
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

      <label className="flex gap-3 items-start cursor-pointer">
        <input
          type="checkbox"
          checked={form.gdpr}
          onChange={(e) => setForm({ ...form, gdpr: e.target.checked })}
          className="mt-0.5 w-5 h-5 accent-[#0057C2] flex-shrink-0"
        />
        <span className="text-xs text-[#4A4A5E] leading-relaxed">
          I'm happy for mybusinessdeals to call me about this role.
        </span>
      </label>
      <FieldError msg={errors.gdpr} />

      {failed && (
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
          <p className="text-sm text-red-700 leading-relaxed">
            Something went wrong sending that.{form.cv ? ' Try once without the CV attached — if that works, email the CV to us afterwards. ' : ' '}Or call{' '}
            <a href="tel:+441614702343" className="font-bold underline">0161 470 2343</a>{' '}
            or email{' '}
            <a href="mailto:hello@mybusinessdeals.co.uk" className="font-bold underline">
              hello@mybusinessdeals.co.uk
            </a>{' '}
            and we'll pick it up from there.
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-[#0057C2] text-white font-black text-sm px-6 py-4 rounded-full uppercase tracking-wider hover:bg-[#003E8A] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? 'Sending…' : 'Apply'}
      </button>

      <p className="text-[11px] text-[#4A4A5E] text-center leading-relaxed">
        We use this to consider your application and nothing else — see
        our{' '}
        <Link href="/privacy/" className="underline hover:text-[#0057C2]">
          privacy policy
        </Link>
        .
      </p>
    </div>
  )

  return (
    <main className="min-h-screen bg-[#F5F5F2]">
      {/* Hero + form together.
          The form used to sit below four sections of persuasion. Most of this
          page's traffic arrives from the recruitment posts, having already
          read the pitch — making them scroll past it again to find two input
          boxes was the whole problem. The persuasion is still here, below,
          for anyone who needs it. */}
      <section className="bg-[#0057C2] text-white pt-28 pb-14 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.25em] text-[#FFB547] mb-4">
              Now hiring · UK only
            </p>
            <h1 className="text-4xl sm:text-5xl font-black leading-[0.98] tracking-tighter mb-6">
              Field sales &amp; telesales.<br />Commission only.<br />
              <span className="text-[#FFB547]">50% of every deal.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#E0ECFB] max-w-md leading-relaxed">
              We broker energy, insurance, waste and broadband for UK
              businesses. Average commission to us is around £1,000 a deal —
              half of it is yours. You get the CRM, the renewal data and full
              sight of every rate.
            </p>
            <p className="mt-6 text-xs text-[#8FB4E4] leading-relaxed">
              Name, number and email. CV if you have one, no cover letter.
              We'll call you.
            </p>
          </div>

          <div id="apply" className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_24px_60px_-18px_rgba(0,20,60,0.5)]">
            {formBlock}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A2E] mb-8">
            What you get
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {perks.map((p) => {
              const Icon = p.icon
              return (
                <div key={p.title} className="bg-white rounded-2xl p-6 border-l-4 border-[#0057C2]">
                  <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] text-[#0057C2] flex items-center justify-center mb-4">
                    <Icon size={18} strokeWidth={2.2} aria-hidden="true" />
                  </div>
                  <h3 className="font-bold text-sm mb-2 tracking-tight text-[#1A1A2E]">{p.title}</h3>
                  <p className="text-xs text-[#4A4A5E] leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="py-12 px-4 sm:px-6 bg-[#003E8A] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-3">
            What it pays
          </h2>
          <p className="text-xs text-[#8FB4E4] mb-8">
            Drag to set how many deals you close in a month.
          </p>
          <input
            type="range"
            min={1}
            max={20}
            value={deals}
            aria-label="Deals closed per month"
            onChange={(e) => setDeals(Number(e.target.value))}
            className="w-full max-w-md accent-[#FFB547]"
          />
          <p className="mt-5 text-sm text-[#E0ECFB]">
            {deals} {deals === 1 ? 'deal' : 'deals'} a month
          </p>
          <p className="text-5xl sm:text-6xl font-black text-[#FFB547] mt-2">
            £{monthly.toLocaleString('en-GB')}
          </p>
          <p className="text-xs text-[#8FB4E4] mt-3 max-w-md mx-auto leading-relaxed">
            Illustrative, based on a ~£1,000 average commission and a 50% share
            of net commission actually received. Your earnings depend entirely
            on what you close.
          </p>
        </div>
      </section>

      {/* The honest bit — this is the real filter, and it costs nothing. */}
      <section className="py-14 sm:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A2E] mb-3">
            Before you apply
          </h2>
          <p className="text-xs text-[#4A4A5E] mb-7 leading-relaxed">
            We would rather talk you out of it now than have you leave in three
            weeks. Read this properly.
          </p>
          <ul className="space-y-3">
            {honest.map((h) => (
              <li key={h} className="flex gap-3 bg-white rounded-xl p-4 border-l-4 border-[#FFB547]">
                <span className="text-xs text-[#1A1A2E] leading-relaxed">{h}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#4A4A5E] mt-6 leading-relaxed">
            Still here? Then it probably is for you. The people who do well at
            this are the ones who read that list and shrugged.
          </p>

          {!submitted && (
            <a
              href="#apply"
              className="mt-8 inline-flex items-center gap-2 bg-[#0057C2] text-white font-black text-xs px-6 py-3.5 rounded-full uppercase tracking-wider hover:bg-[#003E8A] transition-colors"
            >
              Apply — takes a minute <ArrowRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </section>
    </main>
  )
}