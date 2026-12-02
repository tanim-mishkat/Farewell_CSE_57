import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate, formatTime } from '../lib/format'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { ExternalIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'
import { Value } from './Value'

export function Venue() {
  const { event, buses, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)


  // The route line fills as the list scrolls; stops light up as the line reaches them.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const stops = gsap.utils.toArray<HTMLElement>('.route-stop')
        gsap.fromTo(
          '.route-progress',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.route',
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: true,
              onUpdate: (self) => stops.forEach((stop, i) => stop.classList.toggle('is-reached', self.progress >= i / (stops.length - 1) - 0.001)),
            },
          },
        )
        gsap.fromTo('.venue-bus', { xPercent: -12 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: '.venue-bus', start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="venue" ref={root} aria-labelledby="venue-title" className="card-top bg-mist pt-24 pb-16 md:pt-36 md:pb-24">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading id="venue-title" kicker="cd ./venue">
            Getting there
          </SectionHeading>
          <p className="mt-8 font-display text-3xl leading-tight font-bold [font-stretch:88%] md:text-4xl">
            {event.venue}, {event.city}
          </p>
          <p className="mt-2 text-slate">
            {formatDate(event.startsAt, { weekday: true })}, {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
          </p>
          <MagneticLink href={event.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-8">
            Open in Google Maps
            <ExternalIcon />
          </MagneticLink>
          <div className="tile mt-12 overflow-hidden rounded-[1.75rem]">
            <Picture image={images.bus} sizes="(min-width: 64rem) 36rem, 92vw" className="venue-bus block w-full scale-110" />
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <h3 className="h3">University buses</h3>
          <p className="mt-2 text-slate">Buses pick up participants from these points.</p>
          <ol className="route relative mt-8">
            <span aria-hidden="true" className="absolute top-7 bottom-7 left-[0.45rem] w-0.5 bg-ink/15" />
            <span aria-hidden="true" className="route-progress absolute top-7 bottom-7 left-[0.45rem] w-0.5 origin-top bg-blue" />
            {buses.stops.map((stop) => (
              <li key={stop.name} className="route-stop relative flex items-center justify-between gap-4 border-b border-ink/10 py-4 pl-10">
                <span aria-hidden="true" className="node absolute left-0 size-4 rounded-full border-2 border-ink/30 bg-mist" />
                <span className="font-semibold">{stop.name}</span>
                <Value text={stop.time} className="text-slate" />
              </li>
            ))}
            <li className="route-stop relative flex items-center justify-between gap-4 py-5 pl-10">
              <span aria-hidden="true" className="node absolute left-[-0.2rem] size-6 rounded-full border-2 border-ink bg-yellow" />
              <span className="font-display text-xl font-bold [font-stretch:90%]">{event.venue}</span>
              <span className="text-sm text-slate">Starts {formatTime(event.startsAt)}</span>
            </li>
          </ol>
          <p className="mt-6 text-sm text-slate">{buses.note}</p>
        </div>
      </div>
    </section>
  )
}
