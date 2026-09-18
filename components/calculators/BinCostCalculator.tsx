'use client'

// components/calculators/BinCostCalculator.tsx
//
// WHY THIS EXISTS
//
// Commercial waste is priced per lift, not per kilo. That single fact decides
// most of what a business pays, and almost nobody works it out — which is why
// this calculator is the most linkable asset in the waste cluster. It gives a
// number people cite, and it makes the sales argument for us: if you are
// emptying a half-full bin, you are buying air on a schedule.
//
// No browser storage — state only. Every figure is derived from the £5–£30
// per lift range already published in lib/posts.ts, so the tool can never
// contradict the guides.

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AlertTriangle, ArrowRight, Check, Trash2 } from 'lucide-react'

/** Indicative per-lift prices. Same source as the blog's £5–£30 range. */
const BIN_TYPES = [
  { litres: 240, label: '240L', low: 5, high: 12 },
  { litres: 360, label: '360L', low: 7, high: 16 },
  { litres: 660, label: '660L', low: 11, high: 22 },
  { litres: 1100, label: '1100L', low: 15, high: 30 },
] as const

const FREQUENCIES = [
  { label: 'Twice weekly', perYear: 104 },
  { label: 'Weekly', perYear: 52 },
  { label: 'Fortnightly', perYear: 26 },
  { label: 'Monthly', perYear: 12 },
] as const

const FILL_LEVELS = [
  { label: 'Overflowing', pct: 110 },
  { label: 'Full', pct: 100 },
  { label: 'About three quarters', pct: 75 },
  { label: 'About half', pct: 50 },
  { label: 'Under half', pct: 30 },
] as const

const gbp = (n: number) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 })

