'use client'

// components/CookieConsent.tsx
//
// Google Analytics 4 under the UK statistical-analytics exemption.
// Added 30 Oct 2026.
//
// THE LEGAL BASIS (not legal advice; reviewed 30 Oct 2026)
// Since 5 February 2026 the Data (Use and Access) Act 2025 amends PECR so
// that cookies used solely to collect statistical information about how a
// service is used, in order to improve it, do not need prior consent,
// provided the visitor is told clearly and given a simple, free way to
// object. The ICO's final guidance (29 April 2026) adds that any analytics
// provider must act as a processor, using the data only to improve this
// service: no advertising, profiling or linking with other data.
//
// HOW THIS FILE MEETS THOSE CONDITIONS
//  • GA4 loads by default, but with Google signals and ad personalisation
//    switched OFF in the config below, so it is statistics only.
//  • The footer "Analytics opt-out" link opens a small panel; one click turns
//    analytics off for that browser and deletes the _ga cookies.
//  • A browser sending Global Privacy Control is treated as having objected.
//  • Section 10 of the privacy policy explains all of this.
//  • The GA4 property must ALSO have Google signals and all data-sharing
//    settings turned off (Admin -> Data collection, Admin -> Account
//    settings). The code cannot do that part.
//
// Forms report a `generate_lead` event through trackLead() in
// app/lib/submitLead.ts, which is a no-op when analytics is off.

import { useEffect, useState } from 'react'
import Link from 'next/link'

export const GA_ID = 'G-F5MSCYTGGP'
const KEY = 'mbd-analytics-optout' // 'optout' when the visitor has objected

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
  interface Navigator {
    globalPrivacyControl?: boolean
  }
}

function hasObjected(): boolean {
  try {
    if (window.localStorage.getItem(KEY) === 'optout') return true
  } catch {
    /* storage unavailable — fall through */
  }
  return navigator.globalPrivacyControl === true
}

function setObjection(objected: boolean) {
  try {
    if (objected) window.localStorage.setItem(KEY, 'optout')
    else window.localStorage.removeItem(KEY)
  } catch {
    /* private mode — the choice lasts for this page view */
  }
}

function loadAnalytics() {
  if (typeof window === 'undefined' || window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
}

/** Loads GA on the visitor's first interaction, or 5 seconds after the page
 *  has loaded, whichever comes first. Keeps the 178 KB tag off the critical
 *  path (PageSpeed, 2 Nov 2026) while still counting virtually every visit. */
function scheduleAnalytics() {
  let done = false
  const events = ['pointerdown', 'keydown', 'scroll', 'touchstart']
  const go = () => {
    if (done) return
    done = true
    events.forEach((e) => window.removeEventListener(e, go))
    loadAnalytics()
  }
  events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
  const later = () => window.setTimeout(go, 5000)
  if (document.readyState === 'complete') later()
  else window.addEventListener('load', later, { once: true })
}

function clearAnalyticsCookies() {
  const host = window.location.hostname.replace(/^www\./, '')
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim()
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of ['', `; domain=.${host}`, `; domain=${window.location.hostname}`]) {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`
      }
    }
  })
}

/** Loads analytics unless the visitor has objected. Renders the opt-out
 *  panel only when the footer link asks for it — there is no banner. */
export default function CookieConsent() {
  const [open, setOpen] = useState(false)
  const [off, setOff] = useState(false)

  useEffect(() => {
    const objected = hasObjected()
    setOff(objected)
    if (!objected) scheduleAnalytics()

    const show = () => {
      setOff(hasObjected())
      setOpen(true)
    }
    window.addEventListener('mbd:open-analytics-settings', show)
    return () => window.removeEventListener('mbd:open-analytics-settings', show)
  }, [])

  const turnOff = () => {
    setObjection(true)
    clearAnalyticsCookies()
    setOff(true)
    setOpen(false)
    // GA is already running on this page; a reload is the only clean way to
    // stop it collecting.
    if (window.gtag) window.location.reload()
  }

  const turnOn = () => {
    setObjection(false)
    setOff(false)
    setOpen(false)
    loadAnalytics()
  }

  if (!open) return null

  const gpc = typeof navigator !== 'undefined' && navigator.globalPrivacyControl === true

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Analytics settings"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-[#E4E8EF] bg-white p-5 shadow-[0_12px_40px_rgba(0,22,56,0.18)] sm:inset-x-6 sm:bottom-6 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
        <p className="flex-1 text-sm leading-relaxed text-[#4A4A5E]">
          <span className="font-bold text-[#1A1A2E]">
            Analytics is {off ? 'off' : 'on'} for this browser.
          </span>{' '}
          We use Google Analytics only to see which pages help businesses most, with advertising
          features switched off. {gpc && off ? 'Your browser’s privacy signal has turned it off. ' : ''}
          <Link href="/privacy/" className="font-semibold text-[#0057C2] underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-xl border border-[#B9CFEE] bg-white px-4 py-2.5 text-sm font-bold text-[#0057C2] transition hover:border-[#0057C2]"
          >
            Close
          </button>
          {off ? (
            <button
              type="button"
              onClick={turnOn}
              className="rounded-xl bg-[#0057C2] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#003E8A]"
            >
              Turn analytics on
            </button>
          ) : (
            <button
              type="button"
              onClick={turnOff}
              className="rounded-xl bg-[#0057C2] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#003E8A]"
            >
              Turn analytics off
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

/** Footer link that opens the opt-out panel. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('mbd:open-analytics-settings'))}
      className={className}
    >
      Analytics opt-out
    </button>
  )
}
