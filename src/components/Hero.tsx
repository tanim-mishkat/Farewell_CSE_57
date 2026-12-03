import { useEffect, useRef } from 'react'
import { site } from '../data/site'
import { formatDate, formatTime } from '../lib/format'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { Countdown } from './Countdown'
import { WaveField } from './fx/WaveField'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'

const Dot = () => <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-yellow sm:block" />

/**
 * armed: set up the entry animation (the title is split and hidden). Until then the title is painted whole
 * under the intro's cover, so it counts as the first paint. ready: play it.
 */
export function Hero({ open, armed, ready }: { open: boolean; armed: boolean; ready: boolean }) {
  const { event, images } = site
  const root = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const readyRef = useRef(ready)

  useGSAP(
    () => {
      if (!armed) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const split = SplitText.create('.hero-title', { type: 'words,chars', mask: 'words', wordsClass: 'hw', charsClass: 'hc' })
        intro.current = gsap
          .timeline({ paused: true })
          .from(split.chars, { yPercent: 120, duration: 1.2, ease: 'expo.out', stagger: 0.035, onComplete: () => split.revert() })
          .from('.sweep-bar', { scaleX: 0, duration: 1, ease: 'expo.inOut' }, '-=0.8')
          .from('.hero-fade', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, '<-0.4')
          .from('.hero-art', { y: 90, opacity: 0, duration: 1.6, ease: 'expo.out' }, '<0.1')
        if (readyRef.current) intro.current.play()
        const scroll = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hero-title', { yPercent: -18, ease: 'none', scrollTrigger: scroll })
        gsap.to('.hero-art', { yPercent: -12, ease: 'none', scrollTrigger: scroll })
        return () => {
          split.revert()
          intro.current = null
        }
      })
    },
    { scope: root, dependencies: [armed], revertOnUpdate: true },
  )

  useEffect(() => {
    readyRef.current = ready
    if (ready) intro.current?.play()
  }, [ready])

  return (
    <section id="top" ref={root} aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-night pt-28 text-white md:pt-32">
      <WaveField colorA="#4b6dce" colorB="#a9b9f2" density={16} alpha={0.22} active={ready} className="absolute inset-0 -z-10 size-full" />

      <div className="shell flex flex-col items-center text-center">
        <p className="hero-fade eyebrow flex items-center gap-3 text-periwinkle-light">
          <span aria-hidden="true" className="h-px w-8 bg-yellow" />
          {event.tagline}
          <span aria-hidden="true" className="h-px w-8 bg-yellow" />
        </p>

        <h1
          id="hero-title"
          className="hero-title mt-7 font-display text-[clamp(4.25rem,min(1rem+16vw,21svh),13.5rem)] leading-[0.86] font-extrabold tracking-[-0.04em] [font-stretch:112%] md:mt-8"
        >
          <span className="block">
            The <span className="serif text-[1.08em] font-normal tracking-[-0.02em] text-periwinkle-light">Last</span>
          </span>{' '}
          <span className="mt-[0.06em] block">
            <span className="commit-chip">
              Commit
              <span aria-hidden="true" className="sweep-bar" />
            </span>
          </span>
        </h1>

        <p className="hero-fade mt-9 flex flex-col items-center gap-x-4 gap-y-1 text-lg font-medium text-white/90 sm:flex-row sm:flex-wrap sm:justify-center md:mt-10 md:text-xl">
          <span>{formatDate(event.startsAt, { weekday: true })}</span>
          <Dot />
          <span>
            {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
          </span>
          <Dot />
          <span>
            {event.venue}, {event.city}
          </span>
        </p>

        <div className="hero-fade mt-9 md:mt-10">
          <Countdown />
        </div>

        <div className="hero-fade mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row md:mt-10">
          {open && (
            <MagneticLink href="#register" className="btn btn-yellow w-full px-8 sm:w-auto">
              How to register
            </MagneticLink>
          )}
          <MagneticLink href="#included" className="btn btn-light w-full px-8 sm:w-auto">
            What's included
          </MagneticLink>
        </div>
      </div>

      <Picture
        image={images.campus}
        sizes={images.campus.sizes}
        className="hero-art ghost-art is-strong mx-auto mt-14 block w-full max-w-[80rem] md:mt-16"
      />
    </section>
  )
}
