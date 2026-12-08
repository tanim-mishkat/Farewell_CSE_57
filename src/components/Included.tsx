import { useRef, type ReactNode } from 'react'
import { site } from '../data/site'
import type { KitItem } from '../data/types'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { useOnScreen } from '../hooks/useOnScreen'
import { cx } from '../lib/cx'
import { ArrowIcon, BusIcon, CameraIcon, MusicIcon, UtensilsIcon } from './icons'
import { BusArt, CakeArt, ConfettiArt, PhotoArt, TreatsArt } from './IncludedArt'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

// The right margin (not a gap) keeps the spacing even; the last card drops it for the track padding.
const CARD =
  'relative mr-4 flex-none snap-start overflow-hidden rounded-[1.75rem] last:mr-0 md:mr-6 h-[clamp(15rem,60svh,30rem)] lg:h-[min(50svh,34rem)]'

function KitCard({ item, index }: { item: KitItem; index: number }) {
  const wide = index === 0
  return (
    <figure className={cx(CARD, 'tile flex flex-col', wide ? 'w-[86vw] sm:w-[40rem] lg:w-[56rem]' : 'w-[70vw] sm:w-[22rem] lg:w-[26rem]')}>
      <Picture
        image={item.image}
        sizes={wide ? '(min-width: 64rem) 56rem, 86vw' : '(min-width: 64rem) 26rem, 70vw'}
        className="pointer-events-none min-h-0 w-full flex-1 object-contain p-4"
      />
      <figcaption className="flex items-baseline justify-between gap-4 px-6 pb-5">
        <span className="font-display text-xl font-semibold tracking-[-0.02em]">{item.name}</span>
        {item.note && <span className="font-mono text-xs text-slate">{item.note}</span>}
      </figcaption>
    </figure>
  )
}

// Matched by title, like the Transport link below.
const ICONS: Record<string, typeof BusIcon> = { Food: UtensilsIcon, Celebration: MusicIcon, Photography: CameraIcon, Transport: BusIcon }

// A drawing or photo for each card, matched by title too.
const ART: Record<string, (p: { className?: string }) => ReactNode> = {
  Food: CakeArt,
  Celebration: ConfettiArt,
  Photography: PhotoArt,
  Transport: BusArt,
}
const ART_CLASS: Record<string, string> = {
  Food: 'h-44 w-full md:h-52 lg:h-auto lg:min-h-0 lg:flex-1',
  Celebration: 'h-36 w-full md:h-40',
  Photography: 'aspect-[3/2] w-full rounded-2xl border-[1.5px] border-ink object-cover',
  Transport: 'h-36 w-full object-contain md:h-40',
}

const TONES = [
  'bg-night text-white on-dark md:col-span-6 lg:col-span-4 lg:row-span-2',
  'bg-blue text-white on-dark md:col-span-6 lg:col-span-8',
  'bg-yellow text-ink on-yellow md:col-span-3 lg:col-span-4',
  'bg-white text-ink md:col-span-3 lg:col-span-4',
]

export function Included() {
  const { kit, included } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useOnScreen(root)

  // The kit slides sideways while pinned: the whole block on desktop, just the row on smaller screens
  // (the heading and the row do not fit one phone screen). Created at once (not lazily) because the pin
  // adds page height, and anchor jumps need the final height. Reduced motion scrolls by hand instead.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 64rem)', motion: MOTION }, (ctx) => {
        const { desktop, motion } = ctx.conditions ?? {}
        const el = track.current
        const frame = viewport.current
        if (!motion || !el || !frame) return
        const distance = () => el.scrollWidth - frame.clientWidth
        const scrollTrigger = {
          trigger: desktop ? '.kit-pin' : '.kit-stage',
          start: desktop ? 'top top' : 'center center',
          end: () => `+=${distance()}`,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        }
        // pinSpacing must be explicit: ScrollTrigger turns it off when the pinned element's parent is a flex box.
        gsap.to(el, { x: () => -distance(), ease: 'none', scrollTrigger: { ...scrollTrigger, pin: true, pinSpacing: true } })
        gsap.fromTo('.kit-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger })
      })
    },
    { scope: root },
  )

  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.from('.bento-card', {
          y: 70,
          opacity: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.bento', start: 'top 82%', once: true },
        })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="included" ref={root} aria-labelledby="included-title" className="card-top overflow-x-clip bg-paper">
      <div className="kit-pin flex flex-col justify-center pt-24 pb-12 md:pt-32 lg:min-h-[100svh] lg:py-10">
        <div className="shell mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mb-14">
          <SectionHeading id="included-title" kicker="ls ./kit">
            What's included
          </SectionHeading>
          <p className="lead max-w-sm text-slate">{kit.lead}</p>
        </div>

        <div className="kit-stage">
          <div ref={viewport} className="kit-viewport">
            <div ref={track} className="kit-track flex w-max py-4 lg:pt-0">
              {kit.items.map((item, i) => (
                <KitCard key={item.name} item={item} index={i} />
              ))}
              <div className={cx(CARD, 'flex w-[70vw] flex-col justify-between gap-4 bg-yellow p-7 sm:w-[22rem] lg:w-[26rem]')}>
                <span className="font-mono text-xs">Also in the kit</span>
                <TreatsArt className="min-h-0 w-full flex-1" />
                <p className="font-display text-[1.875rem] leading-[0.98] font-bold tracking-[-0.035em] md:text-4xl">{kit.extras}</p>
              </div>
            </div>
          </div>

          <div className="shell mt-6 motion-reduce:hidden lg:mt-8">
            <div className="h-0.5 rounded-full bg-ink/10">
              <div className="kit-progress h-full origin-left rounded-full bg-ink" />
            </div>
          </div>
        </div>
      </div>

      <div className="shell pb-24 md:pb-36">
        <div className="bento grid gap-4 md:grid-cols-6 md:gap-5 lg:grid-cols-12">
          {included.map((group, i) => {
            const Icon = ICONS[group.title]
            const Art = ART[group.title]
            return (
              <article key={group.title} className={cx('bento-card @container flex min-h-64 min-w-0 flex-col justify-between gap-7 rounded-[1.75rem] p-7 md:p-9', TONES[i])}>
                <div className="flex items-center justify-between gap-4">
                  {Icon && (
                    <span className="grid size-11 flex-none place-items-center rounded-full border-[1.5px] border-current/30">
                      <Icon width={20} height={20} />
                    </span>
                  )}
                </div>
                {Art && <Art className={ART_CLASS[group.title]} />}
                <div>
                  <h3 className="font-display text-[clamp(1.5rem,14cqi,3rem)] leading-none font-bold tracking-[-0.04em] [font-stretch:106%]">{group.title}</h3>
                  {group.highlight && <p className="serif mt-5 text-[clamp(1.875rem,14cqi,3.75rem)] leading-[1.02]">{group.highlight}</p>}
                  <ul className={cx('space-y-1.5 text-lg', group.highlight ? 'mt-6' : 'mt-5')}>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {group.title === 'Transport' && (
                    <a href="#venue" className="link mt-2.5 inline-flex items-center gap-2">
                      See the bus routes
                      <ArrowIcon />
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
