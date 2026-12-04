import { useRef, type ReactNode } from 'react'
import { useOnScreen } from '../hooks/useOnScreen'

/** Slow drifting colour wash behind a section. The section must be `relative isolate`. Runs only while on screen. */
export function Flow({ tone, children }: { tone: 'sky' | 'blue' | 'paper'; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useOnScreen(ref)

  return (
    <div ref={ref} aria-hidden="true" className={`flow flow-${tone}`} data-on="false">
      <i />
      <i />
      <i />
      {children}
    </div>
  )
}
