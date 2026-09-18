'use client'

// components/calculators/LeasedLineTcoCalculator.tsx
//
// WHY THIS EXISTS
//
// The leased-line cluster is the closest thing to page one on this domain
// (positions 14–25 across seven queries) and the highest contract value we
// broker. Every competing page answers "what does a leased line cost". None
// of them answers the question a business owner actually has, which is
// "is it worth it for me" — and that question is decided by what an hour of
// downtime costs, not by the monthly price.
//
// This tool reframes the comparison around that, which is both the honest
// answer and the one that qualifies a lead. It will tell some people not to
// buy a leased line. That is the point: a tool that always says yes gets
// treated as an advert and never gets linked.
//
// Figures use the £25–£60 broadband and £200–£600+ leased line ranges already
// published in lib/posts.ts.

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Wifi, Check, AlertTriangle } from 'lucide-react'

const gbp = (n: number) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })

export default function LeasedLineTcoCalculator() {
  const [staff, setStaff] = useState(10)
  const [hourlyValue, setHourlyValue] = useState(30)
  const [outageHours, setOutageHours] = useState(8)
  const [broadbandMonthly, setBroadbandMonthly] = useState(45)
  const [leasedMonthly, setLeasedMonthly] = useState(350)
  const [leasedInstall, setLeasedInstall] = useState(0)
  const [failover, setFailover] = useState(true)
  const [revenueStops, setRevenueStops] = useState(false)

  const r = useMemo(() => {
    const TERM = 36 // months — the standard leased line commitment
    const YEARS = TERM / 12

    // Broadband side. A 4G/5G failover is cheap and cuts effective downtime
    // sharply, so it is modelled rather than ignored.
    const failoverMonthly = failover ? 20 : 0
    const broadbandTotal = (broadbandMonthly + failoverMonthly) * TERM

    // Leased lines carry a contractual fix-time SLA, so residual downtime is
    // low but not zero.
    const leasedTotal = leasedMonthly * TERM + leasedInstall

    // Cost of downtime. Staff time is the floor; if trade stops entirely
    // (retail, hospitality, delivery platforms) the real cost is higher, so
    // the multiplier reflects lost margin on top of idle payroll.
    const stoppageMultiplier = revenueStops ? 2 : 1
    const hourlyDowntimeCost = staff * hourlyValue * stoppageMultiplier

    // Effective annual outage hours by option.
    const broadbandOutage = failover ? outageHours * 0.25 : outageHours
    const leasedOutage = outageHours * 0.1 // contractual fix times

    const broadbandDowntime = broadbandOutage * hourlyDowntimeCost * YEARS
    const leasedDowntime = leasedOutage * hourlyDowntimeCost * YEARS

    const broadbandAll = broadbandTotal + broadbandDowntime
    const leasedAll = leasedTotal + leasedDowntime

    const difference = leasedAll - broadbandAll
    const leasedWins = difference < 0

    // Breakeven: annual outage hours at which the two options cost the same.
    const monthlyGap = leasedMonthly - (broadbandMonthly + failoverMonthly)
    const costGapOverTerm = monthlyGap * TERM + leasedInstall
    const downtimeSavedPerHour =
      hourlyDowntimeCost * (failover ? 0.25 : 1) - hourlyDowntimeCost * 0.1
    const breakevenHours =
      downtimeSavedPerHour > 0 ? costGapOverTerm / (downtimeSavedPerHour * YEARS) : Infinity

    return {
      TERM,
      broadbandTotal,
      leasedTotal,
      broadbandDowntime,
      leasedDowntime,
      broadbandAll,
      leasedAll,
      difference: Math.abs(difference),
      leasedWins,
      breakevenHours,
      hourlyDowntimeCost,
    }
  }, [staff, hourlyValue, outageHours, broadbandMonthly, leasedMonthly, leasedInstall, failover, revenueStops])

  const field =
    'w-full rounded-xl border border-[#E8E8E5] bg-white px-4 py-3 text-sm font-semibold text-[#1A1A2E] outline-none transition-colors focus:border-[#0057C2]'
  const label = 'mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]'

  const num = (v: string, min: number, max: number, fallback: number) => {
    const n = Number(v)
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback
  }

  return (
    <div className="rounded-3xl border border-[#E8E8E5] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-2 flex items-center gap-2">
        <Wifi size={18} className="text-[#0057C2]" aria-hidden="true" />
        <h2 className="text-lg font-black tracking-tight text-[#1A1A2E]">
          Leased line vs business broadband, over 36 months
        </h2>
      </div>
      <p className="mb-6 text-sm leading-relaxed text-[#4A4A5E]">
        The monthly price is the wrong comparison on its own. What decides it is what an hour of
        downtime costs you.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="ll-staff">People who need the connection</label>
          <input id="ll-staff" type="number" min={1} max={2000} className={field} value={staff}
            onChange={(e) => setStaff(num(e.target.value, 1, 2000, 10))} />
        </div>
        <div>
          <label className={label} htmlFor="ll-hourly">Average cost per person per hour (£)</label>
          <input id="ll-hourly" type="number" min={1} max={500} className={field} value={hourlyValue}
            onChange={(e) => setHourlyValue(num(e.target.value, 1, 500, 30))} />
        </div>
        <div>
          <label className={label} htmlFor="ll-outage">Hours of outage a year you would expect</label>
          <input id="ll-outage" type="number" min={0} max={200} className={field} value={outageHours}
            onChange={(e) => setOutageHours(num(e.target.value, 0, 200, 8))} />
          <p className="mt-2 text-xs text-[#4A4A5E]">
            If you have no idea, 8 hours is a reasonable starting assumption for a single unresolved
            fault plus a few short drops.
          </p>
        </div>
        <div>
          <label className={label} htmlFor="ll-bb">Business broadband, per month (£)</label>
          <input id="ll-bb" type="number" min={0} max={500} className={field} value={broadbandMonthly}
            onChange={(e) => setBroadbandMonthly(num(e.target.value, 0, 500, 45))} />
        </div>
        <div>
          <label className={label} htmlFor="ll-ll">Leased line, per month (£)</label>
          <input id="ll-ll" type="number" min={0} max={5000} className={field} value={leasedMonthly}
            onChange={(e) => setLeasedMonthly(num(e.target.value, 0, 5000, 350))} />
        </div>
        <div>
          <label className={label} htmlFor="ll-install">Leased line installation / ECC (£)</label>
          <input id="ll-install" type="number" min={0} max={100000} className={field} value={leasedInstall}
            onChange={(e) => setLeasedInstall(num(e.target.value, 0, 100000, 0))} />
          <p className="mt-2 text-xs text-[#4A4A5E]">
            Often £0 on a 36-month term, but excess construction charges apply where new civils are
            needed. Ask before you sign.
          </p>
        </div>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8E8E5] p-4 sm:col-span-2">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#0057C2]" checked={failover}
            onChange={(e) => setFailover(e.target.checked)} />
          <span className="text-sm leading-relaxed text-[#4A4A5E]">
            <span className="font-bold text-[#1A1A2E]">Add 4G/5G failover to the broadband option</span>{' '}
            — roughly £20 a month, and it keeps card payments and core systems running through most
            outages. For most single-site businesses this is the change that removes the case for a
            leased line entirely.
          </span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8E8E5] p-4 sm:col-span-2">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#0057C2]" checked={revenueStops}
            onChange={(e) => setRevenueStops(e.target.checked)} />
          <span className="text-sm leading-relaxed text-[#4A4A5E]">
            <span className="font-bold text-[#1A1A2E]">Trading stops completely during an outage</span>{' '}
            — true for retail, hospitality and anyone taking card or delivery-platform orders. Costs
            more than idle staff time, so downtime is weighted accordingly.
          </span>
        </label>
      </div>

      {/* Results */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[
          { name: 'Business broadband', line: r.broadbandTotal, down: r.broadbandDowntime, total: r.broadbandAll, win: !r.leasedWins },
          { name: 'Leased line', line: r.leasedTotal, down: r.leasedDowntime, total: r.leasedAll, win: r.leasedWins },
        ].map((o) => (
          <div
            key={o.name}
            className={`rounded-2xl p-6 ${o.win ? 'bg-[#003E8A] text-white' : 'border border-[#E8E8E5] bg-[#F5F5F2]'}`}
          >
            <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${o.win ? 'text-[#FFB547]' : 'text-[#4A4A5E]'}`}>
              {o.name}{o.win ? ' — lower total cost' : ''}
            </p>
            <p className={`mt-2 text-3xl font-black tracking-tight ${o.win ? 'text-white' : 'text-[#1A1A2E]'}`}>
              {gbp(o.total)}
            </p>
            <p className={`mt-1 text-xs ${o.win ? 'text-white/70' : 'text-[#4A4A5E]'}`}>
              over {r.TERM} months, all in
            </p>
            <dl className={`mt-4 space-y-1 border-t pt-4 text-xs ${o.win ? 'border-white/20 text-white/80' : 'border-[#E8E8E5] text-[#4A4A5E]'}`}>
              <div className="flex justify-between"><dt>Line and install</dt><dd className="font-bold">{gbp(o.line)}</dd></div>
              <div className="flex justify-between"><dt>Cost of downtime</dt><dd className="font-bold">{gbp(o.down)}</dd></div>
            </dl>
          </div>
        ))}
      </div>

      <div
        className={`mt-5 rounded-2xl border-l-4 p-5 ${
          r.leasedWins ? 'border-[#00C48C] bg-[#E9FBF5]' : 'border-[#FFB547] bg-[#FFF6E8]'
        }`}
      >
        <p className="flex items-center gap-2 text-sm font-black text-[#1A1A2E]">
          {r.leasedWins ? <Check size={16} className="text-[#00C48C]" /> : <AlertTriangle size={16} className="text-[#FFB547]" />}
          {r.leasedWins
            ? 'A leased line is likely worth it for you'
            : 'Business broadband is probably the better buy'}
        </p>
        <p className="mt-2 text-sm leading-[1.7] text-[#4A4A5E]">
          {r.leasedWins ? (
            <>
              On these numbers, downtime costs you {gbp(r.hourlyDowntimeCost)} an hour, and the
              leased line comes out roughly {gbp(r.difference)} cheaper across the term once that is
              counted. The dedicated, uncontended connection and the contractual fix time are doing
              the work here — not the speed.
            </>
          ) : (
            <>
              On these numbers the leased line costs about {gbp(r.difference)} more across the term
              than it saves.{' '}
              {Number.isFinite(r.breakevenHours) && r.breakevenHours > 0 ? (
                <>
                  It would start to pay for itself at around{' '}
                  <strong>{Math.ceil(r.breakevenHours)} hours of outage a year</strong>. If your
                  actual experience is worse than that, revisit it.
                </>
              ) : (
                <>Business broadband with a failover covers this use case comfortably.</>
              )}
            </>
          )}
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-white transition-transform hover:scale-105">
          Get real quotes for both <ArrowRight size={13} />
        </Link>
        <Link href="/blog/business-broadband-vs-leased-line" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-[#0057C2] transition-colors hover:bg-[#0057C2] hover:text-white">
          Read the full comparison
        </Link>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#4A4A5E]">
        Estimates only, and deliberately simplified. Real leased line pricing depends on your
        postcode, the distance to the nearest point of presence and whether new civils are needed —
        which is why an excess construction charge can turn a £0 install into a five-figure one.
        Downtime modelling assumes a failover cuts effective outage to about a quarter and a
        contractual SLA to about a tenth; your experience will vary.
      </p>
    </div>
  )
}