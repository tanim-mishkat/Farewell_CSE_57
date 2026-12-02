import { useState } from 'react'
import { site } from '../data/site'
import { formatDate, formatDeadline, formatFee, formatTime } from '../lib/format'
import { PauseIcon, PlayIcon } from './icons'

const COPIES = 3

function List({ items, hidden }: { items: string[]; hidden: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex flex-none items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6 py-4 pl-6">
          <span className="whitespace-nowrap">{item}</span>
          <span aria-hidden="true" className="inline-block h-2 w-6 -skew-x-[35deg] bg-yellow" />
        </li>
      ))}
    </ul>
  )
}

export function Ticker({ open }: { open: boolean }) {
  const [paused, setPaused] = useState(false)
  const { event, registration, buses, sections } = site
  const items = [
    formatDate(event.startsAt),
    `${formatTime(event.startsAt)} to ${formatTime(event.endsAt)}`,
    event.venue,
    `Fee ${formatFee(registration.fee)}`,
    open ? `Pay by ${formatDeadline(registration.closesAt)}` : 'Registration closed',
    `Sections ${sections[0]} to ${sections.at(-1)}`,
    `University buses from ${buses.stops.length} pickup points`,
  ]

  return (
    <section aria-label="Key facts" className="ticker on-ink relative bg-ink font-display text-white [font-stretch:108%]">
      <div className="ticker-track" data-paused={paused}>
        {Array.from({ length: COPIES }, (_, i) => (
          <List key={i} items={items} hidden={i > 0} />
        ))}
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className="ticker-toggle absolute inset-y-0 right-0 flex w-14 items-center justify-center border-l border-white/15 bg-ink text-yellow transition-colors hover:text-white"
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
        <span className="sr-only">Pause moving text</span>
      </button>
    </section>
  )
}
