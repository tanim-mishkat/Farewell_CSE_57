import { site } from '../data/site'
import { formatDate, formatTime } from '../lib/format'
import { ExternalIcon } from './icons'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'
import { Value } from './Value'

export function Venue() {
  const { event, buses, images } = site

  return (
    <section id="venue" aria-labelledby="venue-title" className="py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading id="venue-title">Getting there</SectionHeading>
          <p className="mt-6 font-display text-2xl leading-tight font-bold [font-stretch:106%] md:text-3xl">
            {event.venue}, {event.city}
          </p>
          <p className="mt-2 text-slate">
            {formatDate(event.startsAt, { weekday: true })}, {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
          </p>
          <a href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-8">
            Open in Google Maps
            <ExternalIcon />
          </a>
          <div className="tile mt-10">
            <Picture image={images.bus} sizes="(min-width: 64rem) 34rem, 92vw" className="block w-full" />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="h3">University buses</h3>
          <p className="mt-2 text-slate">Buses pick up participants from these points.</p>
          <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {buses.stops.map((stop) => (
              <li key={stop.name} className="flex items-center justify-between gap-4 py-4">
                <span className="font-semibold">{stop.name}</span>
                <Value text={stop.time} className="text-slate" />
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate">{buses.note}</p>
        </div>
      </div>
    </section>
  )
}
