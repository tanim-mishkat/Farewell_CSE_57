import { useRef } from 'react'
import { useGSAP, ScrollTrigger } from '../lib/gsap'
import { ArrowUpIcon } from './icons'

/** Round button, shown after the first screen. Lenis scrolls the #top link smoothly. */
export function BackToTop() {
  const link = useRef<HTMLAnchorElement>(null)

  // A range toggle would hide it at the very bottom (the range ends there), so compare the scroll position.
  // Also on refresh: a restored scroll position or a resize changes the answer without a scroll update.
  useGSAP(() => {
    const update = (self: ScrollTrigger) => {
      const el = link.current
      const show = self.scroll() > window.innerHeight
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
