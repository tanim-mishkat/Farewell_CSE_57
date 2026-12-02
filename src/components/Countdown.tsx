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
      <p className="font-display text-3xl font-bold [font-stretch:85%]">
        {phase === 'live' ? 'Happening now' : 'Thank you, CSE 57'}
      </p>
    )
  }

  const left = splitDuration(Date.parse(startsAt) - now)
  const words = UNITS.map(([key, one, many]) => `${left[key]} ${left[key] === 1 ? one : many}`)

  return (
    <div role="timer" aria-label="Time until the programme starts">
      <p className="font-mono text-xs text-slate">Starts in</p>
      <p className="sr-only">{words.join(', ')}</p>
      <div aria-hidden="true" className="mt-3 flex gap-5 sm:gap-7">
        {UNITS.map(([key, one, many]) => (
          <div key={key}>
            <span className="block font-display text-[2.75rem] leading-none font-bold [font-stretch:78%] sm:text-[3.5rem]">
              <RollingDigits value={String(left[key]).padStart(2, '0')} />
            </span>
            <span className="mt-1.5 block font-mono text-[0.7rem] text-slate">{left[key] === 1 ? one : many}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
