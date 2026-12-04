import { useId, useState } from 'react'
import { site } from '../data/site'
import type { BusRoute } from '../data/types'
import { ArrowIcon } from './icons'

const { toCampus, fromCampus } = site.buses

// Every stop except campus (last on the way in, first on the way back), A to Z.
const stops = [...new Set([...toCampus.flatMap((r) => r.stops.slice(0, -1)), ...fromCampus.flatMap((r) => r.stops.slice(1))])].sort((a, b) =>
  a.localeCompare(b),
)

function Buses({ routes, stop }: { routes: readonly BusRoute[]; stop: string }) {
  const found = routes.filter((r) => r.stops.includes(stop))
  if (!found.length) return <dd>No bus stops here.</dd>
  return (
    <dd>
      <ul>
        {found.map((r) => (
          <li key={r.name}>
            {r.name}, starts at <span className="font-semibold tabular-nums">{r.time}</span>
          </li>
        ))}
      </ul>
    </dd>
  )
}

/** Pick a stop to see which buses stop there, both ways. */
export function BusStopFinder() {
  const id = useId()
  const [stop, setStop] = useState('')

  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      <div className="flex-none">
        <label htmlFor={id} className="font-mono text-xs text-slate">
          Find your stop
        </label>
        <div className="relative mt-2 w-full sm:w-72">
          <select
            id={id}
            value={stop}
            onChange={(e) => setStop(e.target.value)}
            className="w-full appearance-none rounded-full bg-white py-3 pr-12 pl-5 font-display font-semibold text-ink"
          >
            <option value="">Choose a stop</option>
            {stops.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ArrowIcon width={16} height={16} className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 rotate-90" />
        </div>
      </div>
      <div aria-live="polite" className="sm:pt-7">
        {stop && (
          <>
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3">
              <dt className="font-semibold">To campus</dt>
              <Buses routes={toCampus} stop={stop} />
              <dt className="font-semibold">From campus</dt>
              <Buses routes={fromCampus} stop={stop} />
            </dl>
            <p className="mt-3 text-sm text-slate">Times are when each bus starts its route.</p>
          </>
        )}
      </div>
    </div>
  )
}
