import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../data/site'
import type { BusRoute } from '../data/types'
import { ScrollTrigger } from '../lib/gsap'
import { ArrowIcon, ClockIcon, PhoneIcon } from './icons'
import { Phone } from './Phone'

const { toCampus, fromCampus } = site.buses

// Every stop except campus (last on the way in, first on the way back), A to Z.
const stops = [...new Set([...toCampus.flatMap((r) => r.stops.slice(0, -1)), ...fromCampus.flatMap((r) => r.stops.slice(1))])].sort((a, b) =>
  a.localeCompare(b),
)

// Buses for one group of people, e.g. "Teachers' bus". Listed above the stops.
const groups = [...new Set([...toCampus, ...fromCampus].flatMap((r) => r.riders ?? []))]

/** choice: a stop, or a group from `groups`. */
function Buses({ routes, choice }: { routes: readonly BusRoute[]; choice: string }) {
  const isGroup = groups.includes(choice)
  const found = routes.filter((r) => (isGroup ? r.riders === choice : r.stops.includes(choice)))
  if (!found.length) return <dd className="mt-2">{isGroup ? 'The bus schedule has no return trip for this bus.' : 'No bus stops here.'}</dd>
  return (
    <dd className="mt-2">
      <ul className="flex flex-wrap gap-2">
        {found.map((r) => (
          <li key={r.name} className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="inline-flex items-center gap-2.5 rounded-full bg-sky py-1 pr-1 pl-3.5">
              <span className="font-mono text-xs tracking-[0.14em] whitespace-nowrap uppercase">{r.name}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-sm font-semibold whitespace-nowrap text-white tabular-nums">
                <ClockIcon width={15} height={15} />
                <span className="sr-only">starts at </span>
                {r.time}
              </span>
            </span>
            {r.riders && !isGroup && <span className="text-sm font-semibold whitespace-nowrap">{r.riders}</span>}
          </li>
        ))}
      </ul>
      {isGroup &&
        found.map((r) => (
          <div key={r.name} className="mt-3">
            <p>{r.stops.join(', ')}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-2.5">
              <PhoneIcon width={16} height={16} className="flex-none text-blue" />
              <span>
                Driver: <span className="font-semibold">{r.driver.name}</span>
              </span>
              <Phone number={r.driver.phone} className="inline-flex min-h-11 items-center font-mono" />
            </p>
          </div>
        ))}
    </dd>
  )
}

/** Pick a stop, or the teachers' bus, to see the buses both ways. */
export function BusStopFinder() {
  const id = useId()
  const [choice, setChoice] = useState('')
  const shown = useRef(choice)

  // The answer changes Venue's height, so triggers further down need new positions.
  useEffect(() => {
    if (shown.current === choice) return
    shown.current = choice
    ScrollTrigger.refresh()
  }, [choice])

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      <div className="flex-none">
        <label htmlFor={id} className="font-mono text-xs text-slate">
          Find your bus
        </label>
        <div className="relative mt-2 w-full sm:w-72">
          <select
            id={id}
            value={choice}
            onChange={(e) => setChoice(e.target.value)}
            data-lenis-prevent
            className="stop-select w-full appearance-none rounded-full bg-white py-3 pr-12 pl-5 font-display font-semibold text-ink"
          >
            <option value="">Stop or teachers&apos; bus</option>
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
            {stops.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ArrowIcon width={16} height={16} className="stop-arrow pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 rotate-90" />
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="min-w-0 flex-1 sm:pt-7">
        {choice && (
          <>
            <p className="sr-only">{groups.includes(choice) ? choice : `Buses at ${choice}`}</p>
            <dl className="grid gap-4 rounded-[1.5rem] bg-white p-5">
              <div>
                <dt className="font-mono text-xs text-slate">To campus</dt>
                <Buses routes={toCampus} choice={choice} />
              </div>
              <div>
                <dt className="font-mono text-xs text-slate">From campus</dt>
                <Buses routes={fromCampus} choice={choice} />
              </div>
            </dl>
            <p className="mt-3 text-sm text-slate">Times are when each bus starts its route.</p>
          </>
        )}
      </div>
    </div>
  )
}
