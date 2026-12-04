import { useEffect } from 'react'
import Lenis from 'lenis'

/** Drives Lenis from another frame loop and returns a cleanup. The home page passes `gsapScrollClock`. */
export type ScrollClock = (lenis: Lenis) => () => void

/**
 * Smooth wheel scrolling (Lenis) for every page. Off under reduced motion.
 * Without a clock, Lenis runs its own frame loop, so pages without GSAP (the card page) stay light.
 */
export function useSmoothScroll(enabled = true, clock?: ScrollClock) {
  useEffect(() => {
    if (!enabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: true, autoRaf: !clock })
    const stop = clock?.(lenis)
    return () => {
      stop?.()
      lenis.destroy()
    }
  }, [enabled, clock])
}
