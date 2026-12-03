import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate, formatDeadline } from '../lib/format'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { isPlaceholder } from '../lib/placeholder'
import { CopyButton } from './CopyButton'
import { ExternalIcon, FacebookIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { Phone } from './Phone'
import { Picture } from './Picture'
import { Value } from './Value'

const heading = 'font-mono text-xs text-periwinkle-light'

export function Footer({ open }: { open: boolean }) {
  const { event, registration, crs, socials, credit, images } = site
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
        gsap.from('.footer-mark', { yPercent: 40, ease: 'none', scrollTrigger: { trigger: '.footer-mark', start: 'top bottom', end: 'bottom bottom', scrub: true } })
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <footer id="footer" ref={root} className="on-dark relative isolate overflow-hidden bg-night text-white">
      <Picture image={images.campus} sizes="80rem" className="ghost-art hidden md:block absolute top-24 right-[-12rem] -z-10 w-[80rem] max-w-none" />
      <div className="shell pt-28 pb-10 md:pt-40">
        <p className="kicker" aria-hidden="true">
          git push origin farewell
        </p>
        <p className="footer-title mt-7 font-display text-[clamp(3rem,1rem+8vw,9.5rem)] leading-[0.88] font-extrabold tracking-[-0.03em] [font-stretch:76%]">
          See you on <span className="serif font-normal whitespace-nowrap text-yellow">{formatDate(event.startsAt, { year: false })}</span>.
        </p>
        {open && (
          <MagneticLink href={registration.formUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow mt-12 min-h-16 px-8 text-lg">
            Open the registration form
            <ExternalIcon />
          </MagneticLink>
        )}

        <div className="mt-24 grid gap-14 md:grid-cols-12">
          <div className="space-y-10 md:col-span-4">
            <div>
              <h2 className={heading}>Register</h2>
              <p className="mt-3 text-white/80">{open ? `Pay by ${formatDeadline(registration.closesAt)}.` : 'Registration is closed.'}</p>
            </div>
            <div>
              <h2 className={heading}>Follow</h2>
              <ul className="mt-3 space-y-3">
                {socials.map((s) => (
                  <li key={s.label} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    {isPlaceholder(s.url) ? (
                      <>
                        <span className="inline-flex items-center gap-2">
                          <FacebookIcon />
                          {s.label}
                        </span>
                        <Value text={s.url} className="text-white/70" />
                      </>
                    ) : (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-yellow"
                      >
                        <FacebookIcon />
                        {s.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="contacts" className="md:col-span-7 md:col-start-6">
            <h2 className={heading}>Section CRs</h2>
            {open && <p className="mt-3 text-white/80">{registration.cashNote}</p>}
            <table className="mt-5 w-full text-left">
              <caption className="sr-only">Section CR names and phone numbers</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Section</th>
                  <th scope="col">Name</th>
                  <th scope="col">Phone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 border-y border-white/10">
                {crs.map((cr) => (
                  <tr key={cr.section}>
                    <th scope="row" className="w-12 py-3.5 font-display text-lg font-bold">
                      {cr.section}
                    </th>
                    <td className="py-3.5 pr-3">
                      <Value text={cr.name} />
                    </td>
                    <td className="py-3.5">
                      <span className="flex flex-wrap items-center justify-end gap-2">
                        <Phone number={cr.phone} />
                        <CopyButton value={cr.phone} label={`Section ${cr.section} CR phone`} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/60">
          <p>{credit}</p>
          <p className="font-mono">HEAD -&gt; main</p>
        </div>
      </div>
      <svg aria-hidden="true" viewBox="0 0 1000 150" className="footer-mark pointer-events-none -mb-[1vw] block w-full select-none">
        <text
          x="500"
          y="138"
          textAnchor="middle"
          textLength="980"
          lengthAdjust="spacingAndGlyphs"
          className="fill-white/[0.06] font-display text-[180px] font-extrabold [font-stretch:75%]"
        >
          The Last Commit
        </text>
      </svg>
    </footer>
  )
}
