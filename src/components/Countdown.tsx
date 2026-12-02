import { site } from '../data/site'
import { getPhase, splitDuration } from '../lib/event'
import { useNow } from '../hooks/useNow'
import { RollingDigits } from './RollingDigits'

const UNITS = [
  ['days', 'day', 'days'],
  ['hours', 'hour', 'hours'],
  ['minutes', 'minute', 'minutes'],
  ['seconds', 'second', 'seconds'],
] as const

export function Countdown() {
  const now = useNow(1000)
  const { startsAt, endsAt } = site.event
  const phase = getPhase(now, startsAt, endsAt)

  if (phase !== 'before') {
    return (
      <p className="font-display text-2xl font-bold [font-stretch:110%]">
        {phase === 'live' ? 'Happening now' : 'Thank you, CSE 57'}
      </p>
    )
  }

  const left = splitDuration(Date.parse(startsAt) - now)
  const words = UNITS.map(([key, one, many]) => `${left[key]} ${left[key] === 1 ? one : many}`)

  return (
    <div role="timer" aria-label="Time until the programme starts">
      <p className="text-sm text-slate">Starts in</p>
      <p className="sr-only">{words.join(', ')}</p>
      <div aria-hidden="true" className="mt-2 flex divide-x divide-ink/15">
        {UNITS.map(([key, one, many]) => (
          <div key={key} className="px-3 first:pl-0 last:pr-0 sm:px-5">
            <span className="block font-display text-[2rem] leading-none font-bold [font-stretch:112%] sm:text-[2.5rem]">
              <RollingDigits value={String(left[key]).padStart(2, '0')} />
            </span>
            <span className="mt-1 block text-xs text-slate sm:text-sm">{left[key] === 1 ? one : many}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
