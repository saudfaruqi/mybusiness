'use client'

// components/home/RenewalPlanner.tsx
//
// The homepage's one live thing. The visitor picks the month their contract
// ends and gets real dates worked out from today: when suppliers will start
// pricing a renewal, the last day to give notice, and where that leaves them.
//
// Same rules as components/calculators/ContractEndDateChecker.tsx, both from
// app/lib/renewal-window.ts (most suppliers fix a renewal up to 12 months
// ahead, British Gas and BG Lite up to 18; 30-day notice by default), so the
// two tools never disagree. No prices, no savings figures.
//
// "Book my benchmark" pre-fills the contract-end band on the quote form below
// via a window event (see LeadCaptureBanner), then scrolls to it.

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { BG_RENEWAL_MONTHS, RENEWAL_MONTHS, renewalOpens } from '../../app/lib/renewal-window'

const DAY = 86_400_000
const NOTICE_DAYS = 30

type Choice = { value: string; label: string }

function buildMonths(today: Date): Choice[] {
  const out: Choice[] = [
    { value: 'ended', label: 'It has already ended' },
  ]
  for (let i = 0; i < 24; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1)
    out.push({
      value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
    })
  }
  out.push({ value: 'unknown', label: "I'm not sure" })
  return out
}

/** Maps a result onto the quote form's contract-end bands. */
function toBand(daysToEnd: number | null, value: string) {
  if (value === 'ended') return 'OutOfContract'
  if (value === 'unknown' || daysToEnd === null) return 'Unknown'
  if (daysToEnd < 0) return 'OutOfContract'
  if (daysToEnd <= 92) return '0-3m'
  if (daysToEnd <= 183) return '3-6m'
  if (daysToEnd <= 366) return '6-12m'
  return '12m+'
}

const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export default function RenewalPlanner() {
  // Today is read in the browser, not at build time: the site is a static
  // export, so a build-time date would go stale and break hydration.
  const [today, setToday] = useState<Date | null>(null)
  useEffect(() => {
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    setToday(t)
  }, [])
  const months = useMemo(() => (today ? buildMonths(today) : []), [today])
  const [value, setValue] = useState('')

  const r = useMemo(() => {
    if (!value || !today) return null
    if (value === 'ended') {
      return {
        title: 'You are probably on out-of-contract rates now.',
        body: 'When a business contract lapses, suppliers move it onto deemed or out-of-contract rates, which cost more than a negotiated fix. Get a benchmark now and we can usually move you quickly.',
        rows: [] as [string, string][],
        band: toBand(null, value),
      }
    }
    if (value === 'unknown') {
      return {
        title: 'Send us a recent bill and we will find it.',
        body: 'The end date is on your bill or your welcome letter, and your supplier has to tell you if you ring and ask. We check it as part of the benchmark.',
        rows: [] as [string, string][],
        band: toBand(null, value),
      }
    }
    const [y, m] = value.split('-').map(Number)
    // Contracts usually end on the last day of a month.
    const end = new Date(y, m, 0)
    const daysToEnd = Math.round((end.getTime() - today.getTime()) / DAY)
    const windowOpens = renewalOpens(end, RENEWAL_MONTHS)
    const bgOpens = renewalOpens(end, BG_RENEWAL_MONTHS)
    const notice = new Date(end.getTime() - NOTICE_DAYS * DAY)
    const daysToNotice = Math.round((notice.getTime() - today.getTime()) / DAY)

    let title: string
    let body: string
    if (daysToNotice <= 0) {
      title = 'Your notice date has passed or is today.'
      body = 'Ring us today and we will check your terms. Some contracts need written notice before you can move, and the clock is running.'
    } else if (today >= windowOpens) {
      title = `Your window is open. ${daysToNotice} days left to give notice.`
      body = 'Suppliers will price your renewal now. This is the best time to benchmark, while you can still choose.'
    } else if (today >= bgOpens) {
      const daysToWindow = Math.round((windowOpens.getTime() - today.getTime()) / DAY)
      title = `British Gas can fix your renewal now. Most others in ${daysToWindow} days.`
      body = 'British Gas and BG Lite price up to 18 months ahead, so you can lock a rate today. We can benchmark them now and check the rest of the market as it opens.'
    } else {
      const daysToWindow = Math.round((windowOpens.getTime() - today.getTime()) / DAY)
      const daysToBg = Math.round((bgOpens.getTime() - today.getTime()) / DAY)
      title = `Too early to fix a price. British Gas opens in ${daysToBg} days, most others in ${daysToWindow}.`
      body = 'We can benchmark now so you know where you stand, and diarise the renewal so it never rolls over.'
    }
    return {
      title,
      body,
      rows: [
        ['British Gas and BG Lite can fix from', fmt(bgOpens)],
        ['Most suppliers can fix from', fmt(windowOpens)],
        ['Last day to give 30 days’ notice', fmt(notice)],
        ['Your contract ends', fmt(end)],
      ] as [string, string][],
      band: toBand(daysToEnd, value),
    }
  }, [value, today])

  const book = () => {
    if (r) window.dispatchEvent(new CustomEvent('mbd:contract-end', { detail: r.band }))
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Shown before a month is picked, so the panel keeps the same shape and
  // nothing below it jumps when the result appears.
  const rows: [string, string][] = r?.rows.length ? r.rows : [
    ['British Gas and BG Lite can fix from', 'Not set yet'],
    ['Most suppliers can fix from', 'Not set yet'],
    ['Last day to give 30 days’ notice', 'Not set yet'],
    ['Your contract ends', 'Not set yet'],
  ]

  return (
    <div className="bg-white p-5 text-ink sm:p-8">
      <h2 id="planner-heading" className="text-[1.6rem] font-black leading-tight sm:text-[1.9rem]">
        When does your energy contract end?
      </h2>
      <label htmlFor="planner-month" className="mt-5 block text-[15px] font-semibold">
        The month on your bill or welcome letter
      </label>
      <select
        id="planner-month"
        value={value}
        onChange={e => setValue(e.target.value)}
        className="field mt-2 text-lg font-semibold"
      >
        <option value="">Choose a month</option>
        {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
      </select>

      <div aria-live="polite" className="mt-6">
        {r && r.rows.length === 0 ? (
          <div>
            <p className="text-xl font-black leading-snug">{r.title}</p>
            <p className="mt-2 leading-relaxed">{r.body}</p>
          </div>
        ) : (
          <>
            {r && <p className="text-xl font-black leading-snug">{r.title}</p>}
            <dl className={`${r ? 'mt-4' : ''} space-y-2`}>
              {rows.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 bg-paper px-4 py-3">
                  <dt className="text-[15px] text-ink">{k}</dt>
                  <dd className={`shrink-0 text-right text-[15px] font-bold ${r ? 'text-ink' : 'text-ink-muted'}`}>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[15px] leading-relaxed">
              {r ? r.body : 'Your dates are worked out from today, on this page. Nothing is saved or sent.'}
            </p>
          </>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        {r && (
          <button type="button" onClick={book} className="btn-primary">
            Book my benchmark <ArrowRight size={18} aria-hidden="true" />
          </button>
        )}
        <Link href="/energy/contract-end-date-checker/" className="link-arrow min-h-[44px] text-[15px]">
          {r ? 'Full checker' : 'Open the full checker'}
        </Link>
      </div>
    </div>
  )
}
