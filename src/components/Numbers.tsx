import { useRef } from 'react'
import { site } from '../data/site'
import { formatTime } from '../lib/format'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { cx } from '../lib/cx'
import { Picture } from './Picture'

export function Numbers() {
  const { event, sections, registration, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  const hours = Math.round((Date.parse(event.endsAt) - Date.parse(event.startsAt)) / 3_600_000)
  const items = [
    { value: event.batch, label: 'Batch', note: 'CSE, Metropolitan University' },
    { value: sections.length, label: 'Sections', note: `${sections[0]} to ${sections.at(-1)}` },
    { value: hours, label: 'Hours', note: `${formatTime(event.startsAt)} to ${formatTime(event.endsAt)}` },
    { value: registration.fee, label: 'BDT fee', note: 'Kit, food, photos and transport' },
  ]

  // Numbers count up once they scroll into view.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        root.current?.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          const end = Number(el.dataset.count)
          const n = { v: 0 }
          el.textContent = '0'
          gsap.to(n, {
            v: end,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = Math.round(n.v).toLocaleString('en-US')
            },
          })
        })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="numbers" ref={root} aria-label="The farewell in numbers" className="on-dark relative isolate overflow-hidden bg-night py-24 text-white md:py-32">
      <Picture image={images.campus} sizes="80rem" className="ghost-art hidden md:block absolute right-0 bottom-0 -z-10 w-[80rem] max-w-none" />
      <dl className="shell grid grid-cols-2 gap-y-14 lg:grid-cols-4">
        {items.map((item, i) => (
          <div key={item.label} className="border-l border-white/15 pl-5 md:pl-8">
            <dt className="font-mono text-xs text-periwinkle-light">{item.label}</dt>
            <dd>
              <span className="sr-only">{item.value.toLocaleString('en-US')}</span>
              <span
                aria-hidden="true"
                data-count={item.value}
                className={cx('mt-2 block font-display text-[clamp(3.5rem,1.5rem+6vw,7.5rem)] leading-none font-extrabold tabular-nums [font-stretch:75%]', i === 0 && 'text-yellow')}
              >
                {item.value.toLocaleString('en-US')}
              </span>
              <span className="mt-3 block text-sm text-white/65">{item.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
