export type Phase = 'before' | 'live' | 'after'

export function getPhase(now: number, startsAt: string, endsAt: string): Phase {
  if (now < Date.parse(startsAt)) return 'before'
  return now < Date.parse(endsAt) ? 'live' : 'after'
}

export function splitDuration(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

/** Schedule times such as "1:30 PM" as moments on the event day, in the event's time zone. */
export function scheduleTimes(times: readonly string[], startsAt: string) {
  const day = startsAt.slice(0, 10)
  const zone = startsAt.slice(19)
  return times.map((time) => {
    const m = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(time)
    if (!m) return Number.NaN
    const hour = (Number(m[1]) % 12) + (m[3] === 'PM' ? 12 : 0)
    return Date.parse(`${day}T${String(hour).padStart(2, '0')}:${m[2]}:00${zone}`)
  })
}
