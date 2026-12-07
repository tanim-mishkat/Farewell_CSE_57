import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../data/site'
import type { BusRoute } from '../data/types'
import { ScrollTrigger } from '../lib/gsap'
import { ClockIcon } from './icons'

const { toCampus, fromCampus } = site.buses

// Every stop except campus (last on the way in, first on the way back), A to Z.
const stops = [...new Set([...toCampus.flatMap((r) => r.stops.slice(0, -1)), ...fromCampus.flatMap((r) => r.stops.slice(1))])].sort((a, b) =>
  a.localeCompare(b),
)

function Buses({ routes, stop }: { routes: readonly BusRoute[]; stop: string }) {
  const found = routes.filter((r) => r.stops.includes(stop))
  if (!found.length) return <dd className="mt-2">No bus stops here.</dd>
  return (
    <dd className="mt-2">
      <ul className="flex flex-wrap gap-2">
        {found.map((r) => (
          <li key={r.name} className="inline-flex items-center gap-2.5 rounded-full bg-sky py-1 pr-1 pl-3.5">
            <span className="font-mono text-xs tracking-[0.14em] uppercase">{r.name}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-sm font-semibold whitespace-nowrap text-white tabular-nums">
              <ClockIcon width={15} height={15} />
              <span className="sr-only">starts at </span>
              {r.time}
            </span>
          </li>
        ))}
      </ul>
    </dd>
  )
}

/** Pick a stop to see which buses stop there, both ways. Every stop is a pill (a styled radio), so nothing pops over the routes. */
export function BusStopFinder() {
  const id = useId()
  const [stop, setStop] = useState('')
  const shown = useRef(stop)

  // The answer changes Venue's height, so triggers further down need new positions.
  useEffect(() => {
    if (shown.current === stop) return
    shown.current = stop
    ScrollTrigger.refresh()
  }, [stop])

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="font-mono text-xs text-slate">Find your stop</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {stops.map((s) => (
            <label
              key={s}
              className="cursor-pointer rounded-full bg-white px-4 py-2 font-display text-[0.9375rem] font-semibold text-ink transition-colors duration-200 select-none hover:bg-yellow has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
            >
              <input type="radio" name={id} value={s} checked={stop === s} onChange={() => setStop(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true" className={stop ? 'mt-4' : undefined}>
        {stop && (
          <>
            <p className="sr-only">Buses at {stop}</p>
            <dl className="grid gap-4 rounded-[1.5rem] bg-white p-5">
              <div>
                <dt className="font-mono text-xs text-slate">To campus</dt>
                <Buses routes={toCampus} stop={stop} />
              </div>
              <div>
                <dt className="font-mono text-xs text-slate">From campus</dt>
                <Buses routes={fromCampus} stop={stop} />
              </div>
            </dl>
            <p className="mt-3 text-sm text-slate">Times are when each bus starts its route.</p>
          </>
        )}
      </div>
    </div>
  )
}
