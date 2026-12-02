import { useRef, type ReactNode } from 'react'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { cx } from '../lib/cx'

interface Props {
  id: string
  /** Small terminal-style label above the title, e.g. "cd ./about". */
  kicker: string
  children: ReactNode
  className?: string
}

export function SectionHeading({ id, kicker, children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const near = useNearView(ref)


  // Lines rise into place the first time the heading scrolls in. The text is split only
  // then, and put back to plain text when the animation ends.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const root = ref.current
        const title = root?.querySelector('h2')
        const kickerEl = root?.querySelector('.kicker')
        if (!root || !title || !kickerEl) return
        gsap.set([title, kickerEl], { autoAlpha: 0 })
        gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 88%', once: true } }).add(() => {
          const split = SplitText.create(title, { type: 'lines', mask: 'lines', linesClass: 'rl' })
          gsap.set([title, kickerEl], { autoAlpha: 1 })
          gsap.from(kickerEl, { opacity: 0, x: -16, duration: 0.8, ease: 'power3.out' })
          gsap.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08, onComplete: () => split.revert() })
        })
      })
    },
    { scope: ref, dependencies: [near] },
  )

  return (
    <div ref={ref} className={cx('reveal-lines', className)}>
      <p className="kicker" aria-hidden="true">
        {kicker}
      </p>
      <h2 id={id} className="display-2 mt-5">
        {children}
      </h2>
    </div>
  )
}
