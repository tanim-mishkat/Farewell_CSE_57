import { useEffect, type RefObject } from 'react'

/** Sets data-on="true" on the element while it is on screen, so CSS can pause motion off screen. No re-render. */
export function useOnScreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver((entries) => {
      el.dataset.on = String(entries.at(-1)?.isIntersecting ?? false)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
}
