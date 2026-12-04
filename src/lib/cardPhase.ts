import type { CardPhase } from '../data/types'

export const CARD_PHASES: readonly CardPhase[] = ['registering', 'countdown', 'today', 'after']

// "2027-01-09": the calendar day in Bangladesh time.
const dhakaDay = (ms: number) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(ms)

/** Which card to show at this moment, and how many days are left until the event day. */
export function cardPhase(now: number, dates: { closesAt: string; startsAt: string; endsAt: string }) {
  const eventDay = dhakaDay(Date.parse(dates.startsAt))
  const days = Math.round((Date.parse(eventDay) - Date.parse(dhakaDay(now))) / 86_400_000)
  let phase: CardPhase
  if (now >= Date.parse(dates.endsAt)) phase = 'after'
  else if (days <= 0) phase = 'today'
  else phase = now <= Date.parse(dates.closesAt) ? 'registering' : 'countdown'
  return { phase, days }
}
