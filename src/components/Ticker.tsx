import { useRef, type PointerEvent } from 'react'
import { site } from '../data/site'
import { cx } from '../lib/cx'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'
import { SparkIcon } from './icons'

const COPIES = 3

function List({ hidden }: { hidden: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex flex-none items-center">
      {site.ticker.map((item, i) => (
        <li key={item} className="flex items-center gap-8 py-6 pl-8 md:gap-10 md:pl-10">
          <span className={cx('whitespace-nowrap', i % 2 ? 'serif text-[1.2em] text-white/85' : 'font-semibold tracking-[-0.02em]')}>{item}</span>
          <SparkIcon width={14} height={14} className="flex-none text-yellow" />
        </li>
      ))}
    </ul>
  )
}

/** A band of short lines under the hero. Loops forever, speeds up with page scroll, waits under a mouse and off screen. */
export function Ticker() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const loop = useRef<gsap.core.Tween | null>(null)
  const motion = useRef({ speed: 1, hovered: false, onScreen: false })

  const applySpeed = () => {
    const m = motion.current
    loop.current?.timeScale(m.hovered || !m.onScreen ? 0 : m.speed)
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        loop.current = gsap.to(track.current, { xPercent: -100 / COPIES, duration: 60, ease: 'none', repeat: -1 })
        applySpeed()
        const speedTo = gsap.quickTo(motion.current, 'speed', { duration: 0.3, ease: 'power2.out', onUpdate: applySpeed })
        const settle = gsap.delayedCall(0.15, () => speedTo(1)).pause()
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => {
            motion.current.onScreen = self.isActive
            applySpeed()
          },
          onUpdate: (self) => {
            speedTo(1 + Math.min(Math.abs(self.getVelocity()) / 600, 4))
            settle.restart(true)
          },
        })
        return () => {
          loop.current = null
        }
      })
    },
    { scope: root },
  )

  const setHovered = (e: PointerEvent, hovered: boolean) => {
    if (e.pointerType !== 'mouse') return
    motion.current.hovered = hovered
    applySpeed()
  }

  return (
    <section
      ref={root}
      aria-label="CSE 57 farewell"
      onPointerEnter={(e) => setHovered(e, true)}
      onPointerLeave={(e) => setHovered(e, false)}
      className="relative overflow-hidden border-y border-white/10 bg-night font-display text-xl text-white md:text-2xl"
    >
      <div ref={track} className="ticker-track flex w-max">
        {Array.from({ length: COPIES }, (_, i) => (
          <List key={i} hidden={i > 0} />
        ))}
      </div>
    </section>
  )
}
