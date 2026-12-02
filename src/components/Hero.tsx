import { useEffect, useRef } from 'react'
import { site } from '../data/site'
import { formatDate, formatDeadline, formatTime } from '../lib/format'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { cx } from '../lib/cx'
import { Countdown } from './Countdown'
import { WaveField } from './fx/WaveField'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'

function Status({ open }: { open: boolean }) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-2xl border sm:rounded-full border-ink/15 bg-white/70 py-1.5 pr-4 pl-3 text-sm font-medium">
      <span aria-hidden="true" className={cx('size-2 rounded-full', open ? 'bg-green' : 'bg-slate')} />
      {open ? `Registration open until ${formatDeadline(site.registration.closesAt)}` : 'Registration is closed'}
    </p>
  )
}

export function Hero({ open, ready }: { open: boolean; ready: boolean }) {
  const { event, images } = site
  const root = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const readyRef = useRef(ready)

  useGSAP(
    () => {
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
        gsap.to('.hero-title', { yPercent: -25, ease: 'none', scrollTrigger: scroll })
        gsap.to('.hero-art', { yPercent: -12, ease: 'none', scrollTrigger: scroll })
        return () => {
          split.revert()
          intro.current = null
        }
      })
    },
    { scope: root },
  )

  useEffect(() => {
    readyRef.current = ready
    if (ready) intro.current?.play()
  }, [ready])

  return (
    <section
      id="top"
      ref={root}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#e2edff_0%,#eef3ff_48%,#fff5d1_100%)] pt-28 md:pt-36"
    >
      <WaveField colorA="#4b6dce" colorB="#014eb8" density={18} alpha={0.4} className="absolute inset-0 -z-10 size-full" />
      <div
        aria-hidden="true"
        className="halftone absolute top-0 right-0 -z-10 h-[30rem] w-[min(44rem,100%)] text-periwinkle/30 [mask-image:radial-gradient(closest-side,black,transparent)]"
      />

      <div className="shell">
        <div className="hero-fade flex flex-wrap items-center gap-x-5 gap-y-3">
          <Status open={open} />
          <p className="font-mono text-sm text-slate">
            <span aria-hidden="true">$ </span>
            {event.commitLine}
          </p>
        </div>

        <p className="hero-fade mt-10 font-display text-[clamp(1.375rem,1rem+1.5vw,2.25rem)] leading-tight font-semibold [font-stretch:90%] md:mt-14">
          {event.tagline}
        </p>
        <h1
          id="hero-title"
          className="hero-title mt-2 font-display text-[clamp(4.5rem,0.5rem+16vw,16rem)] leading-[0.84] font-extrabold tracking-[-0.035em] [font-stretch:75%]"
        >
          <span className="block">
            The <span className="serif text-[1.04em] font-normal text-blue">Last</span>
          </span>{' '}
          <span className="block">
            <span className="relative isolate inline-block">
              Commit
              <span aria-hidden="true" className="sweep-bar" />
            </span>
          </span>
        </h1>

        <div className="mt-12 grid items-end gap-x-10 gap-y-10 md:mt-16 lg:grid-cols-12">
          <ul className="hero-fade space-y-1 font-display text-xl [font-stretch:92%] md:text-2xl lg:col-span-4">
            <li className="font-bold">{formatDate(event.startsAt, { weekday: true })}</li>
            <li>
              {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
            </li>
            <li>
              {event.venue}, {event.city}
            </li>
          </ul>
          <div className="hero-fade lg:col-span-4">
            <Countdown />
          </div>
          <div className="hero-fade flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {open && (
              <MagneticLink href="#register" className="btn btn-primary">
                How to register
              </MagneticLink>
            )}
            <MagneticLink href="#included" className="btn btn-ghost">
              What's included
            </MagneticLink>
          </div>
        </div>
      </div>

      <Picture
        image={images.campus}
        sizes={images.campus.sizes}
        eager
        className="hero-art mt-14 ml-auto block w-full max-w-[80rem] mix-blend-multiply md:mt-8"
      />
    </section>
  )
}
