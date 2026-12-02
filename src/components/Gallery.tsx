import { useRef } from 'react'
import { site } from '../data/site'
import type { Image } from '../data/types'
import { gsap, MOTION, ScrollTrigger, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { cx } from '../lib/cx'
import { Picture } from './Picture'

// Row heights in rem, phone and desktop. Used to pick image sizes.
const ROW = { base: 14, md: 22 }

function Row({ images, copy }: { images: readonly Image[]; copy: boolean }) {
  return (
    <div aria-hidden={copy || undefined} className={cx('flex flex-none gap-4 pr-4 md:gap-6 md:pr-6', copy && 'loop-copy')}>
      {images.map((image) => {
        const ratio = image.width / image.height
        return (
          <Picture
            key={image.src}
            image={image}
            sizes={`(min-width: 48rem) ${Math.round(ROW.md * ratio)}rem, ${Math.round(ROW.base * ratio)}rem`}
            className="h-56 w-auto max-w-none rounded-[1.25rem] md:h-[22rem]"
          />
        )
      })}
    </div>
  )
}

export function Gallery() {
  const { banners, posters } = site.gallery
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  const half = Math.ceil(posters.length / 2)
  const rows = [
    [banners[0], ...posters.slice(0, half)],
    [...posters.slice(half), banners[1]],
  ]

  // Two rows drift in opposite directions and speed up while the page scrolls.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const loops = gsap.utils.toArray<HTMLElement>('.loop-track').map((track, i) =>
          gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 70, ease: 'none', repeat: -1 }),
        )
        const speed = { v: 1 }
        const apply = () => loops.forEach((loop) => loop.timeScale(speed.v))
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            gsap.to(speed, {
              v: 1 + Math.min(Math.abs(self.getVelocity()) / 400, 6),
              duration: 0.25,
              overwrite: true,
              onUpdate: apply,
              onComplete: () => {
                gsap.to(speed, { v: 1, duration: 1.4, ease: 'power2.out', onUpdate: apply })
              },
            })
          },
        })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="gallery" ref={root} aria-labelledby="gallery-title" className="card-top overflow-hidden bg-sky py-24 md:py-36">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <p className="kicker" aria-hidden="true">
            ls ./posters
          </p>
          <h2 id="gallery-title" className="display-2 mt-5">
            The poster <span className="serif font-normal">wall</span>
          </h2>
        </div>
        <p className="lead max-w-sm text-slate">Posters from the farewell campaign.</p>
      </div>

      <div className="mt-14 space-y-4 md:mt-20 md:space-y-6">
        {rows.map((images, r) => (
          <div key={r} className="loop-row overflow-hidden">
            <div className="loop-track flex w-max">
              <Row images={images} copy={false} />
              <Row images={images} copy />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
