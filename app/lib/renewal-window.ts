// app/lib/renewal-window.ts
//
// How far ahead a business energy renewal can be priced and fixed, shared by
// the homepage RenewalPlanner and the contract end date checker so the two
// never disagree.
//
// Most suppliers will fix a new contract up to 12 months before the current
// one ends. Some (British Gas and BG Lite) go further, up to 18 months
// (owner, 7 Dec 2026). Site copy never names those suppliers: it says "some
// suppliers" (owner, 9 Dec 2026).

export const RENEWAL_MONTHS = 12
export const BG_RENEWAL_MONTHS = 18

/**
 * The first day a supplier can fix a renewal: `months` before the new
 * contract would start, which is the day after `end`.
 */
export function renewalOpens(end: Date, months: number): Date {
  const start = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1)
  const y = start.getFullYear()
  const m = start.getMonth() - months
  // Clamp so 31 August less six months is 28/29 February, not early March.
  const lastDay = new Date(y, m + 1, 0).getDate()
  return new Date(y, m, Math.min(start.getDate(), lastDay))
}
