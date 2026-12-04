import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate } from '../lib/format'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { isPlaceholder } from '../lib/placeholder'
import { CopyButton } from './CopyButton'
import { CameraIcon, ExternalIcon, FacebookIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { Phone } from './Phone'
import { Picture } from './Picture'
import { ShareButton } from './ShareButton'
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
            <ul className="mt-4 space-y-3">
              <li>
                <ShareButton />
              </li>
              <li>
                <a href="/card/" className="link inline-flex items-center gap-2.5">
                  <CameraIcon />
                  Make your photo card
                </a>
              </li>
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

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 md:mt-28 md:flex-row md:items-center md:gap-8">
          <div className="flex items-center gap-4">
            <Picture image={{ ...images.logoWhite, alt: '' }} sizes="120px" className="h-7 w-auto md:h-8" />
            <p>{credit}</p>
          </div>
          <p className="text-sm text-white/70 md:flex-1 md:text-center">{department}</p>
          <p className="font-mono text-sm text-periwinkle-light">HEAD -&gt; main</p>
        </div>
      </div>

      {/* Room below the logo for the back-to-top button (bottom 1rem / 1.5rem, 3rem tall). */}
      <div className="px-[3vw] pt-[max(5vw,2.5rem)] pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-[5.5rem]">
        <Picture image={images.muLogo} sizes="94vw" className="footer-mark block h-auto w-full" />
      </div>
    </footer>
  )
}
