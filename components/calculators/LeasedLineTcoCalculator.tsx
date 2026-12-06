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
import { ArrowRight, Check, AlertTriangle } from 'lucide-react'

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

  const num = (v: string, min: number, max: number, fallback: number) => {
    const n = Number(v)
    return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : fallback
  }

  const options = [
    { name: 'Business broadband', line: r.broadbandTotal, down: r.broadbandDowntime, total: r.broadbandAll, win: !r.leasedWins },
    { name: 'Leased line', line: r.leasedTotal, down: r.leasedDowntime, total: r.leasedAll, win: r.leasedWins },
  ]
  const maxTotal = Math.max(r.broadbandAll, r.leasedAll, 1)

  const toggleRow = 'flex min-h-[44px] cursor-pointer items-start gap-3 rounded-2xl bg-paper p-4 transition-colors hover:bg-brand-soft'

  return (
    <div className="card overflow-hidden max-sm:-mx-5 max-sm:rounded-none">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        {/* Inputs */}
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-black text-ink">
            Leased line vs broadband over 36 months
          </h2>
          <p className="mt-3 leading-relaxed text-ink">
            The monthly price is the wrong comparison on its own. What decides it is what an hour of
            downtime costs you.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="ll-staff">People who need the connection</label>
              <input id="ll-staff" type="number" min={1} max={2000} inputMode="numeric" className="field" value={staff}
                onChange={(e) => setStaff(num(e.target.value, 1, 2000, 10))} />
            </div>
            <div>
              <label className="field-label" htmlFor="ll-hourly">Average cost per person per hour (£)</label>
              <input id="ll-hourly" type="number" min={1} max={500} inputMode="numeric" className="field" value={hourlyValue}
                onChange={(e) => setHourlyValue(num(e.target.value, 1, 500, 30))} />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="ll-outage">Hours of outage a year you would expect</label>
              <input id="ll-outage" type="number" min={0} max={200} inputMode="numeric" className="field" value={outageHours}
                onChange={(e) => setOutageHours(num(e.target.value, 0, 200, 8))} />
              <p className="mt-2 text-[13px] leading-relaxed text-ink-subtle">
                If you have no idea, 8 hours is a reasonable starting assumption for a single unresolved
                fault plus a few short drops.
              </p>
            </div>
            <div>
              <label className="field-label" htmlFor="ll-bb">Business broadband, per month (£)</label>
              <input id="ll-bb" type="number" min={0} max={500} inputMode="numeric" className="field" value={broadbandMonthly}
                onChange={(e) => setBroadbandMonthly(num(e.target.value, 0, 500, 45))} />
            </div>
            <div>
              <label className="field-label" htmlFor="ll-ll">Leased line, per month (£)</label>
              <input id="ll-ll" type="number" min={0} max={5000} inputMode="numeric" className="field" value={leasedMonthly}
                onChange={(e) => setLeasedMonthly(num(e.target.value, 0, 5000, 350))} />
            </div>
            <div className="sm:col-span-2">
              <label className="field-label" htmlFor="ll-install">Leased line installation / ECC (£)</label>
              <input id="ll-install" type="number" min={0} max={100000} inputMode="numeric" className="field" value={leasedInstall}
                onChange={(e) => setLeasedInstall(num(e.target.value, 0, 100000, 0))} />
              <p className="mt-2 text-[13px] leading-relaxed text-ink-subtle">
                Often £0 on a 36-month term, but excess construction charges apply where new civils are
                needed. Ask before you sign.
              </p>
            </div>

            <label className={`${toggleRow} sm:col-span-2`}>
              <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" checked={failover}
                onChange={(e) => setFailover(e.target.checked)} />
              <span className="text-sm leading-relaxed text-ink">
                <span className="block font-bold text-ink">Add 4G/5G failover to the broadband option</span>
                Roughly £20 a month, and it keeps card payments and core systems running through most
                outages. For most single-site businesses this is the change that removes the case for a
                leased line entirely.
              </span>
            </label>

            <label className={`${toggleRow} sm:col-span-2`}>
              <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" checked={revenueStops}
                onChange={(e) => setRevenueStops(e.target.checked)} />
              <span className="text-sm leading-relaxed text-ink">
                <span className="block font-bold text-ink">Trading stops completely during an outage</span>
                True for retail, hospitality and anyone taking card or delivery-platform orders. Costs
                more than idle staff time, so downtime is weighted accordingly.
              </span>
            </label>
          </div>
        </div>

        {/* Results */}
        <div className="bg-brand-soft p-6 sm:p-8" aria-live="polite">
          <div className="lg:sticky lg:top-28">
            <h3 className="text-lg font-black text-ink">Your result over 36 months</h3>

            <div className="mt-5 space-y-4">
              {options.map((o) => (
                <div
                  key={o.name}
                  className={`rounded-3xl p-5 sm:p-6 transition-colors duration-300 ${o.win ? 'bg-brand-dark text-white' : 'bg-white'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className={`text-sm font-bold ${o.win ? 'text-white' : 'text-ink'}`}>{o.name}</h4>
                    {o.win && <p className="text-sm font-bold text-brass">Lower total cost</p>}
                  </div>
                  <p className={`mt-2 text-display-md font-black tabular-nums ${o.win ? 'text-white' : 'text-ink'}`}>
                    {gbp(o.total)}
                  </p>
                  <p className={`text-[13px] ${o.win ? 'text-white/80' : 'text-ink-muted'}`}>
                    over {r.TERM} months, all in
                  </p>
                  {/* Bar: share of the larger total, so the gap reads at a glance. */}
                  <div className={`mt-4 h-2 overflow-hidden rounded-full ${o.win ? 'bg-white/15' : 'bg-brand-soft'}`} aria-hidden="true">
                    <div
                      className={`h-full rounded-full transition-[width] duration-500 ease-out ${o.win ? 'bg-brand' : 'bg-brand/40'}`}
                      style={{ width: `${Math.max(4, (o.total / maxTotal) * 100)}%` }}
                    />
                  </div>
                  <dl className={`mt-4 space-y-1.5 text-sm ${o.win ? 'text-white' : 'text-ink'}`}>
                    <div className="flex justify-between"><dt>Line and install</dt><dd className="font-bold tabular-nums">{gbp(o.line)}</dd></div>
                    <div className="flex justify-between"><dt>Cost of downtime</dt><dd className="font-bold tabular-nums">{gbp(o.down)}</dd></div>
                  </dl>
                </div>
              ))}
            </div>

            <div
              className={`mt-4 rounded-3xl p-5 sm:p-6 ${
                r.leasedWins ? 'bg-energy-soft' : 'bg-brass-soft'
              }`}
            >
              <p className="flex items-center gap-3 font-black text-ink">
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${r.leasedWins ? 'bg-energy text-white' : 'bg-brass text-ink'}`}>
                  {r.leasedWins ? <Check size={17} aria-hidden="true" /> : <AlertTriangle size={17} aria-hidden="true" />}
                </span>
                {r.leasedWins
                  ? 'A leased line is likely worth it for you'
                  : 'Business broadband is probably the better buy'}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {r.leasedWins ? (
                  <>
                    On these numbers, downtime costs you {gbp(r.hourlyDowntimeCost)} an hour, and the
                    leased line comes out roughly {gbp(r.difference)} cheaper across the term once that is
                    counted. The dedicated, uncontended connection and the contractual fix time are doing
                    the work here, not the speed.
                  </>
                ) : (
                  <>
                    On these numbers the leased line costs about {gbp(r.difference)} more across the term
                    than it saves.{' '}
                    {Number.isFinite(r.breakevenHours) && r.breakevenHours > 0 ? (
                      <>
                        It would start to pay for itself at around{' '}
                        <strong className="text-ink">{Math.ceil(r.breakevenHours)} hours of outage a year</strong>. If your
                        actual experience is worse than that, revisit it.
                      </>
                    ) : (
                      <>Business broadband with a failover covers this use case comfortably.</>
                    )}
                  </>
                )}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link href="/contact/" className="btn-primary">
                Get real quotes for both <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/blog/business-broadband-vs-leased-line/" className="btn-ghost">
                Read the full comparison
              </Link>
            </div>
          </div>
        </div>
      </div>

      <p className="px-6 py-5 text-[13px] leading-relaxed text-ink-subtle sm:px-8">
        Estimates only, and deliberately simplified. Real leased line pricing depends on your
        postcode, the distance to the nearest point of presence and whether new civils are needed,
        which is why an excess construction charge can turn a £0 install into a five-figure one.
        Downtime modelling assumes a failover cuts effective outage to about a quarter and a
        contractual SLA to about a tenth; your experience will vary.
      </p>
    </div>
  )
}
