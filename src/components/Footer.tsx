import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate } from '../lib/format'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { isPlaceholder } from '../lib/placeholder'
import { Avatar } from './Avatar'
import { ArrowIcon, ExternalIcon, FacebookIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'
import { ShareButton } from './ShareButton'

const heading = 'font-mono text-xs text-periwinkle-light'

export function Footer({ open }: { open: boolean }) {
  const { event, registration, socials, department, copyright, credits, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        gsap.set('.footer-title', { autoAlpha: 0 })
        gsap.timeline({ scrollTrigger: { trigger: '.footer-title', start: 'top 88%', once: true } }).add(() => {
          const split = SplitText.create('.footer-title', { type: 'words', mask: 'words', wordsClass: 'word', aria: 'none' })
          gsap.set('.footer-title', { autoAlpha: 1 })
          gsap.from(split.words, { yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.06, onComplete: () => split.revert() })
        })
        gsap.from('.footer-mark', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.footer-mark', start: 'top bottom', end: 'bottom bottom', scrub: true } })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <footer id="footer" ref={root} className="on-dark relative isolate overflow-hidden bg-night text-white">
      <div className="shell pt-28 md:pt-40">
        <p className="kicker" aria-hidden="true">
          git push origin farewell
        </p>
        <p className="footer-title mt-7 font-display text-[clamp(3rem,1rem+7.4vw,9rem)] leading-[0.9] font-extrabold tracking-[-0.05em] [font-stretch:110%]">
          See you on <span className="serif font-normal whitespace-nowrap text-yellow">{formatDate(event.startsAt, { year: false })}</span>.
        </p>
        {open && (
          <MagneticLink href={registration.formUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow mt-12 min-h-16 px-8 text-lg">
            Open the registration form
            <ExternalIcon />
          </MagneticLink>
        )}

        <div className="mt-24 grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className={heading}>Follow for updates</h2>
            <ul className="mt-4 space-y-3">
              {socials
                .filter((s) => !isPlaceholder(s.url))
                .map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-2.5"
                  >
                    <FacebookIcon />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <h2 className={`${heading} mt-10`}>Tell your batchmates</h2>
            <p className="mt-4">
              <ShareButton />
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <h2 className={heading}>Section CRs</h2>
            {open && <p className="mt-4 text-white/80">{registration.cashNote}</p>}
            <p className="mt-4">
              <a href="/cr-information/" className="link inline-flex items-center gap-2">
                Find your section CR
                <ArrowIcon />
              </a>
            </p>
          </div>
        </div>

      </div>

      {/* The university logo is a faint backdrop behind the credits and the sign-off row. */}
      <div className="relative mt-20 md:mt-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[3vw] bottom-[max(2vw,1rem)] -z-10">
          <Picture image={{ ...images.muLogo, alt: '' }} sizes="94vw" className="footer-mark block h-auto w-full opacity-[0.09]" />
        </div>

        <div className="shell">
          <h2 className={`${heading} border-t border-white/10 pt-14 md:pt-16`}>{credits.title}</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {credits.people.map((person) => (
              <li key={person.name}>
                <a
                  href={person.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/12 bg-night/60 p-4 transition-colors duration-200 hover:border-yellow"
                >
                  <Avatar name={person.name} className="size-12 shrink-0 bg-yellow text-base text-ink" />
                  <span className="min-w-0">
                    <span className="block font-display text-lg leading-tight font-semibold group-hover:underline">{person.name}</span>
                    <span className="mt-1 flex items-center gap-1.5 font-mono text-xs text-periwinkle-light">
                      <FacebookIcon width={14} height={14} />
                      Facebook profile
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-[clamp(6rem,14vw,14rem)] flex flex-col gap-4 pt-8 pb-[calc(5rem+env(safe-area-inset-bottom))] md:flex-row md:items-center md:gap-8 md:pb-[5.5rem]">
            <div className="flex items-center gap-4">
              <Picture image={{ ...images.logoWhite, alt: '' }} sizes="120px" className="h-7 w-auto md:h-8" />
              <p>{copyright}</p>
            </div>
            <p className="text-sm text-white/70 md:flex-1 md:text-right">{department}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
