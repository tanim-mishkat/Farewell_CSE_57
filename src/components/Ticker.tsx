import { useRef, useState } from 'react'
import { site } from '../data/site'
import { formatDate, formatDeadline, formatFee, formatTime } from '../lib/format'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'
import { PauseIcon, PlayIcon } from './icons'

const COPIES = 3

function List({ items, hidden }: { items: string[]; hidden: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex flex-none items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-7 py-5 pl-7">
          <span className="whitespace-nowrap">{item}</span>
          <span aria-hidden="true" className="inline-block h-2.5 w-7 -skew-x-[35deg] bg-yellow" />
        </li>
      ))}
    </ul>
  )
}

export function Ticker({ open }: { open: boolean }) {
  const { event, registration, buses, sections } = site
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const loop = useRef<gsap.core.Tween | null>(null)
  const motion = useRef({ speed: 1, paused: false, hovered: false })
  const [paused, setPaused] = useState(false)

  const items = [
    formatDate(event.startsAt),
    `${formatTime(event.startsAt)} to ${formatTime(event.endsAt)}`,
    event.venue,
    `Fee ${formatFee(registration.fee)}`,
    open ? `Register by ${formatDeadline(registration.closesAt)}` : 'Registration closed',
    `Sections ${sections[0]} to ${sections.at(-1)}`,
    `University buses from ${buses.stops.length} pickup points`,
  ]

  const applySpeed = () => {
    const m = motion.current
    loop.current?.timeScale(m.paused || m.hovered ? 0 : m.speed)
  }

  // Scrolls on its own, speeds up with page scroll, then settles back.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        loop.current = gsap.to(track.current, { xPercent: -100 / COPIES, duration: 55, ease: 'none', repeat: -1 })
        ScrollTrigger.create({
          onUpdate: (self) => {
            const target = 1 + Math.min(Math.abs(self.getVelocity()) / 600, 4)
            gsap.to(motion.current, {
              speed: target,
              duration: 0.25,
              overwrite: true,
              onUpdate: applySpeed,
              onComplete: () => {
                gsap.to(motion.current, { speed: 1, duration: 1.4, ease: 'power2.out', onUpdate: applySpeed })
              },
            })
          },
        })
        return () => {
          loop.current = null
        }
      })
    },
    { scope: root },
  )

  const setHovered = (hovered: boolean) => {
    motion.current.hovered = hovered
    applySpeed()
  }

  const toggle = () => {
    motion.current.paused = !paused
    setPaused(!paused)
    applySpeed()
  }

  return (
    <section
      ref={root}
      aria-label="Key facts"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className="on-dark relative overflow-hidden bg-night font-display text-lg text-white [font-stretch:92%] md:text-xl"
    >
      <div ref={track} className="ticker-track flex w-max">
        {Array.from({ length: COPIES }, (_, i) => (
          <List key={i} items={items} hidden={i > 0} />
        ))}
      </div>
      <button
        type="button"
        aria-pressed={paused}
        onClick={toggle}
        className="ticker-toggle absolute inset-y-0 right-0 flex w-16 items-center justify-center border-l border-white/15 bg-night text-yellow transition-colors hover:text-white"
      >
        {paused ? <PlayIcon /> : <PauseIcon />}
        <span className="sr-only">Pause moving text</span>
      </button>
    </section>
  )
}
