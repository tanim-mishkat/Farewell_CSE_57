// All dates are shown in Bangladesh time, wherever the visitor is.
const TIME_ZONE = 'Asia/Dhaka'

function parts(iso: string, locale: string, options: Intl.DateTimeFormatOptions) {
  const out: Partial<Record<Intl.DateTimeFormatPartTypes, string>> = {}
  const formatter = new Intl.DateTimeFormat(locale, { timeZone: TIME_ZONE, ...options })
  for (const part of formatter.formatToParts(new Date(iso))) out[part.type] = part.value
  return out
}

/** "9 January 2027", or "Saturday, 9 January 2027" with weekday. */
export function formatDate(iso: string, { weekday = false, year = true } = {}) {
  const p = parts(iso, 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
  const date = [p.day, p.month, year ? p.year : ''].filter(Boolean).join(' ')
  return weekday ? `${p.weekday}, ${date}` : date
}

/** "12:00 PM" */
export function formatTime(iso: string) {
  const p = parts(iso, 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  return `${p.hour}:${p.minute} ${p.dayPeriod?.toUpperCase()}`
}

/** "15 December 2026, 11:59 PM" */
export const formatDeadline = (iso: string) => `${formatDate(iso)}, ${formatTime(iso)}`

/** "BDT 1,750" */
export const formatFee = (amount: number) => `BDT ${amount.toLocaleString('en-US')}`

/** "01314728637" -> "01314 728637", easier to read aloud. */
export const formatPhone = (n: string) => (n.length === 11 ? `${n.slice(0, 5)} ${n.slice(5)}` : n)
