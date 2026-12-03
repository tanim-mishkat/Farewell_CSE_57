import { useRef } from 'react'
import { site } from '../data/site'
import type { BusRoute } from '../data/types'
import { formatDate, formatTime } from '../lib/format'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { isPlaceholder } from '../lib/placeholder'
import { cx } from '../lib/cx'
import { ArrowIcon, ExternalIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

type Direction = 'to' | 'from'

/** One bus: its time and its stops in order, with the campus stop marked. */
function RouteCard({ route, direction }: { route: BusRoute; direction: Direction }) {
  const campusAt = direction === 'to' ? route.stops.length - 1 : 0
  return (
    <li className="bus-card flex flex-col gap-4 rounded-[1.5rem] bg-white p-6">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-display text-2xl font-bold [font-stretch:86%]">{route.name}</p>
        <p className="rounded-full bg-sky px-3 py-1 font-mono text-sm whitespace-nowrap">{route.time}</p>
      </div>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
        {route.stops.map((stop, i) => (
          <li key={`${i}-${stop}`} className="flex items-center gap-1.5">
            {i > 0 && <ArrowIcon width={14} height={14} className="flex-none text-slate" />}
            <span className={cx(i === campusAt && 'rounded-full bg-yellow px-2.5 py-0.5 font-semibold')}>{stop}</span>
          </li>
        ))}
      </ol>
    </li>
  )
}

function RouteGroup({ title, routes, direction }: { title: string; routes: readonly BusRoute[]; direction: Direction }) {
  return (
    <div className="bus-group mt-10">
      <h4 className="font-mono text-sm text-slate">{title}</h4>
      <ul className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
        {routes.map((route) => (
          <RouteCard key={route.name} route={route} direction={direction} />
        ))}
      </ul>
    </div>
  )
}

export function Venue() {
  const { event, buses, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  // Bus cards rise in, one group at a time; the bus drawing drifts with scroll.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>('.bus-group').forEach((group) => {
          gsap.from(group.querySelectorAll('.bus-card'), {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'expo.out',
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: 'top 85%', once: true },
          })
        })
        gsap.fromTo('.venue-bus', { xPercent: -12 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.venue-bus', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="venue" ref={root} aria-labelledby="venue-title" className="card-top bg-mist pt-24 pb-16 md:pt-36 md:pb-24">
      <div className="shell">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="venue-title" kicker="cd ./venue">
              Getting there
            </SectionHeading>
            <p className="mt-8 font-display text-3xl leading-tight font-bold [font-stretch:88%] md:text-4xl">
              {event.venue}, {event.city}
            </p>
            <p className="mt-3 text-lg font-semibold">{event.spot}</p>
            <p className="mt-1 text-slate">
              {formatDate(event.startsAt, { weekday: true })}, {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
            </p>
            <MagneticLink href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-8">
              Open in Google Maps
              <ExternalIcon />
            </MagneticLink>
          </div>
          <div className="tile overflow-hidden rounded-[1.75rem] lg:col-span-6">
            <Picture image={images.bus} sizes="(min-width: 64rem) 38rem, 92vw" className="venue-bus block w-full scale-110" />
          </div>
        </div>

        <div className="mt-20 border-t border-ink/10 pt-14 md:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h3 className="h3">University buses</h3>
            <p className="max-w-xl text-slate">
              {buses.note}
              {!isPlaceholder(buses.updatesUrl) && (
                <>
                  {' '}
                  <a href={buses.updatesUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue underline underline-offset-4 hover:text-ink">
                    Check the Facebook page for updates
                  </a>
                  .
                </>
              )}
            </p>
          </div>
          <RouteGroup title="To campus" routes={buses.toCampus} direction="to" />
          <RouteGroup title="Return" routes={buses.fromCampus} direction="from" />
        </div>
      </div>
    </section>
  )
}
