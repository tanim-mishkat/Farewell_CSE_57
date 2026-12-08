import { useRef, type PointerEvent } from 'react'
import { site } from '../data/site'
import type { Image } from '../data/types'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { cx } from '../lib/cx'
import { Picture } from './Picture'

// Row heights in rem, phone and desktop. Used to pick image sizes.
const ROW = { base: 14, md: 22 }

function Row({ images, copy, eager }: { images: readonly Image[]; copy: boolean; eager: boolean }) {
  return (
    <div aria-hidden={copy || undefined} className={cx('flex flex-none gap-4 pr-4 md:gap-6 md:pr-6', copy && 'loop-copy')}>
      {images.map((image) => {
        const ratio = image.width / image.height
        return (
          <Picture
            key={image.src}
            image={image}
            eager={eager}
            priority={false}
            sizes={`(min-width: 48rem) ${Math.round(ROW.md * ratio)}rem, ${Math.round(ROW.base * ratio)}rem`}
            className="h-56 w-auto max-w-none rounded-[1.25rem] md:h-[22rem]"
          />
        )
      })}
    </div>
  )
}

export function Gallery() {
  const { banners, posters, lead } = site.gallery
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)
  const loops = useRef<gsap.core.Tween[]>([])
  const motion = useRef({ speed: 1, hovered: false, onScreen: false })
  const half = Math.ceil(posters.length / 2)
  const rows = [
    [banners[0], ...posters.slice(0, half)],
    [...posters.slice(half), banners[1]],
  ]

  const applySpeed = () => {
    const m = motion.current
    const speed = m.hovered || !m.onScreen ? 0 : m.speed
    loops.current.forEach((loop) => loop.timeScale(speed))
  }

  // Two rows drift in opposite directions forever, speed up while the page scrolls,
  // and wait under a mouse or while off screen.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        loops.current = gsap.utils
          .toArray<HTMLElement>('.loop-track')
          .map((track, i) => gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 70, ease: 'none', repeat: -1 }))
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
            speedTo(1 + Math.min(Math.abs(self.getVelocity()) / 400, 6))
            settle.restart(true)
          },
        })
        return () => {
          loops.current = []
        }
      })
    },
    { scope: root, dependencies: [near] },
  )

  const setHovered = (e: PointerEvent, hovered: boolean) => {
    if (e.pointerType !== 'mouse') return
    motion.current.hovered = hovered
    applySpeed()
  }

  return (
    <section id="posters" ref={root} aria-labelledby="posters-title" className="on-dark overflow-hidden bg-night py-24 text-white md:py-36">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="kicker" aria-hidden="true">
            ls ./posters
          </p>
          <h2 id="posters-title" className="display-2 mt-5">
            The poster <span className="serif font-normal">wall</span>
          </h2>
        </div>
        <p className="lead max-w-sm text-white/70">{lead}</p>
      </div>

      <div
        className="mt-14 space-y-4 md:mt-20 md:space-y-6"
        onPointerEnter={(e) => setHovered(e, true)}
        onPointerLeave={(e) => setHovered(e, false)}
      >
        {rows.map((images, r) => (
          <div key={r} className="loop-row overflow-hidden">
            <div className="loop-track flex w-max">
              {/* Rows clip their images, and lazy images outside the clip never load: fetch them once the section is near. */}
              <Row images={images} copy={false} eager={near} />
              <Row images={images} copy eager={near} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
