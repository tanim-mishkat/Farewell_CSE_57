import { useRef } from 'react'
import { site } from '../data/site'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { useBefore } from '../hooks/useBefore'
import { useNow } from '../hooks/useNow'
import { scheduleTimes } from '../lib/event'
import { cx } from '../lib/cx'
import { googleCalendarUrl, ICS_FILE, programme } from '../lib/calendar'
import { ArrowIcon, ExternalIcon } from './icons'
import { SectionHeading } from './SectionHeading'

const times = scheduleTimes(
  site.schedule.items.map((item) => item.time),
  site.event.startsAt,
)

// Trimmed to the cap height so the mono text sits in the vertical centre (leading-none where text-box is unsupported).
const pill = 'inline-flex items-center rounded-full px-3 py-[0.4375rem] font-mono text-xs leading-none font-normal tracking-normal [text-box:trim-both_cap_alphabetic]'

export function Schedule() {
  const { schedule } = site
  // On the event day the plan marks the item that is on now and the one after it.
  const beforeStart = useBefore(site.event.startsAt)
  const beforeEnd = useBefore(site.event.endsAt)
  const live = !beforeStart && beforeEnd
  const now = useNow(60_000, live)
  const current = live ? times.filter((t) => t <= now).length - 1 : -1
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  // The graph line draws with scroll; each commit lights up as the line reaches it.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const items = gsap.utils.toArray<HTMLElement>('.graph-item')
        gsap.fromTo(
          '.graph-progress',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.graph',
              start: 'top 65%',
              end: 'bottom 60%',
              scrub: true,
              onUpdate: (self) => items.forEach((item, i) => item.classList.toggle('is-reached', self.progress >= i / (items.length - 1) - 0.001)),
            },
          },
        )
        gsap.from('.graph-text', { x: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: '.graph', start: 'top 80%', once: true } })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="schedule" ref={root} aria-labelledby="schedule-title" className="on-dark bg-night py-24 text-white md:py-36">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading id="schedule-title" kicker="git log --graph">
              Plan for the day
            </SectionHeading>
            {/* One column as wide as the wider button, so both match. */}
            <ul aria-label="Add the programme to your calendar" className="mt-8 grid gap-3 sm:w-fit">
              <li>
                <a href={googleCalendarUrl(programme)} target="_blank" rel="noopener noreferrer" className="btn btn-yellow w-full px-4 text-[0.9375rem] whitespace-nowrap sm:px-6 sm:text-[1.0625rem]">
                  Add to Google Calendar
                  <ExternalIcon width={16} height={16} />
                </a>
              </li>
              <li>
                <a href={`/${ICS_FILE}`} className="btn btn-outline w-full px-4 text-[0.9375rem] whitespace-nowrap sm:px-6 sm:text-[1.0625rem]">
                  Other calendars (Apple, Outlook)
                  <ArrowIcon width={16} height={16} className="rotate-90" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <ol className="graph relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute top-8 bottom-8 left-[0.6rem] w-0.5 bg-white/15" />
          <span aria-hidden="true" className="graph-progress absolute top-8 bottom-8 left-[0.6rem] w-0.5 origin-top bg-yellow" />
          {schedule.items.map((item, i) => (
            <li key={item.time} className="graph-item relative grid items-baseline gap-x-8 gap-y-1 py-5 pl-12 sm:grid-cols-[7.5rem_1fr]">
              <span aria-hidden="true" className="node absolute top-[1.95rem] left-0 size-[1.3rem] rounded-full border-2 border-white/40 bg-night" />
              <span className="graph-text font-mono text-sm text-periwinkle-light md:text-base">{item.time}</span>
              <div className="graph-text">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[1.625rem] leading-tight font-semibold tracking-[-0.03em] md:text-[2.25rem]">
                  {item.title}
                  {i === current && <span className={cx(pill, 'bg-white text-ink')}>Now</span>}
                  {current >= 0 && i === current + 1 && <span className={cx(pill, 'border border-white/40 text-white')}>Next</span>}
                  {i === schedule.items.length - 1 && <span className={cx(pill, 'bg-yellow text-ink')}>HEAD -&gt; main</span>}
                </p>
                {item.detail && <p className="mt-2 max-w-xl text-white/70">{item.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
