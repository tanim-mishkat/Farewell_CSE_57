import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate, formatTime } from '../lib/format'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

export function Schedule() {
  const { schedule, event, images } = site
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
    <section id="schedule" ref={root} aria-labelledby="schedule-title" className="on-dark relative isolate overflow-hidden bg-night py-24 text-white md:py-36">
      <Picture image={images.campus} sizes="80rem" className="ghost-art hidden md:block absolute right-[-10rem] bottom-0 -z-10 w-[80rem] max-w-none" />
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="schedule-title" kicker="git log --graph">
            Plan for the day
          </SectionHeading>
          <p className="mt-7 font-display text-xl font-semibold [font-stretch:92%]">
            {formatDate(event.startsAt, { weekday: true })}, {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
          </p>
          <p className="mt-2 text-white/70">{event.spot}</p>
        </div>

        <ol className="graph relative lg:col-span-7 lg:col-start-6">
          <span aria-hidden="true" className="absolute top-8 bottom-8 left-[0.6rem] w-0.5 bg-white/15" />
          <span aria-hidden="true" className="graph-progress absolute top-8 bottom-8 left-[0.6rem] w-0.5 origin-top bg-yellow" />
          {schedule.items.map((item, i) => (
            <li key={item.time} className="graph-item relative grid items-baseline gap-x-8 gap-y-1 py-5 pl-12 sm:grid-cols-[7.5rem_1fr]">
              <span aria-hidden="true" className="node absolute top-[1.95rem] left-0 size-[1.3rem] rounded-full border-2 border-white/40 bg-night" />
              <span className="graph-text font-mono text-sm text-periwinkle-light md:text-base">{item.time}</span>
              <div className="graph-text">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-display text-[1.75rem] leading-tight font-semibold [font-stretch:86%] md:text-[2.5rem]">
                  {item.title}
                  {i === schedule.items.length - 1 && (
                    <span className="rounded-full bg-yellow px-3 py-1 font-mono text-xs font-normal text-ink [font-stretch:normal]">HEAD -&gt; main</span>
                  )}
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
