'use client'

// components/calculators/ContractEndDateChecker.tsx
//
// WHY THIS EXISTS
//
// This is the highest-intent tool of the three. Somebody entering a contract
// end date is a business that is about to renew — the exact audience the
// 78k-record calling list targets, arriving inbound instead of being dialled.
//
// It also does the single most useful thing we can do for a business owner:
// tells them, in one screen, whether their switching window is open and what
// it costs them if they miss it. Deemed rates (33–45p/kWh against 23–30p on a
// negotiated fix) are the most expensive avoidable cost in this market, and
// almost every business that lands on them did so by not knowing a date.
//
// Rates match the ranges published in lib/posts.ts. No browser storage.

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CalendarClock, AlertTriangle, Check, Clock } from 'lucide-react'

const gbp = (n: number) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })

/** p/kWh. Same ranges as the business energy rates guide. */
const RATES = {
  fixedLow: 23,
  fixedHigh: 30,
  deemedLow: 33,
  deemedHigh: 45,
}

const DAY = 86_400_000

export default function ContractEndDateChecker() {
  const [endDate, setEndDate] = useState('')
  const [annualKwh, setAnnualKwh] = useState('')
  const [noticeDays, setNoticeDays] = useState(30)

  const r = useMemo(() => {
    if (!endDate) return null
    const end = new Date(endDate + 'T00:00:00')
    if (Number.isNaN(end.getTime())) return null

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const daysToEnd = Math.round((end.getTime() - today.getTime()) / DAY)
    // Suppliers will generally price a renewal up to ~6 months ahead.
    const windowOpens = new Date(end.getTime() - 183 * DAY)
    const noticeDeadline = new Date(end.getTime() - noticeDays * DAY)
    const daysToNotice = Math.round((noticeDeadline.getTime() - today.getTime()) / DAY)

    const kwh = parseFloat(annualKwh)
    const hasUsage = Number.isFinite(kwh) && kwh > 0

    // Annual exposure if the contract lapses onto deemed rates.
    const fixedMid = ((RATES.fixedLow + RATES.fixedHigh) / 2) / 100
    const deemedMid = ((RATES.deemedLow + RATES.deemedHigh) / 2) / 100
    const annualOnFixed = hasUsage ? kwh * fixedMid : 0
    const annualOnDeemed = hasUsage ? kwh * deemedMid : 0
    const exposure = annualOnDeemed - annualOnFixed

    let status: 'expired' | 'urgent' | 'open' | 'early'
    if (daysToEnd < 0) status = 'expired'
    else if (daysToNotice <= 0) status = 'urgent'
    else if (today >= windowOpens) status = 'open'
    else status = 'early'

    return {
      end, daysToEnd, windowOpens, noticeDeadline, daysToNotice,
      hasUsage, annualOnFixed, annualOnDeemed, exposure, status,
    }
  }, [endDate, annualKwh, noticeDays])

  const fmt = (d: Date) =>
    d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  const field =
    'w-full rounded-xl border border-[#E8E8E5] bg-white px-4 py-3 text-sm font-semibold text-[#1A1A2E] outline-none transition-colors focus:border-[#0057C2]'
  const label = 'mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]'

  const BANNER = {
    expired: {
      cls: 'border-[#C0392B] bg-[#FDECEA]',
      icon: <AlertTriangle size={16} className="text-[#C0392B]" />,
      title: 'Your contract has already ended',
    },
    urgent: {
      cls: 'border-[#FFB547] bg-[#FFF6E8]',
      icon: <Clock size={16} className="text-[#FFB547]" />,
      title: 'Your notice deadline has passed',
    },
    open: {
      cls: 'border-[#00C48C] bg-[#E9FBF5]',
      icon: <Check size={16} className="text-[#00C48C]" />,
      title: 'Your switching window is open',
    },
    early: {
      cls: 'border-[#0057C2] bg-[#E0ECFB]',
      icon: <CalendarClock size={16} className="text-[#0057C2]" />,
      title: 'Too early to lock a rate — but worth diarising',
    },
  } as const

  return (
    <div className="rounded-3xl border border-[#E8E8E5] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-2 flex items-center gap-2">
        <CalendarClock size={18} className="text-[#0057C2]" aria-hidden="true" />
        <h2 className="text-lg font-black tracking-tight text-[#1A1A2E]">
          When can you switch, and what does waiting cost?
        </h2>
      </div>
      <p className="mb-6 text-sm leading-relaxed text-[#4A4A5E]">
        Your contract end date is on your bill, your welcome letter, or available from your supplier
        if you ring and ask — they have to tell you.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label className={label} htmlFor="ced">Contract end date</label>
          <input id="ced" type="date" className={field} value={endDate}
            onChange={(e) => setEndDate(e.target.value)} />
        </div>
        <div>
          <label className={label} htmlFor="notice">Notice period (days)</label>
          <select id="notice" className={field} value={noticeDays}
            onChange={(e) => setNoticeDays(Number(e.target.value))}>
            {[0, 30, 60, 90, 120].map((d) => (
              <option key={d} value={d}>{d === 0 ? 'None stated' : `${d} days`}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="kwh">Annual usage in kWh (optional)</label>
          <input id="kwh" type="number" min={0} placeholder="e.g. 30000" className={field}
            value={annualKwh} onChange={(e) => setAnnualKwh(e.target.value)} />
        </div>
      </div>

      {!r && (
        <p className="mt-6 rounded-2xl border border-dashed border-[#E8E8E5] p-6 text-center text-sm text-[#4A4A5E]">
          Enter your contract end date to see your switching window.
        </p>
      )}

      {r && (
        <>
          <div className={`mt-8 rounded-2xl border-l-4 p-5 ${BANNER[r.status].cls}`}>
            <p className="flex items-center gap-2 text-sm font-black text-[#1A1A2E]">
              {BANNER[r.status].icon}
              {BANNER[r.status].title}
            </p>
            <p className="mt-2 text-sm leading-[1.7] text-[#4A4A5E]">
              {r.status === 'expired' && (
                <>
                  Your contract ended on {fmt(r.end)}, {Math.abs(r.daysToEnd)} days ago. If nothing
                  was agreed, you are almost certainly on deemed or out-of-contract rates now. There
                  is no notice period to serve on deemed rates — you can move as soon as a new
                  contract is agreed, and every week you wait costs money.
                </>
              )}
              {r.status === 'urgent' && (
                <>
                  Your contract ends on {fmt(r.end)}, in {r.daysToEnd} days, and your{' '}
                  {noticeDays}-day notice deadline of {fmt(r.noticeDeadline)} has already passed.
                  Depending on your terms you may roll onto out-of-contract rates. Agree a new
                  contract now so the switch completes at your end date rather than after it.
                </>
              )}
              {r.status === 'open' && (
                <>
                  Your contract ends on {fmt(r.end)}, in {r.daysToEnd} days. Suppliers will price a
                  renewal from around {fmt(r.windowOpens)}, so you can lock a rate now with the new
                  supply starting on your existing end date — no early termination charge. Your
                  notice deadline is {fmt(r.noticeDeadline)}, {r.daysToNotice} days away.
                </>
              )}
              {r.status === 'early' && (
                <>
                  Your contract ends on {fmt(r.end)}, in {r.daysToEnd} days. Most suppliers will not
                  quote more than about six months ahead, so the practical window opens around{' '}
                  {fmt(r.windowOpens)}. Put that date and your notice deadline of{' '}
                  {fmt(r.noticeDeadline)} in the diary now — missing them is how businesses end up
                  on deemed rates.
                </>
              )}
            </p>
          </div>

          {r.hasUsage && (
            <div className="mt-5 rounded-2xl bg-[#003E8A] p-6 text-white">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
                What lapsing onto deemed rates would cost you
              </p>
              <p className="mt-2 text-3xl font-black tracking-tight text-[#FFB547] sm:text-4xl">
                {gbp(r.exposure)} <span className="text-sm font-bold text-white">a year</span>
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 text-sm">
                <div>
                  <dt className="text-xs text-white/60">On a negotiated fix</dt>
                  <dd className="mt-1 font-black">{gbp(r.annualOnFixed)}</dd>
                  <dd className="text-xs text-white/60">{RATES.fixedLow}–{RATES.fixedHigh}p/kWh</dd>
                </div>
                <div>
                  <dt className="text-xs text-white/60">On deemed rates</dt>
                  <dd className="mt-1 font-black">{gbp(r.annualOnDeemed)}</dd>
                  <dd className="text-xs text-white/60">{RATES.deemedLow}–{RATES.deemedHigh}p/kWh</dd>
                </div>
              </dl>
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-white transition-transform hover:scale-105">
              {r.status === 'expired' || r.status === 'urgent'
                ? 'Get me off these rates'
                : 'Benchmark my renewal'}
              <ArrowRight size={13} />
            </Link>
            <Link href="/blog/when-can-you-switch-business-energy-supplier" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-[#0057C2] transition-colors hover:bg-[#0057C2] hover:text-white">
              How switching windows work
            </Link>
          </div>
        </>
      )}

      <p className="mt-5 text-xs leading-relaxed text-[#4A4A5E]">
        Indicative only. Notice periods, rollover terms and early termination charges are set by
        your own contract, so check the principal terms rather than relying on this. Rate ranges are
        the same figures published in our{' '}
        <Link href="/blog/business-energy-rates" className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2">
          business energy rates guide
        </Link>{' '}
        and are refreshed as the market moves — your actual price depends on your meter, postcode,
        consumption and credit position.
      </p>
    </div>
  )
}