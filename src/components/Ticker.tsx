import { site } from '../data/site'
import { formatDate, formatDeadline, formatFee, formatTime } from '../lib/format'

function List({ items, hidden = false }: { items: string[]; hidden?: boolean }) {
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
    <section aria-label="Key facts" className="ticker on-ink bg-ink font-display text-white [font-stretch:108%]">
      <div className="ticker-track">
        <List items={items} />
        <List items={items} hidden />
      </div>
    </section>
  )
}
