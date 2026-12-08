import { useRef } from 'react'
import { useGSAP, ScrollTrigger } from '../lib/gsap'
import { ArrowUpIcon } from './icons'

// Over these it would cover their Copy buttons.
const HIDE_OVER = ['#register', '#footer']

/** Round button, shown after the first screen. Hidden while Register or the footer is on screen. Lenis scrolls the #top link smoothly. */
export function BackToTop() {
  const link = useRef<HTMLAnchorElement>(null)

  // The zones are plain triggers; only their start and end are read. This component mounts last, so they are measured after the kit pin.
  // Also on refresh: a restored scroll position or a resize changes the answer without a scroll update.
  useGSAP(() => {
    const zones = HIDE_OVER.map((trigger) => ScrollTrigger.create({ trigger, start: 'top bottom', end: 'bottom top' }))
    const update = (self: ScrollTrigger) => {
      const el = link.current
      const y = self.scroll()
      const show = y > window.innerHeight && !zones.some((zone) => y >= zone.start && y <= zone.end)
      if (el) el.dataset.show = String(show)
    }
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: update, onRefresh: update })
  })

  return (
    <a
      ref={link}
      href="#top"
      aria-label="Back to top"
      data-show="false"
      onClick={() => document.getElementById('top')?.focus({ preventScroll: true })}
      className="to-top btn-yellow fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-12 place-items-center rounded-full border-[1.5px] md:right-6 md:bottom-6"
    >
      <ArrowUpIcon width={22} height={22} />
    </a>
  )
}
