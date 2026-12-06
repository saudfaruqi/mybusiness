'use client'

// components/home/RenewalPlanner.tsx
//
// The homepage's one live thing. The visitor picks the month their contract
// ends and gets real dates worked out from today: when suppliers will start
// pricing a renewal, the last day to give notice, and where that leaves them.
//
// Same rules as components/calculators/ContractEndDateChecker.tsx, both from
// app/lib/renewal-window.ts. Suppliers price a renewal 12 to 18 months ahead;
// the planner shows the earliest (18 months) and names no supplier (owner,
// 7 Dec 2026). 30-day notice by default. No prices, no savings figures.
//
// "Book my benchmark" pre-fills the contract-end band on the quote form below
// via a window event (see LeadCaptureBanner), then scrolls to it.

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CalendarDays, ChevronDown } from 'lucide-react'
import { BG_RENEWAL_MONTHS, renewalOpens } from '../../app/lib/renewal-window'

const DAY = 86_400_000
const NOTICE_DAYS = 30

type Choice = { value: string; label: string }
type Row = { k: string; v: string }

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

const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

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
        title: 'You are probably on out-of-contract rates.',
        body: 'They cost more than a fixed deal. Book a benchmark and we can usually move you quickly.',
        rows: [] as Row[],
        band: toBand(null, value),
      }
    }
    if (value === 'unknown') {
      return {
        title: 'Send us a bill and we will find it.',
        body: 'It is on your bill or welcome letter. We check it as part of the benchmark.',
        rows: [] as Row[],
        band: toBand(null, value),
      }
    }
    const [y, m] = value.split('-').map(Number)
    // Contracts usually end on the last day of a month.
    const end = new Date(y, m, 0)
    const daysToEnd = Math.round((end.getTime() - today.getTime()) / DAY)
    const opens = renewalOpens(end, BG_RENEWAL_MONTHS)
    const notice = new Date(end.getTime() - NOTICE_DAYS * DAY)
    const daysToNotice = Math.round((notice.getTime() - today.getTime()) / DAY)
    const daysToOpen = Math.round((opens.getTime() - today.getTime()) / DAY)

    const title =
      daysToNotice <= 0 ? 'Your notice date has passed. Call us today.'
      : today >= opens ? `Your window is open. ${daysToNotice} days to give notice.`
      : `Your renewal window opens in ${daysToOpen} days.`
    return {
      title,
      body: '',
      rows: [
        { k: 'Fix a new price from', v: fmt(opens) },
        { k: 'Give notice by', v: fmt(notice) },
        { k: 'Contract ends', v: fmt(end) },
      ] as Row[],
      band: toBand(daysToEnd, value),
    }
  }, [value, today])

  const book = () => {
    if (r) window.dispatchEvent(new CustomEvent('mbd:contract-end', { detail: r.band }))
    document.getElementById('quote-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="rounded-2xl bg-white p-5 text-ink sm:p-7">
      <p className="text-[13px] font-bold uppercase tracking-[0.12em] text-brand">Renewal planner</p>
      <h2 id="planner-heading" className="mt-2 text-[1.4rem] font-black leading-tight sm:text-[1.6rem]">
        When does your energy contract end?
      </h2>
      <label htmlFor="planner-month" className="sr-only">
        The month your contract ends, from your bill
      </label>
      {/* A quiet filled control, no outline: calendar icon, bold value, chevron. */}
      <div className="relative mt-5">
        <CalendarDays
          size={20}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand"
        />
        <select
          id="planner-month"
          value={value}
          onChange={e => setValue(e.target.value)}
          className={`h-14 w-full cursor-pointer appearance-none rounded-xl border-0 bg-paper pl-12 pr-12 text-[16px] font-bold transition-colors hover:bg-[#EEEEEA] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
            value ? 'text-ink' : 'text-ink-muted'
          }`}
       >
          <option value="">Choose a month</option>
          {months.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
        </select>
        <ChevronDown
          size={20}
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-muted"
        />
      </div>

      {/* One panel, the same size in every state, so nothing on the page
          moves when a month is picked. */}
      <div aria-live="polite" className="mt-4 flex h-[10.75rem] flex-col rounded-xl bg-sand p-4 sm:h-[10.5rem] sm:p-5">
        {!r ? (
          <div className="my-auto">
            <p className="text-[1.75rem] font-black leading-none sm:text-[2.1rem] tracking-[-0.02em] text-brand-deep">12–18 months</p>
            <p className="mt-2 text-[14px] leading-relaxed text-ink sm:mt-3 sm:text-[15px]">
              That is how far ahead suppliers will price your renewal. Pick your month to see your dates.
            </p>
          </div>
        ) : r.rows.length ? (
          <>
            <p className="text-[15px] font-black leading-snug text-ink">{r.title}</p>
            <dl className="mt-auto divide-y divide-line/80 text-[14px] sm:text-[15px]">
              {r.rows.map(row => (
                <div key={row.k} className="flex items-baseline justify-between gap-4 py-2 last:pb-0">
                  <dt className="text-ink-muted">{row.k}</dt>
                  <dd className="font-bold tabular-nums text-ink">{row.v}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <>
            <p className="text-[1.15rem] font-black leading-snug text-ink">{r.title}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{r.body}</p>
          </>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <button type="button" onClick={book} className="btn-primary">
          Book my benchmark <ArrowRight size={18} aria-hidden="true" />
        </button>
        <Link href="/energy/contract-end-date-checker/" className="link-arrow min-h-[44px] text-[15px]">
          Full checker
        </Link>
      </div>
    </div>
  )
}
