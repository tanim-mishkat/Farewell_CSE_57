import { useRef, type ComponentType, type SVGProps } from 'react'
import { site } from '../data/site'
import type { StatIcon } from '../data/types'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { useOnScreen } from '../hooks/useOnScreen'
import { holdToPause } from '../lib/interaction'
import { cx } from '../lib/cx'
import { CapIcon, ClockIcon, NoteIcon, SectionsIcon } from './icons'

const ICONS: Record<StatIcon, ComponentType<SVGProps<SVGSVGElement>>> = { batch: CapIcon, sections: SectionsIcon, hours: ClockIcon, fee: NoteIcon }

const decimalsOf = (n: number) => (Number.isInteger(n) ? 0 : 1)

/** 1750 -> "1,750", 8.5 -> "8.5". The count-up keeps the final number of decimals. */
const formatCount = (n: number, decimals = decimalsOf(n)) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

/** The four stats. On phones a second, hidden copy follows the first so the row can loop. */
function Stats({ copy = false }: { copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={cx('flex flex-none md:grid md:flex-1 md:grid-cols-4', copy && 'loop-copy md:hidden')}>
      {site.numbers.map((item) => {
        const Icon = ICONS[item.icon]
        return (
          <li
            key={item.label}
            className="flex snap-start items-center gap-4 pr-14 md:flex-col md:items-start md:gap-5 md:border-l md:border-white/15 md:pr-4 md:pl-6 lg:flex-row lg:items-center lg:pl-8 md:first:border-l-0 md:first:pl-0"
          >
            <span className="grid size-14 flex-none place-items-center rounded-full border border-white/15 text-yellow lg:size-16">
              <Icon width={26} height={26} strokeWidth={1.6} />
            </span>
            <p className="flex flex-col">
              <span className="sr-only">
                {formatCount(item.value)} {item.label}
              </span>
              <span
                aria-hidden="true"
                data-count={item.value}
                className="font-display text-[2.75rem] leading-none font-bold tracking-[-0.04em] tabular-nums [font-stretch:108%] md:text-[clamp(2.75rem,1rem+2.6vw,4.25rem)]"
              >
                {formatCount(item.value)}
              </span>
              <span aria-hidden="true" className="mt-2 font-mono text-xs tracking-[0.14em] whitespace-nowrap text-periwinkle-light uppercase">
                {item.label}
              </span>
            </p>
          </li>
        )
      })}
    </ul>
  )
}

export function Numbers() {
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)
  const viewport = useRef<HTMLDivElement>(null)
  useOnScreen(viewport)

  // Numbers count up once they scroll into view.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const counters = gsap.utils.toArray<HTMLElement>('[data-count]')
        counters.forEach((el) => {
          const end = Number(el.dataset.count)
          const decimals = decimalsOf(end)
          const n = { v: 0 }
          el.textContent = formatCount(0, decimals)
          gsap.to(n, {
            v: end,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = formatCount(n.v, decimals)
            },
          })
        })
        return () => counters.forEach((el) => (el.textContent = formatCount(Number(el.dataset.count))))
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="numbers" ref={root} aria-label="The farewell in numbers" className="on-dark relative isolate overflow-hidden bg-night py-16 text-white md:py-24">
      <div
        ref={viewport}
        data-on="false"
        {...holdToPause}
        className="numbers-viewport group overflow-hidden select-none [-webkit-touch-callout:none] max-md:[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)] md:shell md:select-auto"
      >
        <div className="flex w-max group-data-[held=true]:[animation-play-state:paused] group-data-[on=false]:[animation-play-state:paused] max-md:motion-safe:animate-marquee [--marquee-duration:24s] md:w-full">
          <Stats />
          <Stats copy />
        </div>
      </div>
    </section>
  )
}
