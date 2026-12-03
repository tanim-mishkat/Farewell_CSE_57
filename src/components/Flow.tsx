import { useEffect, useRef, type ReactNode } from 'react'

/** Slow drifting colour wash behind a section. The section must be `relative isolate`. Runs only while on screen. */
export function Flow({ tone, children }: { tone: 'sky' | 'blue' | 'paper'; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver((entries) => {
      el.dataset.on = String(entries.at(-1)?.isIntersecting ?? false)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className={`flow flow-${tone}`} data-on="false">
      <i />
      <i />
      <i />
      {children}
    </div>
  )
}
