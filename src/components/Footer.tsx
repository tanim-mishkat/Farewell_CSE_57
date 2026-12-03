import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate } from '../lib/format'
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
  const { event, registration, crs, socials, department, credit, images } = site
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
      <div className="shell pt-28 pb-10 md:pt-40">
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
                    <th scope="row" className="w-12 py-3.5 font-display text-lg font-bold text-yellow">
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

        <div className="mt-20 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between md:gap-10">
          <Picture image={images.muLogo} sizes="(min-width: 48rem) 12rem, 9rem" className="h-10 w-auto self-start md:h-14" />
          <p className="text-sm text-white/70">{department}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-sm text-white/60">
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
          className="fill-white/[0.06] font-display text-[180px] font-extrabold tracking-[-0.04em]"
        >
          The Last Commit
        </text>
      </svg>
    </footer>
  )
}
