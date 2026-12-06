'use client'

// components/quote/WebsiteQuoteForm.tsx
//
// The five-step website quote form. Every step talks to the CRM:
//   https://lead-crm-api-ce49b9d59d93.herokuapp.com/api/public/website-quotes
//
//   0  bot check (Cloudflare Turnstile, action "website_quote") → POST /start
//   1  fuel                         → POST /{s}/fuel
//   2  postcode → address           → GET /{s}/addresses, POST /{s}/address
//      (or meter number)            → POST /{s}/meter-number
//   3  "are these your meters?"     → POST /{s}/meters
//   4  business, contract end date,
//      usage consent                → GET /{s}/businesses, POST /{s}/business
//   5  name, email, mobile          → POST /{s}/code
//      the emailed 6-digit code     → POST /{s}/verify
//   then "pricing…"                 → GET /{s}/status until ready / call
//      ready → straight to the quote page (sign.mybusinessdeals.co.uk/quote/…)
//
// The browser only ever holds the session token and the ids the server gave
// it; meter numbers come back masked. Nothing is kept in browser storage.
// The CSP in public/.htaccess must allow challenges.cloudflare.com (script,
// frame, connect) and the Heroku API (connect) for this to work.

import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Building2, Check, Flame, Loader2, MapPin, Phone, Search, ShieldCheck, Zap,
} from 'lucide-react'
import { trackLead } from '../../app/lib/submitLead'

const API = 'https://lead-crm-api-ce49b9d59d93.herokuapp.com/api/public/website-quotes'
const PHONE = '0161 470 2343'
const PHONE_HREF = 'tel:+441614702343'
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const POLL_MS = 2500
const POLL_LIMIT_MS = 180_000

type Fuel = 'electricity' | 'gas' | 'both'
type Step = 'loading' | 'off' | 'fuel' | 'address' | 'meters' | 'business' | 'contact' | 'code' | 'usage' | 'pricing' | 'call' | 'expired'

type Config = {
  enabled: boolean
  turnstile_site_key: string
  business_types: { id: number; label?: string; name?: string }[]
  usage_consent_text: string
}
type Address = { id: string; text: string; fuels: string[] }
type Meter = {
  id: string; fuel: 'electricity' | 'gas'; number: string; serial_end: string; supplier: string
  smart: boolean; half_hourly: boolean; usage_known: boolean
}
type Business = { id: string; name: string; number: string; address: string; here: boolean }

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id?: string) => void
  remove: (id?: string) => void
}
declare global {
  interface Window { turnstile?: Turnstile }
}

class ApiError extends Error {
  status: number
  code: string
  constructor(message: string, status: number, code = '') {
    super(message)
    this.status = status
    this.code = code
  }
}

async function call<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  let res: Response
  try {
    res = await fetch(API + path, {
      method: init?.method || (init?.body ? 'POST' : 'GET'),
      headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
      body: init?.body ? JSON.stringify(init.body) : undefined,
      cache: 'no-store',
    })
  } catch {
    throw new ApiError(`We couldn't reach our pricing system. Check your connection, or call us on ${PHONE}.`, 0)
  }
  let data: unknown = null
  try { data = await res.json() } catch { /* empty body */ }
  if (!res.ok) {
    const detail = (data as { detail?: unknown } | null)?.detail
    let message = `Something went wrong. Please try again, or call us on ${PHONE}.`
    let code = ''
    if (typeof detail === 'string') message = detail
    else if (detail && typeof detail === 'object' && 'message' in detail) {
      message = String((detail as { message: unknown }).message)
      code = String((detail as { code?: unknown }).code || '')
    } else if (Array.isArray(detail)) {
      message = 'Please check what you entered and try again.'
    }
    throw new ApiError(message, res.status, code)
  }
  return data as T
}

const PROGRESS: Partial<Record<Step, number>> = { fuel: 1, address: 2, meters: 3, business: 4, contact: 5, code: 5, usage: 5 }
const STEP_NAMES = ['Your energy', 'Your address', 'Your meters', 'Your business', 'Your details']

// Styling uses the shared design-system classes from app/globals.css
// (redesign, 6 Nov 2026). Logic, validation and the CRM payloads are unchanged.
const field = 'field font-semibold'
const label = 'field-label'
const primary = 'btn-blue disabled:cursor-not-allowed'
const quiet = 'inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-dark hover:underline underline-offset-4 disabled:opacity-50'
const h2 = 'text-display-md font-black text-ink'

function todayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export default function WebsiteQuoteForm() {
  const [step, setStep] = useState<Step>('loading')
  const [usageMeters, setUsageMeters] = useState<Array<{ number: string; fuel: string; top_line?: string }>>([])
  const [usageValues, setUsageValues] = useState<Record<string, string>>({})
  const [cfg, setCfg] = useState<Config | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  // bot check + session
  const [botToken, setBotToken] = useState('')
  const [checkState, setCheckState] = useState<'waiting' | 'tick' | 'passed' | 'failed'>('waiting')
  const widgetRef = useRef<HTMLDivElement | null>(null)
  const widgetId = useRef<string | null>(null)
  const session = useRef<string>('')

  // answers
  const [fuel, setFuel] = useState<Fuel | ''>('')
  const [postcode, setPostcode] = useState('')
  const [addresses, setAddresses] = useState<Address[] | null>(null)
  const [addressId, setAddressId] = useState('')
  const [byNumber, setByNumber] = useState(false)
  const [meterNumber, setMeterNumber] = useState('')
  const [siteAddress, setSiteAddress] = useState('')
  const [meters, setMeters] = useState<Meter[]>([])
  const [chosen, setChosen] = useState<string[]>([])
  const [noneFound, setNoneFound] = useState(false)
  const [callInstead, setCallInstead] = useState('')
  const [bizQuery, setBizQuery] = useState('')
  const [businesses, setBusinesses] = useState<Business[] | null>(null)
  const [businessId, setBusinessId] = useState('')
  const [manualBiz, setManualBiz] = useState(false)
  const [bizName, setBizName] = useState('')
  const [typeId, setTypeId] = useState('')
  const [endDate, setEndDate] = useState('')
  const [outOfContract, setOutOfContract] = useState(false)
  const [consent, setConsent] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [optIn, setOptIn] = useState(false)
  const [sentTo, setSentTo] = useState('')
  const [code, setCode] = useState('')
  const [finalMessage, setFinalMessage] = useState('')
  const [slow, setSlow] = useState(false)

  const topRef = useRef<HTMLDivElement | null>(null)
  const go = useCallback((next: Step) => {
    setError('')
    setNotice('')
    setStep(next)
    requestAnimationFrame(() => {
      const el = topRef.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY - 96
      if (Math.abs(window.scrollY - top) > 120) window.scrollTo({ top, behavior: 'smooth' })
    })
  }, [])

  const fail = useCallback((e: unknown) => {
    if (e instanceof ApiError && (e.code === 'no_session' || e.code === 'expired' || e.status === 410)) {
      session.current = ''
      setStep('expired')
      return
    }
    setError(e instanceof Error ? e.message : `Something went wrong. Please call us on ${PHONE}.`)
  }, [])

  // ── load the form's settings ──────────────────────────────────────────────
  useEffect(() => {
    let live = true
    call<Config>('/config')
      .then((c) => {
        if (!live) return
        setCfg(c)
        setStep(c.enabled && c.turnstile_site_key ? 'fuel' : 'off')
      })
      .catch(() => live && setStep('off'))
    return () => { live = false }
  }, [])

  // ── the bot check (explicit render, so it only loads on this page) ───────
  useEffect(() => {
    if (step !== 'fuel' || !cfg?.turnstile_site_key || session.current) return
    let cancelled = false
    const mount = () => {
      if (cancelled || !widgetRef.current || !window.turnstile || widgetId.current) return
      let failures = 0
      widgetId.current = window.turnstile.render(widgetRef.current, {
        sitekey: cfg.turnstile_site_key,
        action: 'website_quote',
        appearance: 'interaction-only',
        theme: 'light',
        callback: (t: string) => {
          failures = 0
          setBotToken(t)
          setError('')
          setCheckState('passed')
        },
        'expired-callback': () => setBotToken(''),
        'before-interactive-callback': () => setCheckState('tick'),
        'after-interactive-callback': () => setCheckState('waiting'),
        // A first failure is common (privacy settings, a slow connection) and Turnstile retries by
        // itself, so only speak up once it has failed a few times in a row.
        'error-callback': () => {
          failures += 1
          setBotToken('')
          if (failures >= 3) setCheckState('failed')
          return false
        },
      })
    }
    if (window.turnstile) mount()
    else {
      let s = document.querySelector<HTMLScriptElement>('script[data-turnstile]')
      if (!s) {
        s = document.createElement('script')
        s.src = TURNSTILE_SRC
        s.async = true
        s.defer = true
        s.dataset.turnstile = '1'
        document.head.appendChild(s)
      }
      s.addEventListener('load', mount)
    }
    return () => {
      cancelled = true
      if (widgetId.current && window.turnstile) {
        try { window.turnstile.remove(widgetId.current) } catch { /* already gone */ }
      }
      widgetId.current = null
    }
  }, [step, cfg])

  function retryCheck() {
    setCheckState('waiting')
    setError('')
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
  }

  // ── step 1: fuel (opens the session on the first answer) ──────────────────
  async function chooseFuel(f: Fuel) {
    setFuel(f)
    setError('')
    if (!session.current && !botToken) {
      setNotice(checkState === 'tick' ? 'Tick “Verify you are human” below to carry on.'
        : 'One moment: finishing a quick security check…')
      return
    }
    await submitFuel(f)
  }

  async function submitFuel(f: Fuel) {
    setBusy(true)
    setNotice('')
    try {
      if (!session.current) {
        try {
          const s = await call<{ session: string }>('/start', {
            body: { turnstile_token: botToken, page: window.location.pathname },
          })
          session.current = s.session
        } catch (e) {
          // Tokens are single-use: get a fresh one before the next try.
          setBotToken('')
          if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current)
          throw e
        }
      }
      await call(`/${session.current}/fuel`, { body: { fuel: f } })
      go('address')
    } catch (e) {
      fail(e)
    } finally {
      setBusy(false)
    }
  }

  // The visitor picked a fuel before the check finished: carry on when it does.
  useEffect(() => {
    if (step === 'fuel' && fuel && botToken && !session.current && !busy && notice) submitFuel(fuel as Fuel)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [botToken])

  // ── step 2: address ───────────────────────────────────────────────────────
  async function findAddresses(e?: React.FormEvent) {
    e?.preventDefault()
    if (postcode.trim().length < 5) { setError('Enter your business postcode, like BL1 4QR.'); return }
    setBusy(true)
    setError('')
    setAddresses(null)
    setAddressId('')
    try {
      const r = await call<{ postcode: string; addresses: Address[] }>(
        `/${session.current}/addresses?postcode=${encodeURIComponent(postcode.trim())}`)
      setPostcode(r.postcode)
      setAddresses(r.addresses)
      if (r.addresses.length === 1) setAddressId(r.addresses[0].id)
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  function showMeters(r: { address: string; meters: Meter[]; none_found: boolean }) {
    setSiteAddress(r.address || '')
    setMeters(r.meters)
    setChosen(r.meters.map((m) => m.id))
    setNoneFound(r.none_found)
    go('meters')
  }

  async function chooseAddress() {
    if (!addressId) { setError('Choose your address from the list.'); return }
    setBusy(true)
    setError('')
    try {
      const r = await call<{ address: string; meters: Meter[]; business_hint: string; none_found: boolean }>(
        `/${session.current}/address`, { body: { address_id: addressId } })
      if (r.business_hint && !bizQuery) setBizQuery(r.business_hint)
      showMeters(r)
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  async function findByNumber(e?: React.FormEvent) {
    e?.preventDefault()
    const digits = meterNumber.replace(/\s/g, '')
    if (digits.length < 6) { setError('Enter the full meter number from your bill.'); return }
    setBusy(true)
    setError('')
    try {
      const r = await call<{ address: string; meters: Meter[]; business_hint: string; none_found: boolean }>(
        `/${session.current}/meter-number`, { body: { number: digits } })
      if (r.business_hint && !bizQuery) setBizQuery(r.business_hint)
      showMeters(r)
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  // ── step 3: meters ────────────────────────────────────────────────────────
  async function confirmMeters() {
    if (!chosen.length) { setError('Tick the meters you would like prices for.'); return }
    setBusy(true)
    setError('')
    try {
      const r = await call<{ ok: boolean; call_instead: boolean; message: string }>(
        `/${session.current}/meters`, { body: { meter_ids: chosen } })
      setCallInstead(r.call_instead ? r.message : '')
      go('business')
      if (bizQuery.trim().length >= 2 && !businesses) searchBusinesses()
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  // ── step 4: business + contract ───────────────────────────────────────────
  async function searchBusinesses(e?: React.FormEvent) {
    e?.preventDefault()
    const q = bizQuery.trim()
    if (q.length < 2) { setError('Type your business name.'); return }
    setBusy(true)
    setError('')
    setBusinessId('')
    try {
      const r = await call<{ businesses: Business[] }>(`/${session.current}/businesses?q=${encodeURIComponent(q)}`)
      setBusinesses(r.businesses)
      const here = r.businesses.filter((b) => b.here)
      if (here.length === 1) setBusinessId(here[0].id)
      if (!r.businesses.length) { setManualBiz(true); setBizName(q) }
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  const hasElectricity = meters.some((m) => chosen.includes(m.id) && m.fuel === 'electricity')

  async function saveBusiness() {
    if (manualBiz) {
      if (bizName.trim().length < 2) { setError('Enter your business name.'); return }
      if (!typeId) { setError('Choose your type of business.'); return }
    } else if (!businessId) {
      setError('Choose your business from the list, or tick that it is not listed.')
      return
    }
    if (!outOfContract && !endDate) { setError('Enter your contract end date, or tick that you are out of contract.'); return }
    setBusy(true)
    setError('')
    try {
      await call(`/${session.current}/business`, {
        body: manualBiz
          ? { name: bizName.trim(), type_id: Number(typeId), contract_end_date: outOfContract ? null : endDate,
              out_of_contract: outOfContract, usage_consent: consent }
          : { business_id: businessId, contract_end_date: outOfContract ? null : endDate,
              out_of_contract: outOfContract, usage_consent: consent },
      })
      go('contact')
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  // ── step 5: contact → code ────────────────────────────────────────────────
  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault()
    if (name.trim().length < 2) { setError('Enter your name.'); return }
    if (!/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(email.trim())) { setError('Enter a valid email address.'); return }
    if (phone.replace(/\D/g, '').length < 10) { setError('Enter a UK phone number, like 07700 900123.'); return }
    setBusy(true)
    setError('')
    try {
      const r = await call<{ sent_to: string; expires_in_minutes: number }>(`/${session.current}/code`, {
        body: { name: name.trim(), email: email.trim(), phone: phone.trim(), opt_in: optIn },
      })
      setSentTo(r.sent_to)
      setCode('')
      if (step === 'code') setNotice(`New code sent to ${r.sent_to}.`)
      else go('code')
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  async function verify(e?: React.FormEvent) {
    e?.preventDefault()
    const typed = code.replace(/\D/g, '')
    if (typed.length !== 6) { setError('Enter the 6-digit code from your email.'); return }
    setBusy(true)
    setError('')
    try {
      await call(`/${session.current}/verify`, { body: { code: typed } })
      trackLead({ source: 'website_quote' })
      go('pricing')
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  // ── pricing: wait for the quote ───────────────────────────────────────────
  useEffect(() => {
    if (step !== 'pricing') return
    let stop = false
    const began = Date.now()
    const tick = async () => {
      if (stop) return
      try {
        const r = await call<{ state: string; quote_url?: string; message?: string; usage_meters?: Array<{ number: string; fuel: string; top_line?: string }> }>(`/${session.current}/status`)
        if (stop) return
        if (r.state === 'usage') {
          setUsageMeters(r.usage_meters || [])
          setStep('usage')
          return
        }
        if (r.state === 'ready' && r.quote_url) { window.location.assign(r.quote_url); return }
        if (r.state === 'call' || r.state === 'failed') {
          setFinalMessage(r.message || `One of our advisors will call you shortly with your prices.`)
          setStep('call')
          return
        }
      } catch {
        /* keep waiting through a blip */
      }
      if (Date.now() - began > POLL_LIMIT_MS) { setSlow(true); return }
      setTimeout(tick, POLL_MS)
    }
    tick()
    return () => { stop = true }
  }, [step])

  async function submitUsage() {
    setBusy(true)
    setError('')
    try {
      const usages: Record<string, number> = {}
      for (const m of usageMeters) usages[m.number] = Number(usageValues[m.number] || 0)
      await call(`/${session.current}/usage`, { body: { usages } })
      go('pricing')
    } catch (err) {
      fail(err)
    } finally {
      setBusy(false)
    }
  }

  function restart() {
    session.current = ''
    setBotToken('')
    setFuel('')
    setAddresses(null)
    setAddressId('')
    setMeters([])
    setChosen([])
    setBusinesses(null)
    setBusinessId('')
    setCode('')
    go('fuel')
  }

  // ── render ────────────────────────────────────────────────────────────────
  const progress = PROGRESS[step]
  const types = cfg?.business_types || []

  return (
    <div ref={topRef} className="card p-5 sm:p-8">
      {progress && <Progress current={progress} />}

      {step === 'loading' && (
        <div className="flex items-center justify-center gap-3 py-16 font-semibold text-ink-muted" role="status">
          <Loader2 size={20} className="animate-spin text-brand" aria-hidden="true" /> Loading…
        </div>
      )}

      {step === 'off' && <CallCard title="Online prices are taking a short break"
        text={`Our advisors can give you the same prices over the phone, usually in under ten minutes.`} />}

      {step === 'expired' && (
        <div className="py-6 text-center">
          <h2 className={h2}>This quote has timed out</h2>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink">
            For your security, unfinished quotes close after a few hours. It only takes a couple of minutes to start again.
          </p>
          <button type="button" className="btn-primary mt-6" onClick={restart}>Start again <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      )}

      {step === 'fuel' && (
        <div>
          <h2 className={h2}>What would you like prices for?</h2>
          <p className="mt-2 text-ink">For your business premises, not your home.</p>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {([
              ['electricity', 'Electricity', <Zap key="z" size={22} aria-hidden="true" />],
              ['gas', 'Gas', <Flame key="f" size={22} aria-hidden="true" />],
              ['both', 'Both', <span key="b" className="flex" aria-hidden="true"><Zap size={22} /><Flame size={22} /></span>],
            ] as [Fuel, string, React.ReactNode][]).map(([value, text, icon]) => {
              const on = fuel === value
              return (
                <button key={value} type="button" disabled={busy} aria-pressed={on}
                  onClick={() => chooseFuel(value)}
                  className={`flex min-h-[64px] items-center gap-3 rounded-2xl px-5 py-4 text-left text-lg font-black transition-colors duration-200 disabled:opacity-70 ${
                    on ? 'bg-brand text-white' : 'bg-paper text-ink hover:bg-brand-soft'
                  }`}>
                  <span className={on ? 'text-white' : 'text-brand'}>{icon}</span>
                  {text}
                  {busy && on && <Loader2 size={18} className="ml-auto animate-spin sm:ml-0" aria-hidden="true" />}
                </button>
              )
            })}
          </div>
          <div ref={widgetRef} className="mt-5 flex justify-center empty:mt-0" />
          {checkState === 'tick' && !botToken && (
            <p className="mt-2 text-center text-sm font-semibold text-brand">
              Tick the box above so we know you&apos;re a person, not a bot.
            </p>
          )}
          {checkState === 'failed' && (
            <div role="alert" className="mt-4 rounded-2xl bg-waste-soft px-4 py-3 text-sm text-ink">
              <p className="font-bold text-waste">The security check isn&apos;t loading in this browser.</p>
              <p className="mt-1 text-ink">
                Try again, or open this page in Chrome or Safari with private browsing off. You can also call us on{' '}
                <a href={PHONE_HREF} className="font-bold text-ink underline">{PHONE}</a>.
              </p>
              <button type="button" className={`${quiet} mt-1`} onClick={retryCheck}>Try the check again</button>
            </div>
          )}
          <p className="mt-6 flex items-center gap-2 text-sm text-ink-subtle">
            <ShieldCheck size={16} className="text-energy" aria-hidden="true" />
            Protected by Cloudflare. We never sell your details.
          </p>
        </div>
      )}

      {step === 'address' && (
        <div>
          <h2 className={h2}>Where is your business?</h2>
          {!byNumber ? (
            <>
              <form onSubmit={findAddresses} className="mt-6">
                <label className={label} htmlFor="wq-postcode">Business postcode</label>
                <div className="flex gap-2">
                  <input id="wq-postcode" className={`${field} uppercase`} autoComplete="postal-code" inputMode="text"
                    maxLength={9} placeholder="e.g. BL1 4QR" value={postcode}
                    onChange={(e) => setPostcode(e.target.value.toUpperCase())} />
                  <button type="submit" className={`${primary} shrink-0 rounded-xl px-5`} disabled={busy} aria-label="Find addresses">
                    {busy && !addresses ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Search size={16} aria-hidden="true" />}
                    <span className="hidden sm:inline">Find</span>
                  </button>
                </div>
              </form>

              {addresses && addresses.length === 0 && (
                <p className="mt-5 rounded-2xl bg-brass-soft p-4 text-sm leading-relaxed text-ink">
                  We couldn&apos;t find a {fuel === 'both' ? 'business' : fuel} supply at {postcode}. Check the postcode,
                  or search by the meter number on your bill instead.
                </p>
              )}

              {addresses && addresses.length > 0 && (
                <div className="mt-5">
                  <label className={label} htmlFor="wq-address">Choose your address</label>
                  <select id="wq-address" className={field} value={addressId} onChange={(e) => setAddressId(e.target.value)}>
                    <option value="">{addresses.length} addresses found: select yours</option>
                    {addresses.map((a) => <option key={a.id} value={a.id}>{a.text}</option>)}
                  </select>
                </div>
              )}

              <button type="button" className={`${quiet} mt-3`} onClick={() => { setByNumber(true); setError('') }}>
                Search by meter number instead
              </button>
            </>
          ) : (
            <>
              <form onSubmit={findByNumber} className="mt-6">
                <label className={label} htmlFor="wq-meter">
                  {fuel === 'gas' ? 'Gas meter number (MPRN)' : 'Meter number (MPAN or MPRN)'}
                </label>
                <input id="wq-meter" className={field} inputMode="numeric" autoComplete="off" maxLength={40}
                  placeholder={fuel === 'gas' ? 'e.g. 1234567890' : 'The 13-digit number on your bill'}
                  value={meterNumber} onChange={(e) => setMeterNumber(e.target.value)} />
                <p className="mt-2 text-[13px] leading-relaxed text-ink-subtle">
                  Electricity: the 13-digit &quot;supply number&quot; or MPAN. Gas: the 6 to 10-digit MPRN.
                </p>
              </form>
              <button type="button" className={`${quiet} mt-3`} onClick={() => { setByNumber(false); setError('') }}>
                Search by postcode instead
              </button>
            </>
          )}

          <Nav busy={busy} onBack={() => go('fuel')}
            onNext={byNumber ? () => findByNumber() : chooseAddress}
            nextDisabled={byNumber ? !meterNumber.trim() : !addressId} />
        </div>
      )}

      {step === 'meters' && (
        <div>
          <h2 className={h2}>
            {noneFound ? 'We couldn’t find the meters' : 'Are these your meters?'}
          </h2>
          {siteAddress && (
            <p className="mt-3 flex items-start gap-2 text-ink">
              <MapPin size={16} className="mt-1 shrink-0 text-brand" aria-hidden="true" /> {siteAddress}
            </p>
          )}

          {noneFound ? (
            <div className="mt-5 rounded-2xl bg-brass-soft p-4 text-sm leading-relaxed text-ink">
              No {fuel === 'both' ? '' : fuel + ' '}meters are registered at that address. Try your meter number from
              your bill instead, or call us on <a href={PHONE_HREF} className="font-bold underline">{PHONE}</a>.
              <div className="mt-1">
                <button type="button" className={quiet} onClick={() => { setByNumber(true); go('address') }}>
                  Search by meter number
                </button>
              </div>
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {meters.map((m) => {
                const on = chosen.includes(m.id)
                return (
                  <li key={m.id}>
                    <label className={`flex cursor-pointer items-start gap-4 rounded-2xl p-4 transition-colors ${
                      on ? 'bg-brand-soft' : 'bg-paper hover:bg-brand-soft/60'}`}>
                      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-brand" checked={on}
                        onChange={() => setChosen((c) => on ? c.filter((x) => x !== m.id) : [...c, m.id])} />
                      <span className="flex-1">
                        <span className="flex flex-wrap items-center gap-2 font-black text-ink">
                          {m.fuel === 'electricity'
                            ? <Zap size={16} className="text-brand" aria-hidden="true" />
                            : <Flame size={16} className="text-waste" aria-hidden="true" />}
                          {m.fuel === 'electricity' ? 'Electricity' : 'Gas'}
                          <span className="tabular-nums text-sm font-semibold text-ink-muted">{m.number}</span>
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-ink">
                          {m.supplier ? `Supplied by ${m.supplier}` : 'Supplier not shown'}
                          {m.serial_end ? ` · meter serial ends ${m.serial_end}` : ''}
                          {m.smart ? ' · smart meter' : ''}
                          {m.half_hourly ? ' · half-hourly' : ''}
                        </span>
                      </span>
                    </label>
                  </li>
                )
              })}
            </ul>
          )}
          {!noneFound && (
            <p className="mt-4 text-sm text-ink-subtle">
              Untick any meter that isn&apos;t yours. Meter numbers are partly hidden to keep them private.
            </p>
          )}
          <Nav busy={busy} onBack={() => go('address')} onNext={confirmMeters} nextDisabled={noneFound || !chosen.length} />
        </div>
      )}

      {step === 'business' && (
        <div>
          <h2 className={h2}>About your business</h2>
          {callInstead && (
            <p className="mt-4 rounded-2xl bg-brand-soft p-4 text-sm leading-relaxed text-ink">{callInstead}</p>
          )}

          {!manualBiz ? (
            <div className="mt-6">
              <form onSubmit={searchBusinesses}>
                <label className={label} htmlFor="wq-biz">Business name</label>
                <div className="flex gap-2">
                  <input id="wq-biz" className={field} autoComplete="organization" placeholder="Start typing your business name"
                    value={bizQuery} onChange={(e) => setBizQuery(e.target.value)} />
                  <button type="submit" className={`${primary} shrink-0 rounded-xl px-5`} disabled={busy} aria-label="Search businesses">
                    {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Search size={16} aria-hidden="true" />}
                    <span className="hidden sm:inline">Search</span>
                  </button>
                </div>
              </form>
              {businesses && businesses.length > 0 && (
                <ul className="mt-4 space-y-2" role="radiogroup" aria-label="Your business">
                  {businesses.map((b) => (
                    <li key={b.id}>
                      <label className={`flex cursor-pointer items-start gap-3 rounded-2xl p-4 transition-colors ${
                        businessId === b.id ? 'bg-brand-soft' : 'bg-paper hover:bg-brand-soft/60'}`}>
                        <input type="radio" name="wq-business" className="mt-1 h-5 w-5 shrink-0 accent-brand"
                          checked={businessId === b.id} onChange={() => setBusinessId(b.id)} />
                        <span>
                          <span className="flex flex-wrap items-center gap-2 font-black text-ink">
                            <Building2 size={16} className="text-brand" aria-hidden="true" /> {b.name}
                            {b.here && <span className="text-sm font-bold text-energy">(at this postcode)</span>}
                          </span>
                          <span className="mt-1 block text-sm text-ink">
                            {b.number ? `Company ${b.number}` : ''}{b.number && b.address ? ' · ' : ''}{b.address}
                          </span>
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              )}
              <button type="button" className={`${quiet} mt-3`}
                onClick={() => { setManualBiz(true); setBizName(bizQuery); setBusinessId(''); setError('') }}>
                My business isn&apos;t listed (sole trader or partnership)
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="wq-bizname">Business name</label>
                <input id="wq-bizname" className={field} autoComplete="organization" value={bizName}
                  onChange={(e) => setBizName(e.target.value)} />
              </div>
              <div>
                <label className={label} htmlFor="wq-type">Type of business</label>
                <select id="wq-type" className={field} value={typeId} onChange={(e) => setTypeId(e.target.value)}>
                  <option value="">Choose…</option>
                  {types.map((t) => <option key={t.id} value={t.id}>{t.label || t.name}</option>)}
                </select>
              </div>
              <button type="button" className={`${quiet} sm:col-span-2`} onClick={() => { setManualBiz(false); setError('') }}>
                Search for my limited company instead
              </button>
            </div>
          )}

          <div className="mt-6 rounded-2xl bg-paper p-5">
            <label className={label} htmlFor="wq-end">When does your current contract end?</label>
            <input id="wq-end" type="date" className={`${field} sm:max-w-xs disabled:bg-brand-soft/40 disabled:text-ink-subtle`} value={endDate} disabled={outOfContract}
              min={todayISO().slice(0, 4) + '-01-01'} onChange={(e) => setEndDate(e.target.value)} />
            <label className="mt-3 flex min-h-[44px] cursor-pointer items-center gap-3 font-semibold text-ink">
              <input type="checkbox" className="h-5 w-5 shrink-0 accent-brand" checked={outOfContract}
                onChange={(e) => { setOutOfContract(e.target.checked); if (e.target.checked) setEndDate('') }} />
              I&apos;m out of contract, or I don&apos;t know
            </label>
            <p className="mt-1 text-sm text-ink-subtle">It&apos;s on your bill or renewal letter. Prices start from this date.</p>
          </div>

          {hasElectricity && cfg?.usage_consent_text && (
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl bg-paper p-5 text-sm leading-relaxed text-ink">
              <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" checked={consent}
                onChange={(e) => setConsent(e.target.checked)} />
              <span>
                {cfg.usage_consent_text}
                <span className="mt-1 block text-[13px] text-ink-subtle">Optional, but it makes your prices more accurate.</span>
              </span>
            </label>
          )}

          <Nav busy={busy} onBack={() => go('meters')} onNext={saveBusiness} />
        </div>
      )}

      {step === 'contact' && (
        <form onSubmit={sendCode}>
          <h2 className={h2}>Where should we send your prices?</h2>
          <p className="mt-2 text-ink">We&apos;ll email you a code to confirm it&apos;s you, then show your prices straight away.</p>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={label} htmlFor="wq-name">Your name</label>
              <input id="wq-name" className={field} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label className={label} htmlFor="wq-email">Email</label>
              <input id="wq-email" type="email" className={field} autoComplete="email" inputMode="email" value={email}
                onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
              <label className={label} htmlFor="wq-phone">Mobile</label>
              <input id="wq-phone" type="tel" className={field} autoComplete="tel" inputMode="tel" placeholder="07700 900123"
                value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
          </div>
          <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-ink">
            <input type="checkbox" className="mt-0.5 h-5 w-5 shrink-0 accent-brand" checked={optIn}
              onChange={(e) => setOptIn(e.target.checked)} />
            <span>Email me if prices drop or before my contract ends. You can unsubscribe at any time.</span>
          </label>
          <p className="mt-4 text-[13px] leading-relaxed text-ink-subtle">
            By continuing you agree to our <a href="/terms/" className="underline hover:text-brand">terms</a> and{' '}
            <a href="/privacy/" className="underline hover:text-brand">privacy policy</a>. An advisor may call to help you finish your switch.
          </p>
          <Nav busy={busy} onBack={() => go('business')} onNext={() => sendCode()} nextLabel="Email my code" submit />
        </form>
      )}

      {step === 'code' && (
        <form onSubmit={verify}>
          <h2 className={h2}>Check your email</h2>
          <p className="mt-2 leading-relaxed text-ink">
            We&apos;ve sent a 6-digit code to <strong className="text-ink">{sentTo}</strong>. It works for 10 minutes.
            Can&apos;t see it? Check your spam folder.
          </p>
          <label className={`${label} mt-6`} htmlFor="wq-code">Your code</label>
          <input id="wq-code" className={`${field} max-w-[14rem] text-center font-mono !text-2xl tracking-[0.4em]`}
            inputMode="numeric" autoComplete="one-time-code" maxLength={7} placeholder="••••••" value={code}
            onChange={(e) => setCode(e.target.value.replace(/[^\d ]/g, ''))} />
          <div className="mt-3 flex flex-wrap gap-x-6">
            <button type="button" className={quiet} disabled={busy} onClick={() => sendCode()}>Send a new code</button>
            <button type="button" className={quiet} disabled={busy} onClick={() => go('contact')}>Change my email</button>
          </div>
          <Nav busy={busy} onNext={() => verify()} nextLabel="Show my prices" submit nextDisabled={code.replace(/\D/g, '').length !== 6} />
        </form>
      )}

      {step === 'usage' && (
        // A real <form>: the Nav button below is type="submit", which did
        // nothing while this step was a plain <div> (no form to submit).
        <form onSubmit={(e) => { e.preventDefault(); submitUsage() }}>
          <h2 className={h2}>Your yearly usage</h2>
          <p className="mt-2 leading-relaxed text-ink">
            The industry records didn’t have the yearly kWh for these meters, so we can’t price them accurately without it.
            It’s on your bill (annual consumption).
          </p>
          <div className="mt-6 space-y-4">
            {usageMeters.map((m) => (
              <div key={m.number}>
                <label htmlFor={`usage-${m.number}`} className={label}>
                  {m.fuel === 'gas' ? 'Gas' : 'Electricity'} <span className="tabular-nums font-normal text-ink-muted">{m.number}</span>: kWh a year
                </label>
                <input id={`usage-${m.number}`} type="number" min={1} inputMode="numeric" className={field}
                  value={usageValues[m.number] || ''}
                  onChange={(e) => setUsageValues((v) => ({ ...v, [m.number]: e.target.value.replace(/[^0-9]/g, '') }))}
                  placeholder="e.g. 25000" />
              </div>
            ))}
          </div>
          <Nav busy={busy} onNext={submitUsage} nextLabel="Show my prices" submit
            nextDisabled={usageMeters.some((m) => !Number(usageValues[m.number]))} />
        </form>
      )}

      {step === 'pricing' && (
        <div className="py-10 text-center" aria-live="polite">
          {!slow ? (
            <>
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft">
                <Loader2 size={30} className="animate-spin text-brand" aria-hidden="true" />
              </span>
              <h2 className={`mt-6 ${h2}`}>Getting your prices from the suppliers…</h2>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink">
                This usually takes under a minute. Keep this page open and we&apos;ll take you straight to them.
              </p>
            </>
          ) : (
            <>
              <h2 className={h2}>This is taking longer than usual</h2>
              <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink">
                The suppliers are slow to reply right now. We&apos;ll email your prices to {sentTo} as soon as they&apos;re
                ready, so you can close this page. Or call us on{' '}
                <a href={PHONE_HREF} className="font-bold text-brand underline">{PHONE}</a>.
              </p>
            </>
          )}
        </div>
      )}

      {step === 'call' && <CallCard title="Thanks, we've got everything we need" text={finalMessage} done />}

      {(error || notice) && (
        <p role={error ? 'alert' : 'status'}
          className={`mt-5 rounded-2xl px-4 py-3 text-sm font-semibold ${error ? 'bg-waste-soft text-waste' : 'bg-brand-soft text-brand'}`}>
          {error || notice}
        </p>
      )}
    </div>
  )
}

// Progress in words, not numbered badges (house rule, 6 Nov 2026): the step
// names read as a sentence, the current one in ink, and a flat bar fills.
function Progress({ current }: { current: number }) {
  const pct = (current / STEP_NAMES.length) * 100
  return (
    <div className="mb-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm" aria-label="Quote progress">
        {STEP_NAMES.map((n, i) => {
          const pos = i + 1
          const now = pos === current
          const done = pos < current
          return (
            <li key={n} className="flex items-center gap-2" aria-current={now ? 'step' : undefined}>
              <span className={now ? 'font-black text-ink' : done ? 'font-semibold text-brand' : 'text-ink-muted'}>
                {n}
                {done && <span className="sr-only"> (done)</span>}
              </span>
              {pos < STEP_NAMES.length && <span aria-hidden="true" className="text-ink-subtle">then</span>}
            </li>
          )
        })}
      </ol>
      <div aria-hidden="true" className="mt-3 h-1.5 rounded-full bg-paper">
        <div className="h-full rounded-full bg-brand transition-[width] duration-500 ease-out" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

function Nav({ busy, onBack, onNext, nextLabel = 'Continue', nextDisabled, submit }: {
  busy: boolean; onBack?: () => void; onNext: () => void; nextLabel?: string; nextDisabled?: boolean; submit?: boolean
}) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      {onBack ? (
        <button type="button" className="btn-ghost" onClick={onBack} disabled={busy}>
          <ArrowLeft size={16} aria-hidden="true" /> Back
        </button>
      ) : <span className="hidden sm:block" />}
      <button type={submit ? 'submit' : 'button'} className="btn-primary disabled:cursor-not-allowed" disabled={busy || nextDisabled}
        onClick={submit ? undefined : onNext}>
        {busy ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : null}
        {nextLabel} {!busy && <ArrowRight size={16} aria-hidden="true" />}
      </button>
    </div>
  )
}

function CallCard({ title, text, done }: { title: string; text: string; done?: boolean }) {
  return (
    <div className="py-6 text-center">
      <div className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${done ? 'bg-energy-soft text-energy' : 'bg-brand-soft text-brand'}`}>
        {done ? <Check size={28} aria-hidden="true" /> : <Phone size={26} aria-hidden="true" />}
      </div>
      <h2 className="mt-5 text-display-md font-black text-ink">{title}</h2>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink">{text}</p>
      <a href={PHONE_HREF} className="btn-blue mt-6"><Phone size={16} aria-hidden="true" /> Call {PHONE}</a>
      <p className="mt-3 text-ink">Monday to Friday, 9am to 5pm</p>
    </div>
  )
}
