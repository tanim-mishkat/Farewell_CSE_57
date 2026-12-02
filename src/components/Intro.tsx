import { useRef } from 'react'
import { site } from '../data/site'
import { gsap, useGSAP } from '../lib/gsap'

/** A short "git commit" intro, shown once per visit. */
export function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { sections } = site

  useGSAP(
    () => {
      gsap
        .timeline({ onComplete: onDone })
        .from('.intro-line', { opacity: 0, y: 10, duration: 0.3, ease: 'power2.out', stagger: 0.14 })
        .from('.intro-bar', { scaleX: 0, duration: 0.5, ease: 'power3.inOut' }, '<0.1')
        .from('.intro-title', { yPercent: 110, duration: 0.7, ease: 'expo.out' }, '<0.1')
        .call(onReveal, [], '+=0.1')
        .to(ref.current, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' })
    },
    { scope: ref },
  )

  return (
    <div ref={ref} aria-hidden="true" className="fixed inset-0 z-[80] flex flex-col justify-between bg-night p-6 text-white md:p-12">
      <div className="space-y-1.5 font-mono text-sm text-periwinkle-light md:text-base">
        <p className="intro-line">$ git add batch-57</p>
        <p className="intro-line">$ git commit -m "the last commit"</p>
        <p className="intro-line text-yellow">
          [main 57] 1 farewell, {sections.length} sections, 1 day
        </p>
        <div className="intro-bar mt-5 h-px w-56 origin-left bg-yellow" />
      </div>
      <div className="overflow-hidden">
        <p className="intro-title font-display text-[clamp(3rem,1rem+10vw,11rem)] leading-[0.9] font-extrabold [font-stretch:75%]">
          The <span className="serif">Last</span> Commit
        </p>
      </div>
    </div>
  )
}
