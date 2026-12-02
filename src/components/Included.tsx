import { useRef } from 'react'
import { site } from '../data/site'
import type { KitItem } from '../data/types'
import { DESKTOP_MOTION, gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { cx } from '../lib/cx'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

const CARD = 'relative flex-none snap-start overflow-hidden rounded-[1.75rem] h-[22rem] sm:h-[26rem] lg:h-[min(50svh,34rem)]'

function KitCard({ item, index }: { item: KitItem; index: number }) {
  const wide = index === 0
  return (
    <figure className={cx(CARD, 'tile flex flex-col', wide ? 'w-[88vw] sm:w-[40rem] lg:w-[56rem]' : 'w-[72vw] sm:w-[22rem] lg:w-[26rem]', index % 2 ? 'bg-mist' : 'bg-sky')}>
      <Picture
        image={item.image}
        sizes={wide ? '(min-width: 64rem) 56rem, 88vw' : '(min-width: 64rem) 26rem, 72vw'}
        className="min-h-0 w-full flex-1 object-contain p-4"
      />
      <figcaption className="flex items-baseline justify-between gap-4 px-6 pb-5">
        <span className="font-display text-xl font-semibold [font-stretch:90%]">{item.name}</span>
        <span className="font-mono text-xs text-slate">{item.note ?? `0${index + 1}`}</span>
      </figcaption>
    </figure>
  )
}

const TONES = [
  'bg-butter text-ink md:col-span-6 lg:col-span-5 lg:row-span-2',
  'bg-blue text-white md:col-span-6 lg:col-span-7',
  'bg-periwinkle text-white md:col-span-3 lg:col-span-4',
  'bg-night text-white on-dark md:col-span-3 lg:col-span-3',
]

export function Included() {
  const { kit, included } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  const track = useRef<HTMLDivElement>(null)

  // Desktop: the kit slides sideways while the section is pinned. Created at once (not lazily)
  // because the pin adds page height, and anchor jumps need the final height.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(DESKTOP_MOTION, () => {
        const el = track.current
        if (!el) return
        const distance = () => el.scrollWidth - el.clientWidth
        const scrollTrigger = { trigger: '.kit-pin', start: 'top top', end: () => `+=${distance()}`, scrub: 1, invalidateOnRefresh: true }
        gsap.to(el, { x: () => -distance(), ease: 'none', scrollTrigger: { ...scrollTrigger, pin: true } })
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
    <section id="included" ref={root} aria-labelledby="included-title" className="card-top overflow-x-clip bg-lilac">
      <div className="kit-pin flex flex-col justify-center pt-24 pb-12 md:pt-32 lg:min-h-[100svh] lg:py-10">
        <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="included-title" kicker="ls ./kit">
            What's included
          </SectionHeading>
          <p className="lead max-w-sm text-slate">{kit.lead}</p>
        </div>

        <div
          ref={track}
          className="kit-track mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mt-14 md:gap-6 md:px-10 lg:snap-none lg:overflow-visible lg:px-[max(2.5rem,calc((100vw-82rem)/2+2.5rem))]"
        >
          {kit.items.map((item, i) => (
            <KitCard key={item.name} item={item} index={i} />
          ))}
          <div className={cx(CARD, 'flex w-[72vw] flex-col justify-between bg-yellow p-7 sm:w-[22rem] lg:w-[26rem]')}>
            <span className="font-mono text-xs">Also in the kit</span>
            <p className="font-display text-[2.125rem] leading-[0.95] font-bold [font-stretch:80%] md:text-5xl">{kit.extras}</p>
          </div>
        </div>

        <div className="shell mt-8 hidden lg:block">
          <div className="h-0.5 rounded-full bg-ink/10">
            <div className="kit-progress h-full origin-left rounded-full bg-ink" />
          </div>
        </div>
      </div>

      <div className="shell pb-24 md:pb-36">
        <div className="bento grid gap-4 md:grid-cols-6 md:gap-5 lg:grid-cols-12">
          {included.map((group, i) => (
            <article key={group.title} className={cx('bento-card flex min-h-64 flex-col justify-between gap-10 rounded-[1.75rem] p-7 md:p-9', TONES[i])}>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-[2.25rem] leading-none font-bold [font-stretch:82%] md:text-5xl">{group.title}</h3>
                <span className="font-mono text-xs">0{i + 1}</span>
              </div>
              <div>
                {group.highlight && (
                  <p className="serif mb-6 text-[2.5rem] leading-[1.02] md:text-6xl">{group.highlight}</p>
                )}
                <ul className="space-y-1.5 text-lg">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {group.title === 'Transport' && (
                  <a href="#venue" className="mt-5 inline-block font-semibold text-yellow underline underline-offset-4 hover:text-white">
                    See the pickup points
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
