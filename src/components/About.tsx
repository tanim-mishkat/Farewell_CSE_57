import { useRef } from 'react'
import { site } from '../data/site'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { Picture } from './Picture'

export function About() {
  const { about, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)


  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        // Words light up as the paragraph scrolls through the screen.
        const split = SplitText.create('.about-statement', {
          type: 'words',
          aria: 'none',
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { color: '#55566c' },
              { color: '#16164a', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 55%', scrub: true } },
            ),
        })
        gsap.fromTo(
          '.about-sticker',
          { y: 70, rotate: -9 },
          { y: -70, rotate: 5, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
        gsap.from('.about-fact', {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: '.about-facts', start: 'top 88%', once: true },
        })
        return () => split.revert()
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="card-top overflow-hidden bg-butter py-24 md:py-36">
      <div className="shell grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="kicker" aria-hidden="true">
            cd ./about
          </p>
          <h2 id="about-title" className="sr-only">
            About the farewell
          </h2>
          <p className="about-statement mt-7 font-display text-[clamp(1.875rem,1rem+3vw,4rem)] leading-[1.04] font-semibold tracking-[-0.025em] [font-stretch:86%]">
            {about.statement.join(' ')}
          </p>
        </div>
        <div className="flex justify-center lg:col-span-4">
          <Picture image={images.sticker} sizes="(min-width: 64rem) 22rem, 70vw" className="about-sticker w-full max-w-[22rem] mix-blend-multiply" />
        </div>
      </div>

      <dl className="about-facts shell mt-16 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {about.facts.map((fact) => (
          <div key={fact.label} className="about-fact border-t-2 border-ink pt-5">
            <dt className="font-mono text-xs text-slate">{fact.label}</dt>
            <dd className="mt-2 font-display text-xl leading-snug font-semibold [font-stretch:92%] md:text-2xl">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
