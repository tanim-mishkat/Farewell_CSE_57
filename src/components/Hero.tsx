import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { cx } from '../lib/cx'
import { formatDate } from '../lib/format'
import { gsap, MOTION, prefersReducedMotion, SplitText, useGSAP } from '../lib/gsap'
import { Countdown } from './Countdown'
import { WaveField } from './fx/WaveField'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'

const Dot = () => <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-blue sm:block" />

/**
 * armed: set up the entry animation (the title is split and hidden). Until then the title is painted whole
 * under the intro's cover, so it counts as the first paint. ready: play it.
 */
export function Hero({ open, armed, ready }: { open: boolean; armed: boolean; ready: boolean }) {
  const { event, images } = site
  const root = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const readyRef = useRef(ready)
  // The shader starts once the entry has played, so it never competes with the rising letters.
  const [settled, setSettled] = useState(false)

  useGSAP(
    () => {
      if (!armed) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        // No word masks: a clipped inline-block sits on its bottom edge, so the line jumped when the split reverted.
        // Each letter is clipped instead, at a slot that stays put: the bottom inset moves with the letter (inset = y - 10%).
        const split = SplitText.create('.hero-title', { type: 'words,chars' })
        intro.current = gsap
          .timeline({ paused: true, onComplete: () => setSettled(true) })
          .fromTo(
            split.chars,
            { yPercent: 110, clipPath: 'inset(-40% -40% 100% -40%)' },
            {
              yPercent: 0,
              clipPath: 'inset(-40% -40% -10% -40%)',
              duration: 1.2,
              ease: 'expo.out',
              stagger: 0.035,
              onComplete: () => split.revert(),
            },
          )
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
    <section id="top" ref={root} tabIndex={-1} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-sky pt-28 text-ink outline-none md:pt-32">
      <WaveField
        colorA="#4b6dce"
        colorB="#014eb8"
        density={18}
        alpha={0.35}
        active={ready && (settled || prefersReducedMotion())}
        className="absolute inset-0 -z-10 size-full"
      />

      <div className="shell flex flex-col items-center text-center">
        <p className="hero-fade eyebrow flex items-center gap-3 text-blue">
          <span aria-hidden="true" className="h-px w-8 bg-blue" />
          {event.tagline}
          <span aria-hidden="true" className="h-px w-8 bg-blue" />
        </p>

        <h1
          id="hero-title"
          className="hero-title mt-7 font-display text-[clamp(4.25rem,min(1rem+16vw,21svh),13.5rem)] leading-[0.86] font-extrabold tracking-[-0.04em] [font-stretch:112%] md:mt-8"
        >
          <span className="block">
            The <span className="serif text-[1.08em] font-normal tracking-[-0.02em] text-periwinkle">Last</span>
          </span>{' '}
          <span className="mt-[0.06em] block">
            <span className="commit-chip">
              Commit
              <span aria-hidden="true" className="sweep-bar" />
            </span>
          </span>
        </h1>

        <p className="hero-fade mt-9 flex flex-col items-center gap-x-4 gap-y-1 text-lg font-medium text-ink/85 sm:flex-row sm:flex-wrap sm:justify-center md:mt-10 md:text-xl">
          <span>{formatDate(event.startsAt, { weekday: true })}</span>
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
              <span className="sm:hidden">Register</span>
              <span className="hidden sm:inline">How to register</span>
            </MagneticLink>
          )}
          {/* Alone once registration closes, so it becomes the filled main button. */}
          <MagneticLink href="#included" className={cx('btn w-full px-8 sm:w-auto', open ? 'btn-outline bg-sky [&:hover]:bg-ink' : 'btn-yellow')}>
            What's included
          </MagneticLink>
        </div>
      </div>

      {/* The blend sits on the image itself: a moving wrapper would isolate it and show the white paper.
          On phones the drawing rises behind the buttons (negative margin, under the content); from lg it starts just below them. */}
      <Picture
        image={images.campus}
        sizes={images.campus.sizes}
        className="hero-art pointer-events-none relative -z-[5] mx-auto -mt-20 block w-[150%] max-w-none -translate-x-[16.67%] mix-blend-multiply select-none sm:-mt-16 sm:w-full sm:max-w-[80rem] sm:translate-x-0 lg:-mt-10"
      />
    </section>
  )
}
