import { useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { site } from '../data/site'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { srcSetOf } from '../lib/image'
import { onTabKey } from '../lib/interaction'
import { cx } from '../lib/cx'
import { ArrowIcon, ExternalIcon } from './icons'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

const SWIPE = 50
// The photo's real width: the shell content box (1.25rem, then 2.5rem side padding; 82rem max).
const SIZES = '(min-width: 82rem) 77rem, (min-width: 48rem) calc(100vw - 5rem), calc(100vw - 2.5rem)'
const ARROW = 'grid size-11 place-items-center rounded-full border border-ink/40 transition-colors hover:border-ink hover:bg-ink hover:text-white'

/** "Section C", "Sections A and B". */
const nameOf = (sections: readonly string[]) =>
  sections.length === 1 ? `Section ${sections[0]}` : `Sections ${sections.slice(0, -1).join(', ')} and ${sections.at(-1)}`

/** One group photo per section (or per pair that shares one), picked with letter tabs. Swipe the photo to move between sections. */
export function SectionPhotos() {
  const { lead, items } = site.sectionPhotos
  const [index, setIndex] = useState(0)
  // After the first pick, photos load eagerly: a lazy image fully clipped by the wipe never loads, so the wipe would wait for ever.
  const [picked, setPicked] = useState(false)
  const root = useRef<HTMLElement>(null)
  const startX = useRef<number | null>(null)
  const direction = useRef(1)
  const shown = useRef(index)
  const id = useId()
  const item = items[index]
  const largest = item.image.widths.at(-1)
  const near = useNearView(root)
  const select = (i: number) => {
    direction.current = Math.sign(i - index) || 1
    setPicked(true)
    setIndex(i)
  }
  const go = (step: number) => {
    direction.current = step
    setPicked(true)
    setIndex((i) => (i + step + items.length) % items.length)
  }

  // Once the section is near, fetch and decode the other photos one at a time, so a tap finds them ready.
  // Same srcset and sizes as the shown photo, so the browser picks the same file. Skipped when the reader saves data.
  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!near || saveData) return
    const images = [...new Map(items.map(({ image }) => [image.src, image])).values()]
    let live = true
    ;(async () => {
      for (const image of images) {
        if (!live) return
        const img = new Image()
        img.sizes = SIZES
        img.srcset = srcSetOf(image)
        await img.decode().catch(() => undefined)
      }
    })()
    return () => {
      live = false
    }
  }, [near, items])

  // On each change the letter and the photo travel in from the side the reader is moving towards.
  // The photo is a new node (keyed), so the last section's photo never shows under the new caption.
  // It stays clipped until decoded, then wipes in.
  useGSAP(
    () => {
      if (shown.current === index) return
      shown.current = index
      const dir = direction.current
      const mm = gsap.matchMedia()
      mm.add(MOTION, (ctx) => {
        const ease = 'expo.out'
        let live = true
        gsap.fromTo('.section-letter', { xPercent: dir * 25, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.9, ease })
        gsap.fromTo('.photo-caption', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: 0.1, ease })
        // Same units on both ends, or the clip does not interpolate.
        const hidden = dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)'
        gsap.set('.photo-wipe', { clipPath: hidden })
        const reveal = () =>
          live &&
          ctx.add(() => {
            gsap.fromTo('.photo-wipe', { clipPath: hidden }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease, clearProps: 'clipPath' })
            gsap.fromTo('.photo-wipe img', { scale: 1.06 }, { scale: 1, duration: 0.8, ease, clearProps: 'transform' })
          })
        const img = root.current?.querySelector<HTMLImageElement>('.photo-wipe img')
        if (img) img.decode().then(reveal, reveal)
        else reveal()
        return () => {
          live = false
        }
      })
    },
    { scope: root, dependencies: [index], revertOnUpdate: true },
  )

  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > SWIPE) go(dx < 0 ? 1 : -1)
  }

  return (
    <section id="gallery" ref={root} aria-labelledby="gallery-title" className="card-top isolate overflow-hidden bg-paper py-24 md:py-36">
      <span aria-hidden="true" className="section-letter pointer-events-none absolute top-12 right-[2vw] -z-10 text-[clamp(14rem,38vw,34rem)] select-none md:top-16">
        {item.sections.join('')}
      </span>
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="gallery-title" kicker="ls ./sections">
            Gallery
          </SectionHeading>
          <p className="lead max-w-sm text-slate">{lead}</p>
        </div>

        <div role="tablist" aria-label="Section" className="mt-12 grid grid-cols-5 gap-1.5 rounded-full bg-white p-1.5 md:mt-16 md:gap-2">
          {items.map((photo, i) => {
            const selected = i === index
            return (
              <button
                key={photo.sections.join()}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onTabKey(e, i, items.length, select)}
                className={cx(
                  'h-11 rounded-full font-display text-base font-semibold transition-colors duration-300 md:h-14 md:text-2xl',
                  selected ? 'bg-ink text-white' : 'text-ink/70 hover:bg-sky hover:text-ink',
                )}
              >
                <span className="sr-only">{photo.sections.length > 1 ? 'Sections ' : 'Section '}</span>
                {photo.sections.join(' & ')}
              </button>
            )
          })}
        </div>

        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${index}`} className="mt-4 md:mt-6">
          <figure
            className="relative touch-pan-y overflow-hidden rounded-[1.5rem] bg-night select-none md:rounded-[2rem]"
            onPointerDown={(e) => {
              startX.current = e.clientX
              e.currentTarget.setPointerCapture(e.pointerId)
            }}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (startX.current = null)}
          >
            <div key={item.sections.join()} className="photo-wipe">
              <Picture
                image={item.image}
                eager={picked}
                priority={false}
                sizes={SIZES}
                className="pointer-events-none block aspect-[3/2] w-full object-contain"
              />
            </div>
            <figcaption className="photo-caption absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-night/85 to-transparent p-4 pt-16 text-white md:p-7 md:pt-24">
              <span className="font-display text-2xl font-bold tracking-[-0.03em] md:text-4xl">{nameOf(item.sections)}</span>
              {item.note && <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs">{item.note}</span>}
            </figcaption>
          </figure>

          <div className="mt-4 flex items-center justify-between gap-4">
            <a
              href={`${item.image.src}-${largest}.webp`}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex items-center gap-2"
            >
              View full size
              <ExternalIcon />
            </a>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} className={ARROW}>
                <ArrowIcon className="rotate-180" />
                <span className="sr-only">Previous section</span>
              </button>
              <button type="button" onClick={() => go(1)} className={ARROW}>
                <ArrowIcon />
                <span className="sr-only">Next section</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
