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

/** Counts down to the start, on the dark hero. Then says the event is on, then thanks. */
export function Countdown() {
  const now = useNow(1000)
  const { startsAt, endsAt } = site.event
  const phase = getPhase(now, startsAt, endsAt)

  if (phase !== 'before') {
    return (
      <p className="font-display text-3xl font-bold tracking-[-0.03em]">{phase === 'live' ? 'Happening now' : 'Thank you, CSE 57'}</p>
    )
  }

  const left = splitDuration(Date.parse(startsAt) - now)
  const words = UNITS.map(([key, one, many]) => `${left[key]} ${left[key] === 1 ? one : many}`)

  return (
    <div role="timer" aria-label="Time until the programme starts" className="flex flex-col items-center">
      <p className="eyebrow text-white/55">Starts in</p>
      <p className="sr-only">{words.join(', ')}</p>
      <div aria-hidden="true" className="mt-4 flex divide-x divide-white/15">
        {UNITS.map(([key, one, many]) => (
          <div key={key} className="px-4 text-center first:pl-0 last:pr-0 sm:px-7">
            <span className="block font-display text-[2.5rem] leading-none font-semibold tracking-[-0.03em] tabular-nums sm:text-[3.25rem]">
              <RollingDigits value={String(left[key]).padStart(2, '0')} />
            </span>
            <span className="mt-2 block font-mono text-[0.68rem] tracking-[0.12em] text-white/55 uppercase">{left[key] === 1 ? one : many}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
