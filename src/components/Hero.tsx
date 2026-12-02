import type { CSSProperties } from 'react'
import { site } from '../data/site'
import { formatDate, formatTime } from '../lib/format'
import { cx } from '../lib/cx'
import { Countdown } from './Countdown'
import { Picture } from './Picture'

// "The Last Commit" is set on two lines: "The Last" / "Commit".
function HeroTitle({ text }: { text: string }) {
  const words = text.split(' ')
  const lines = [words.slice(0, -1), words.slice(-1)]
  let index = 0

  return (
    <h1 id="hero-title" className="hero-title">
      {lines.map((line, l) => (
        <span key={l} className="block">
          {line.map((word, w) => {
            const i = index++
            const last = i === words.length - 1
            return (
              <span key={word}>
                {w > 0 && ' '}
                <span className="word-mask">
                  <span className={cx('word', last && 'sweep')} style={{ '--i': i } as CSSProperties}>
                    {word}
                  </span>
                </span>
              </span>
            )
          })}
          {l === 0 && ' '}
        </span>
      ))}
    </h1>
  )
}

export function Hero({ open }: { open: boolean }) {
  const { event, images } = site

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden">
      <div className="shell pt-10 md:pt-16">
        <p className="font-mono text-sm text-slate">
          <span aria-hidden="true">$ </span>
          {event.commitLine}
        </p>
        <p className="mt-6 font-display text-[clamp(1.375rem,1rem+1.6vw,2.25rem)] leading-tight font-semibold [font-stretch:108%]">
          {event.tagline}
        </p>

        <div className="relative mt-3">
          <HeroTitle text={event.name} />
          <ul className="mt-8 space-y-1 font-display text-lg [font-stretch:104%] md:text-xl lg:absolute lg:right-0 lg:bottom-[0.35rem] lg:mt-0 lg:max-w-[20rem]">
            <li className="font-bold">{formatDate(event.startsAt, { weekday: true })}</li>
            <li>
              {formatTime(event.startsAt)} to {formatTime(event.endsAt)}
            </li>
            <li>
              {event.venue}, {event.city}
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-8 md:mt-14">
          <Countdown />
          <div className="flex flex-wrap gap-3">
            {open && (
              <a href="#register" className="btn btn-primary">
                How to register
              </a>
            )}
            <a href="#included" className="btn btn-secondary">
              What's included
            </a>
          </div>
        </div>
      </div>

      <Picture
        image={images.campus}
        sizes="(min-width: 76rem) 70rem, 100vw" // also in vite.config.ts (preload)
        eager
        className="mt-10 ml-auto block w-full max-w-[70rem] md:mt-14"
      />
    </section>
  )
}
