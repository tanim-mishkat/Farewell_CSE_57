import { useId, useRef, useState, type CSSProperties } from 'react'
import { site } from '../data/site'
import type { BusRoute } from '../data/types'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { onTabKey } from '../lib/interaction'
import { isPlaceholder } from '../lib/placeholder'
import { cx } from '../lib/cx'
import { BusStopFinder } from './BusStopFinder'
import { ArrowIcon, ClockIcon, ExternalIcon, PhoneIcon, PinIcon } from './icons'
import { Flow } from './Flow'
import { MagneticLink } from './MagneticLink'
import { Phone } from './Phone'
import { Picture } from './Picture'
import { Rich } from './Rich'
import { SectionHeading } from './SectionHeading'

/** One bus: time, where it starts and ends, every stop on a line, then the driver and number plate. Campus is marked in yellow. */
function RouteCard({ route, index, toCampus }: { route: BusRoute; index: number; toCampus: boolean }) {
  const first = route.stops[0]
  const last = route.stops.at(-1)
  const lastIndex = route.stops.length - 1
  // Campus is the last stop on the way in and the first on the way back.
  const campusAt = toCampus ? lastIndex : 0
  return (
    <li
      style={{ animationDelay: `${index * 70}ms` }}
      className="rise-in flex w-[82vw] max-w-[22rem] flex-none snap-start flex-col rounded-[1.5rem] bg-white p-6 md:w-auto md:max-w-none"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-[0.14em] text-slate uppercase">{route.name}</p>
          {route.riders && <p className="mt-0.5 text-sm leading-tight font-semibold">{route.riders}</p>}
        </div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 text-sm font-semibold whitespace-nowrap text-white tabular-nums">
          <ClockIcon width={15} height={15} />
          {route.time}
        </p>
      </div>
      <p className="mt-4 flex flex-wrap items-center gap-x-2 font-display text-xl leading-tight font-semibold tracking-[-0.02em]">
        {first}
        <ArrowIcon width={18} height={18} className="text-blue" />
        {last}
      </p>
      <ol className="relative mt-5 space-y-0.5 before:absolute before:top-3 before:bottom-3 before:left-[0.4375rem] before:w-0.5 before:rounded-full before:bg-blue/20">
        {route.stops.map((stop, i) => {
          const end = i === 0 || i === lastIndex
          const campus = i === campusAt
          return (
            <li key={`${i}-${stop}`} className="relative flex min-h-8 items-center pl-7">
              <span
                aria-hidden="true"
                className={cx(
                  'absolute left-0 size-4 rounded-full border-2',
                  campus ? 'border-yellow bg-yellow' : end ? 'border-blue bg-blue' : 'border-blue/40 bg-white',
                )}
              />
              <span className={cx(campus ? 'rounded-full bg-yellow px-2.5 py-0.5 font-semibold' : end ? 'font-semibold' : 'text-ink/75')}>{stop}</span>
            </li>
          )
        })}
      </ol>
      <div className="mt-auto pt-5">
        <dl className="flex flex-wrap justify-between gap-x-4 gap-y-2 border-t border-ink/10 pt-4">
          <div>
            <dt className="font-mono text-xs text-slate">Driver</dt>
            <dd className="mt-0.5 font-semibold">{route.driver.name}</dd>
          </div>
          <div>
            <dt className="font-mono text-xs text-slate">Number plate</dt>
            <dd className="mt-0.5 font-semibold tabular-nums">{route.plate}</dd>
          </div>
        </dl>
        <p className="mt-1 flex items-center gap-2.5 font-mono text-lg">
          <PhoneIcon width={16} height={16} className="flex-none text-blue" />
          <Phone number={route.driver.phone} className="inline-flex min-h-11 items-center" />
        </p>
      </div>
    </li>
  )
}

export function Venue() {
  const { event, buses, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)
  const id = useId()
  const directions = [
    { label: 'To campus', routes: buses.toCampus },
    { label: 'Return', routes: buses.fromCampus },
  ]
  const [active, setActive] = useState(0)

  // The campus photo drifts with scroll; the route panel rises in once.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('.bus-panel', { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.bus-panel', start: 'top 88%', once: true } })
        gsap.fromTo('.venue-photo', { xPercent: -4 }, { xPercent: 4, ease: 'none', scrollTrigger: { trigger: '.venue-photo', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="venue" ref={root} aria-labelledby="venue-title" className="card-top relative isolate bg-sky pt-24 pb-24 md:pt-36 md:pb-36">
      <Flow tone="sky" />
      <div className="shell">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading id="venue-title" kicker="cd ./getting-there">
              Venue
            </SectionHeading>
            <p className="mt-8 font-display text-3xl leading-tight font-bold tracking-[-0.03em] md:text-4xl">
              {event.venue}, {event.city}
            </p>
            <div className="mt-6 flex max-w-[30rem] items-center gap-4 rounded-[1.5rem] bg-white p-5">
              <span className="grid size-11 flex-none place-items-center rounded-full bg-yellow text-ink">
                <PinIcon width={22} height={22} />
              </span>
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-slate uppercase">Exact spot</p>
                <p className="mt-1 font-display text-lg leading-snug font-semibold text-ink md:text-xl">
                  <span className="hl">{event.spot}</span>
                </p>
              </div>
            </div>
            <MagneticLink href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-8">
              Open in Google Maps
              <ExternalIcon />
            </MagneticLink>
          </div>
          <div className="tile overflow-hidden rounded-[1.75rem] lg:col-span-6">
            <Picture image={images.campusBuilding} sizes="(min-width: 64rem) 42rem, 92vw" className="venue-photo block aspect-[4/3] w-full scale-110 object-cover" />
          </div>
        </div>

        <div className="bus-panel mt-20 md:mt-28">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <h3 className="h3">University buses</h3>
              <p className="mt-2 max-w-xl text-slate">
                <Rich text={buses.note} />
                {!isPlaceholder(buses.updatesUrl) && (
                  <>
                    {' '}
                    <a href={buses.updatesUrl} target="_blank" rel="noopener noreferrer" className="link">
                      Check the Facebook page for updates
                    </a>
                    .
                  </>
                )}
              </p>
            </div>
            <div role="tablist" aria-label="Bus direction" style={{ '--seg': active } as CSSProperties} className="seg relative grid w-full grid-cols-2 rounded-full bg-white p-1.5 sm:w-auto">
              <span aria-hidden="true" className="seg-thumb" />
              {directions.map((d, i) => {
                const selected = i === active
                return (
                  <button
                    key={d.label}
                    type="button"
                    role="tab"
                    id={`${id}-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onTabKey(e, i, directions.length, setActive)}
                    className={cx(
                      'seg-item relative flex items-center justify-center gap-2 rounded-full px-5 py-3 font-display font-semibold whitespace-nowrap sm:px-6',
                      selected ? 'text-white' : 'text-ink/65 hover:text-ink',
                    )}
                  >
                    <ArrowIcon width={16} height={16} className={cx('seg-item', i === 1 && 'rotate-180', selected && 'text-yellow')} />
                    {d.label}
                    <span className={cx('seg-item text-sm font-normal', selected ? 'text-white/70' : 'text-slate')}>
                      {d.routes.length}
                      <span className="sr-only"> buses</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <BusStopFinder />

          <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
            <ul
              key={active}
              tabIndex={0}
              aria-label={`${directions[active].label} buses`}
              className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] md:overflow-visible md:px-0 md:pb-0"
            >
              {directions[active].routes.map((route, i) => (
                <RouteCard key={route.name} route={route} index={i} toCampus={active === 0} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
