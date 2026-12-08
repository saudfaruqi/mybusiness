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
import { BG_RENEWAL_MONTHS, RENEWAL_MONTHS, renewalOpens } from '../../app/lib/renewal-window'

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
    // Most suppliers fix a renewal up to 12 months ahead; some go to 18
    // (app/lib/renewal-window.ts). No supplier is named on the site (owner,
    // 9 Dec 2026).
    const windowOpens = renewalOpens(end, RENEWAL_MONTHS)
    const bgOpens = renewalOpens(end, BG_RENEWAL_MONTHS)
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

    let status: 'expired' | 'urgent' | 'open' | 'bg' | 'early'
    if (daysToEnd < 0) status = 'expired'
    else if (daysToNotice <= 0) status = 'urgent'
    else if (today >= windowOpens) status = 'open'
    else if (today >= bgOpens) status = 'bg'
    else status = 'early'

    return {
      end, daysToEnd, windowOpens, bgOpens, noticeDeadline, daysToNotice,
      hasUsage, annualOnFixed, annualOnDeemed, exposure, status,
    }
  }, [endDate, annualKwh, noticeDays])

  const fmt = (d: Date) =>
    d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  // Status colours use the palette tokens only (redesign, 6 Nov 2026).
  const BANNER = {
    expired: {
      cls: 'bg-waste-soft',
      tile: 'bg-waste text-white',
      icon: <AlertTriangle size={18} aria-hidden="true" />,
      title: 'Your contract has already ended',
    },
    urgent: {
      cls: 'bg-brass-soft',
      tile: 'bg-brand-deep text-white',
      icon: <Clock size={18} aria-hidden="true" />,
      title: 'Your notice deadline has passed',
    },
    open: {
      cls: 'bg-energy-soft',
      tile: 'bg-energy text-white',
      icon: <Check size={18} aria-hidden="true" />,
      title: 'Your switching window is open',
    },
    bg: {
      cls: 'bg-energy-soft',
      tile: 'bg-energy text-white',
      icon: <Check size={18} aria-hidden="true" />,
      title: 'Some suppliers can fix your renewal now',
    },
    early: {
      cls: 'bg-white',
      tile: 'bg-brand text-white',
      icon: <CalendarClock size={18} aria-hidden="true" />,
      title: 'Too early to lock a rate, but worth diarising',
    },
  } as const

  return (
    <div className="card overflow-hidden max-sm:-mx-5 max-sm:rounded-none">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        {/* Inputs */}
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-black text-ink">
            When can you switch, and at what cost?
          </h2>
          <p className="mt-3 leading-relaxed text-ink">
            Your contract end date is on your bill, your welcome letter, or available from your supplier
            if you ring and ask. They have to tell you.
          </p>

          <div className="mt-7 space-y-5">
            <div>
              <label className="field-label" htmlFor="ced">Contract end date</label>
              <input id="ced" type="date" className="field" value={endDate}
                onChange={(e) => setEndDate(e.target.value)} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <label className="field-label" htmlFor="notice">Notice period (days)</label>
                <select id="notice" className="field" value={noticeDays}
                  onChange={(e) => setNoticeDays(Number(e.target.value))}>
                  {[0, 30, 60, 90, 120].map((d) => (
                    <option key={d} value={d}>{d === 0 ? 'None stated' : `${d} days`}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label" htmlFor="kwh">
                  Annual usage in kWh <span className="font-normal text-ink-subtle">(optional)</span>
                </label>
                <input id="kwh" type="number" min={0} inputMode="numeric" placeholder="e.g. 30000" className="field"
                  value={annualKwh} onChange={(e) => setAnnualKwh(e.target.value)} />
              </div>
            </div>
          </div>
        </div>

        {/* Result */}
        <div className="bg-brand-soft p-6 sm:p-8" aria-live="polite">
          {!r && (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center rounded-3xl bg-white/60 p-8 text-center">
              <CalendarClock size={28} className="text-ink-subtle" aria-hidden="true" />
              <p className="mt-4 max-w-xs text-ink">
                Enter your contract end date to see your switching window.
              </p>
            </div>
          )}

          {r && (
            <>
              <div className={`rounded-3xl p-5 sm:p-6 ${BANNER[r.status].cls}`}>
                <p className="flex items-center gap-3 text-lg font-black text-ink">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${BANNER[r.status].tile}`}>
                    {BANNER[r.status].icon}
                  </span>
                  {BANNER[r.status].title}
                </p>
                <p className="mt-3 leading-relaxed text-ink">
                  {r.status === 'expired' && (
                    <>
                      Your contract ended on {fmt(r.end)}, {Math.abs(r.daysToEnd)} days ago. If nothing
                      was agreed, you are almost certainly on deemed or out-of-contract rates now. There
                      is no notice period to serve on deemed rates, so you can move as soon as a new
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
                      supply starting on your existing end date, with no early termination charge. Your
                      notice deadline is {fmt(r.noticeDeadline)}, {r.daysToNotice} days away.
                    </>
                  )}
                  {r.status === 'bg' && (
                    <>
                      Your contract ends on {fmt(r.end)}, in {r.daysToEnd} days. Some suppliers
                      fix renewals up to 18 months ahead, so you can lock a rate with them now, starting
                      on your existing end date. Most other suppliers will price it from{' '}
                      {fmt(r.windowOpens)}. Your notice deadline is {fmt(r.noticeDeadline)}.
                    </>
                  )}
                  {r.status === 'early' && (
                    <>
                      Your contract ends on {fmt(r.end)}, in {r.daysToEnd} days. Some suppliers
                      can fix a renewal from {fmt(r.bgOpens)}, 18 months ahead, and most others
                      from {fmt(r.windowOpens)}, 12 months ahead. Put those dates and your notice deadline of{' '}
                      {fmt(r.noticeDeadline)} in the diary now. Missing them is how businesses end up
                      on deemed rates.
                    </>
                  )}
                </p>
              </div>

              {/* Key dates */}
              <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {[
                  { k: 'Some suppliers from', v: fmt(r.bgOpens) },
                  { k: 'Most suppliers from', v: fmt(r.windowOpens) },
                  { k: 'Notice due', v: fmt(r.noticeDeadline) },
                  { k: 'Contract ends', v: fmt(r.end) },
                ].map((d) => (
                  <div key={d.k} className="rounded-2xl bg-white p-4">
                    <dt className="text-[13px] font-semibold text-ink-subtle">{d.k}</dt>
                    <dd className="mt-1 font-black leading-snug text-ink">{d.v}</dd>
                  </div>
                ))}
              </dl>

              {r.hasUsage && (
                <div className="mt-4 rounded-3xl bg-brand-dark p-6 text-white">
                  <p className="text-sm font-semibold text-white/75">
                    What lapsing onto deemed rates would cost you
                  </p>
                  <p className="mt-2 text-display-md font-black text-brass">
                    {gbp(r.exposure)} <span className="text-base font-bold text-white">a year</span>
                  </p>
                  <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/20 pt-5 text-sm">
                    <div>
                      <dt className="text-[13px] text-white/70">On a negotiated fix</dt>
                      <dd className="mt-1 font-black">{gbp(r.annualOnFixed)}</dd>
                      <dd className="text-[13px] text-white/70">{RATES.fixedLow}–{RATES.fixedHigh}p/kWh</dd>
                    </div>
                    <div>
                      <dt className="text-[13px] text-white/70">On deemed rates</dt>
                      <dd className="mt-1 font-black">{gbp(r.annualOnDeemed)}</dd>
                      <dd className="text-[13px] text-white/70">{RATES.deemedLow}–{RATES.deemedHigh}p/kWh</dd>
                    </div>
                  </dl>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact/" className="btn-primary">
                  {r.status === 'expired' || r.status === 'urgent'
                    ? 'Get me off these rates'
                    : 'Benchmark my renewal'}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/blog/when-can-you-switch-business-energy-supplier/" className="btn-ghost">
                  How switching windows work
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <p className="px-6 py-5 text-[13px] leading-relaxed text-ink-subtle sm:px-8">
        Indicative only. Notice periods, rollover terms and early termination charges are set by
        your own contract, so check the principal terms rather than relying on this. Rate ranges are
        the same figures published in our{' '}
        <Link href="/blog/business-energy-rates/" className="font-semibold text-brand underline decoration-brand/30 underline-offset-2">
          business energy rates guide
        </Link>{' '}
        and are refreshed as the market moves. Your actual price depends on your meter, postcode,
        consumption and credit position.
      </p>
    </div>
  )
}
