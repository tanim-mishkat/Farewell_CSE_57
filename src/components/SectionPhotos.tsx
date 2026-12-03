import { useId, useRef, useState, type PointerEvent } from 'react'
import { site } from '../data/site'
import { onTabKey } from '../lib/interaction'
import { cx } from '../lib/cx'
import { ArrowIcon, ExternalIcon } from './icons'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

const SWIPE = 50

/** One group photo per section, picked with letter tabs. Swipe the photo to move between sections. */
export function SectionPhotos() {
  const { lead, items } = site.sectionPhotos
  const [index, setIndex] = useState(0)
  const startX = useRef<number | null>(null)
  const id = useId()
  const item = items[index]
  const largest = item.image.widths.at(-1)
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length)

  const onPointerUp = (e: PointerEvent) => {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > SWIPE) go(dx < 0 ? 1 : -1)
  }

  return (
    <section id="batch" aria-labelledby="batch-title" className="card-top bg-paper py-24 md:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="batch-title" kicker="ls ./sections">
            Section by <span className="serif font-normal">section</span>
          </SectionHeading>
          <p className="lead max-w-sm text-slate">{lead}</p>
        </div>

        <div role="tablist" aria-label="Section" className="mt-12 grid grid-cols-7 gap-1.5 rounded-full bg-white p-1.5 md:mt-16 md:gap-2">
          {items.map((photo, i) => {
            const selected = i === index
            return (
              <button
                key={photo.section}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(i)}
                onKeyDown={(e) => onTabKey(e, i, items.length, setIndex)}
                className={cx(
                  'h-11 rounded-full font-display text-lg font-semibold transition-colors duration-300 md:h-14 md:text-2xl',
                  selected ? 'bg-ink text-white' : 'text-ink/70 hover:bg-sky hover:text-ink',
                )}
              >
                <span className="sr-only">Section </span>
                {photo.section}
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
            <Picture
              key={item.section}
              image={item.image}
              sizes="(min-width: 82rem) 77rem, 100vw"
              className="photo-in pointer-events-none block aspect-[3/2] w-full object-cover"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-night/85 to-transparent p-4 pt-16 text-white md:p-7 md:pt-24">
              <span className="font-display text-2xl font-bold tracking-[-0.03em] md:text-4xl">Section {item.section}</span>
              {item.note && <span className="rounded-full bg-white/15 px-3 py-1 font-mono text-xs">{item.note}</span>}
            </figcaption>
          </figure>

          <div className="mt-4 flex items-center justify-between gap-4">
            <a
              href={`${item.image.src}-${largest}.webp`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-blue underline underline-offset-4 hover:text-ink"
            >
              View full size
              <ExternalIcon />
            </a>
            <div className="flex gap-2">
              <button type="button" onClick={() => go(-1)} className="grid size-11 place-items-center rounded-full border border-ink/20 transition-colors hover:border-ink hover:bg-white">
                <ArrowIcon className="rotate-180" />
                <span className="sr-only">Previous section</span>
              </button>
              <button type="button" onClick={() => go(1)} className="grid size-11 place-items-center rounded-full border border-ink/20 transition-colors hover:border-ink hover:bg-white">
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
