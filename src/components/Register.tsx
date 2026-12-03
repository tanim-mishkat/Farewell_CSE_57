import { useRef } from 'react'
import { site } from '../data/site'
import { formatDate, formatDeadline, formatFee } from '../lib/format'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { ExternalIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { PaymentMethods } from './PaymentMethods'
import { ReferenceBuilder } from './ReferenceBuilder'
import { Rich } from './Rich'
import { SectionHeading } from './SectionHeading'

/** Link to the organisers' sheet of confirmed payments. */
function ConfirmedList() {
  const { confirmedListUrl, confirmedNote } = site.registration
  return (
    <div>
      <a href={confirmedListUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2">
        Check the confirmed list
        <ExternalIcon />
      </a>
      <p className="mt-1 text-sm text-white/75">
        <Rich text={confirmedNote} />
      </p>
    </div>
  )
}

export function Register({ open }: { open: boolean }) {
  const { fee, opensAt, closesAt, formUrl, steps } = site.registration
  const deadline = formatDeadline(closesAt)
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        if (!open) return
        gsap.from('.step-card', { y: 50, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.steps', start: 'top 85%', once: true } })
        gsap.from('.pay-panel', { y: 90, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.pay-panel', start: 'top 90%', once: true } })
      })
    },
    { scope: root, dependencies: [open, near], revertOnUpdate: true },
  )

  if (!open) {
    return (
      <section id="register" ref={root} aria-labelledby="register-title" className="card-top on-blue bg-blue py-24 text-white md:py-36">
        <div className="shell">
          <SectionHeading id="register-title" kicker="git status">
            Registration is closed
          </SectionHeading>
          <p className="lead mt-6">Payments ended on {deadline}.</p>
          <div className="mt-8">
            <ConfirmedList />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="register" ref={root} aria-labelledby="register-title" className="card-top on-blue relative isolate overflow-hidden bg-blue py-24 text-white md:py-36">
      <div aria-hidden="true" className="halftone absolute -top-20 -right-20 -z-10 h-[36rem] w-[36rem] text-white/10 [mask-image:radial-gradient(closest-side,black,transparent)]" />
      <div className="shell grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12">
        <div className="lg:col-span-5">
          <SectionHeading id="register-title" kicker="git checkout register">
            How to register
          </SectionHeading>
          <p className="lead mt-7 font-semibold">
            Pay {formatFee(fee)} by {deadline} (Bangladesh time).
          </p>
          <p className="mt-2 text-white/75">
            Payment window: {formatDate(opensAt, { year: false })} to {formatDate(closesAt)}.
          </p>

          <ol className="steps mt-10 space-y-3">
            {steps.map((step, i) => (
              <li key={step.title} className="step-card grid grid-cols-[3rem_1fr] gap-4 rounded-[1.5rem] bg-white/10 p-5 md:p-6">
                <span aria-hidden="true" className="font-display text-4xl leading-none font-bold tracking-[-0.04em] text-yellow">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="mt-1.5 text-white/85">
                    <Rich text={step.text} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="pay-panel on-light space-y-10 rounded-[2rem] bg-white p-6 text-ink sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <ReferenceBuilder />
          <PaymentMethods />
        </div>

        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:row-start-2 lg:self-start">
          <MagneticLink href={formUrl} target="_blank" rel="noopener noreferrer" className="btn btn-yellow min-h-16 w-full px-8 text-lg sm:w-auto">
            Open the registration form
            <ExternalIcon />
          </MagneticLink>
          <p className="mt-3 text-sm text-white/75">Opens Google Forms in a new tab. Submit it after you pay.</p>
          <div className="mt-8 border-t border-white/20 pt-6">
            <ConfirmedList />
          </div>
        </div>
      </div>
    </section>
  )
}