export default function BinCostCalculator() {
  const [binIndex, setBinIndex] = useState(2) // 660L
  const [quantity, setQuantity] = useState(1)
  const [freqIndex, setFreqIndex] = useState(1) // weekly
  const [fillIndex, setFillIndex] = useState(1) // full
  const [knownPrice, setKnownPrice] = useState('')

  const result = useMemo(() => {
    const bin = BIN_TYPES[binIndex]
    const freq = FREQUENCIES[freqIndex]
    const fill = FILL_LEVELS[fillIndex]

    const entered = parseFloat(knownPrice)
    const usingOwnPrice = Number.isFinite(entered) && entered > 0
    const lowPerLift = usingOwnPrice ? entered : bin.low
    const highPerLift = usingOwnPrice ? entered : bin.high

    const liftsPerYear = freq.perYear * quantity
    const annualLow = lowPerLift * liftsPerYear
    const annualHigh = highPerLift * liftsPerYear

    // Litres you actually pay to move, vs litres of waste you actually have.
    const litresPaidFor = bin.litres * liftsPerYear
    const litresUsed = litresPaidFor * (fill.pct / 100)
    const wastedLitres = Math.max(0, litresPaidFor - litresUsed)
    const wastedShare = litresPaidFor ? wastedLitres / litresPaidFor : 0

    // What the same volume would cost on a right-sized setup.
    let verdict: 'over' | 'under' | 'good'
    let advice: string

    if (fill.pct >= 110) {
      verdict = 'under'
      advice =
        'Your bin is overflowing before collection. Overfilled bins commonly attract side-waste or penalty charges, and a lid that will not close is the usual trigger. Going up a size, or adding a lift, is almost always cheaper than paying those charges — and a bigger bin on the same frequency usually costs less per litre.'
    } else if (fill.pct >= 75) {
      verdict = 'good'
      advice =
        'This is roughly the right shape. A bin that is between three quarters and completely full at collection is what you are aiming for — you are paying per lift, so a full bin is a lift well spent.'
    } else {
      verdict = 'over'
      const cheaperBin = BIN_TYPES[Math.max(0, binIndex - 1)]
      const cheaperFreq = FREQUENCIES[Math.min(FREQUENCIES.length - 1, freqIndex + 1)]
      advice =
        `You are paying to move roughly ${Math.round(wastedShare * 100)}% empty space. Because collection is priced per lift rather than per kilo, the fix is fewer or smaller lifts, not a lower price per lift. ` +
        (binIndex > 0
          ? `Dropping to a ${cheaperBin.label} bin, or moving from ${FREQUENCIES[freqIndex].label.toLowerCase()} to ${cheaperFreq.label.toLowerCase()} collection, would usually cost less for the same amount of waste.`
          : `Moving from ${FREQUENCIES[freqIndex].label.toLowerCase()} to ${cheaperFreq.label.toLowerCase()} collection would usually cost less for the same amount of waste.`)
    }

    // Indicative saving from right-sizing: you stop paying for the empty share.
    const potentialLow = verdict === 'over' ? annualLow * wastedShare : 0
    const potentialHigh = verdict === 'over' ? annualHigh * wastedShare : 0

    return {
      bin,
      freq,
      fill,
      usingOwnPrice,
      liftsPerYear,
      annualLow,
      annualHigh,
      wastedShare,
      verdict,
      advice,
      potentialLow,
      potentialHigh,
    }
  }, [binIndex, quantity, freqIndex, fillIndex, knownPrice])

  const field =
    'w-full rounded-xl border border-[#E8E8E5] bg-white px-4 py-3 text-sm font-semibold text-[#1A1A2E] outline-none transition-colors focus:border-[#0057C2]'
  const label = 'mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-[#4A4A5E]'

  return (
    <div className="rounded-3xl border border-[#E8E8E5] bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center gap-2">
        <Trash2 size={18} className="text-[#0057C2]" aria-hidden="true" />
        <h2 className="text-lg font-black tracking-tight text-[#1A1A2E]">
          Work out what your bins actually cost
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="bin-size">Bin size</label>
          <select
            id="bin-size"
            className={field}
            value={binIndex}
            onChange={(e) => setBinIndex(Number(e.target.value))}
          >
            {BIN_TYPES.map((b, i) => (
              <option key={b.litres} value={i}>{b.label} wheelie bin</option>
            ))}
          </select>
        </div>

        <div>
          <label className={label} htmlFor="bin-qty">How many bins</label>
          <input
            id="bin-qty"
            type="number"
            min={1}
            max={50}
            className={field}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
          />
        </div>

        <div>
          <label className={label} htmlFor="bin-freq">Collection frequency</label>
          <select
            id="bin-freq"
            className={field}
            value={freqIndex}
            onChange={(e) => setFreqIndex(Number(e.target.value))}
          >
            {FREQUENCIES.map((f, i) => (
              <option key={f.label} value={i}>{f.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={label} htmlFor="bin-fill">How full is it when collected?</label>
          <select
            id="bin-fill"
            className={field}
            value={fillIndex}
            onChange={(e) => setFillIndex(Number(e.target.value))}
          >
            {FILL_LEVELS.map((f, i) => (
              <option key={f.label} value={i}>{f.label}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className={label} htmlFor="bin-price">
            Your price per lift, if you know it (optional)
          </label>
          <input
            id="bin-price"
            type="number"
            min={0}
            step="0.5"
            placeholder="Leave blank to use market ranges"
            className={field}
            value={knownPrice}
            onChange={(e) => setKnownPrice(e.target.value)}
          />
          <p className="mt-2 text-xs text-[#4A4A5E]">
            It is on your invoice, usually as a lift or collection charge. Enter it for a figure
            based on your actual contract rather than a market range.
          </p>
        </div>
      </div>

      {/* Result */}
      <div className="mt-8 rounded-2xl bg-[#003E8A] p-6 text-white">
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">
          Estimated annual cost
        </p>
        <p className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          {result.usingOwnPrice
            ? gbp(result.annualLow)
            : `${gbp(result.annualLow)} – ${gbp(result.annualHigh)}`}
        </p>
        <p className="mt-2 text-sm text-white/70">
          {result.liftsPerYear.toLocaleString('en-GB')} lifts a year
          {result.usingOwnPrice ? ' at your stated rate' : ' at typical market rates'}.
        </p>

        {result.verdict === 'over' && result.potentialHigh > 0 && (
          <div className="mt-5 border-t border-white/20 pt-5">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#FFB547]">
              Possibly recoverable
            </p>
            <p className="mt-1 text-2xl font-black tracking-tight text-[#FFB547]">
              {result.usingOwnPrice
                ? gbp(result.potentialLow)
                : `${gbp(result.potentialLow)} – ${gbp(result.potentialHigh)}`}{' '}
              <span className="text-sm font-bold">a year</span>
            </p>
            <p className="mt-1 text-sm text-white/70">
              The share of your lift charges spent moving empty space.
            </p>
          </div>
        )}
      </div>

      {/* Verdict */}
      <div
        className={`mt-5 rounded-2xl border-l-4 p-5 ${
          result.verdict === 'good'
            ? 'border-[#00C48C] bg-[#E9FBF5]'
            : 'border-[#FFB547] bg-[#FFF6E8]'
        }`}
      >
        <p className="flex items-center gap-2 text-sm font-black text-[#1A1A2E]">
          {result.verdict === 'good' ? (
            <Check size={16} className="text-[#00C48C]" aria-hidden="true" />
          ) : (
            <AlertTriangle size={16} className="text-[#FFB547]" aria-hidden="true" />
          )}
          {result.verdict === 'good'
            ? 'This looks about right'
            : result.verdict === 'under'
              ? 'You are under-serviced'
              : 'You are over-serviced'}
        </p>
        <p className="mt-2 text-sm leading-[1.7] text-[#4A4A5E]">{result.advice}</p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-white transition-transform hover:scale-105"
        >
          Get this checked against the market
          <ArrowRight size={13} />
        </Link>
        <Link
          href="/waste/bins"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0057C2] px-6 py-3 text-xs font-bold tracking-wider text-[#0057C2] transition-colors hover:bg-[#0057C2] hover:text-white"
        >
          Compare bin sizes
        </Link>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#4A4A5E]">
        Estimates only. Commercial waste is quoted per site on volume, waste type, access and
        location, and prices vary by carrier and region. Market ranges here are the same £5–£30 per
        lift figures published in our{' '}
        <Link
          href="/blog/commercial-waste-collection-cost"
          className="font-semibold text-[#0057C2] underline decoration-[#0057C2]/30 underline-offset-2"
        >
          commercial waste cost guide
        </Link>
        . Duty of Care obligations sit with you as the producer regardless of who collects.
      </p>
    </div>
  )
}