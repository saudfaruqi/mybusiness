// app/lib/submitLead.ts
//
// FIXED: the type and the API route disagreed on field names, so data was
// being sent and silently discarded. Every field below is now handled by
// app/api/submit-lead/route.ts. If you add a field here, add it there too —
// the LEAD_FIELDS array in the route is the contract.
//
// Renamed (old client name → canonical name):
//   wasteStreams    → wasteType
//   wasteFrequency  → wasteFrequency   (route updated to match)
//   wasteSpend      → wasteSpend       (route updated to match)
//   coverType       → coverNeeded
//   contractEnd     → contractEndDate  (never existed; use this)
//   contactName     → name             (never existed; use this)
//
// Newly wired through (previously dropped by the route):
//   energyType, currentSupplier, insProvider, renewalDate, turnover,
//   wasteProvider, broadbandNotes, bestTime

export type LeadPayload = {
  source: string

  // Common
  name?: string
  fullName?: string
  businessName?: string
  email?: string
  phone?: string
  postcode?: string
  message?: string
  service?: string
  businessType?: string
  bestTime?: string
  /** Marketing consent. Required before adding anyone to an email sequence. */
  gdpr?: boolean | string
  /** Honeypot — must stay empty. Bots fill it; humans never see it. */
  website?: string

  // Energy
  energyType?: string
  currentSupplier?: string
  contractEndDate?: string
  monthlySpend?: string

  // Insurance
  coverNeeded?: string
  coverType?: string
  insProvider?: string
  renewalDate?: string
  employees?: string
  turnover?: string

  // Waste
  wasteType?: string
  wasteStreams?: string
  wasteProvider?: string
  wasteFrequency?: string
  wasteVolume?: string
  wasteSpend?: string

  // Broadband
  broadbandSupplier?: string
  broadbandSpeed?: string
  broadbandContractEnd?: string
  broadbandMonthlySpend?: string
  broadbandNotes?: string

  // Finance
  financeType?: string
  amount?: string
  tradingHistory?: string

  // Partners
  partnerType?: string
  clientsRange?: string
}

export async function submitLead(payload: LeadPayload): Promise<boolean> {
  // Primary: Next.js API route.
  // NOTE: if next.config.js sets `output: 'export'`, this route does NOT
  // exist at runtime — every submission wastes a failed request before
  // falling through to PHP. Either drop `output: 'export'` or delete this
  // first attempt and post straight to the PHP endpoint.
  try {
    const response = await fetch('/api/submit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (response.ok) {
      const text = await response.text()
      try {
        return JSON.parse(text).success === true
      } catch {
        return true
      }
    }
  } catch (error) {
    console.error('Next.js API error:', error)
  }

  // Fallback: PHP endpoint with FormData.
  try {
    const formData = new FormData()
    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        formData.append(key, String(value))
      }
    })

    const response = await fetch('/api/submit-lead.php', {
      method: 'POST',
      body: formData,
    })

    if (response.ok) {
      const text = await response.text()
      try {
        return JSON.parse(text).success === true
      } catch {
        return true
      }
    }
  } catch (error) {
    console.error('PHP fallback error:', error)
  }

  return false
}