import { useRef } from 'react'
import { site } from '../data/site'
import { gsap, MOTION, SplitText, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { Picture } from './Picture'
import { Rich } from './Rich'

export function About() {
  const { about, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        // Words darken as the opening line scrolls through the screen.
        const split = SplitText.create('.about-statement', {
          type: 'words',
          aria: 'none',
          onSplit: (self) =>
            gsap.fromTo(
              self.words,
              { color: 'rgba(22, 22, 74, 0.55)' },
              { color: 'rgba(22, 22, 74, 1)', stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.about-statement', start: 'top 80%', end: 'bottom 50%', scrub: true } },
            ),
        })
        gsap.from('.about-para', { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.about-copy', start: 'top 88%', once: true } })
        gsap.fromTo(
          '.about-sticker',
          { y: 60, rotate: -5 },
          { y: -60, rotate: 6, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
        return () => split.revert()
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="about" ref={root} aria-labelledby="about-title" className="card-top on-yellow overflow-clip bg-yellow pt-24 pb-14 md:py-36">
      <div className="shell grid items-center gap-16 lg:grid-cols-12 lg:gap-x-16">
        <div className="lg:col-span-8">
          <p className="kicker" aria-hidden="true">
            cd ./about
          </p>
          <h2 id="about-title" className="sr-only">
            About the farewell
          </h2>
          <p className="about-statement mt-7 font-display text-[clamp(2.125rem,1rem+3.6vw,4.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance [font-stretch:104%]">
            {about.statement}
          </p>
          <div className="about-copy mt-10 grid gap-6 border-t border-ink/20 pt-8 text-lg leading-relaxed text-ink/85 md:mt-14 md:grid-cols-2 md:gap-10 md:text-xl md:leading-relaxed">
            {about.paragraphs.map((text) => (
              <p key={text} className="about-para">
                <Rich text={text} />
              </p>
            ))}
          </div>
        </div>
        <div className="flex justify-center lg:col-span-4">
          <div className="about-sticker w-full max-w-[17rem] -rotate-3 rounded-[2rem] bg-white p-3 shadow-[0_24px_48px_-28px_rgba(22,22,74,0.4)] md:max-w-[20rem]">
            <Picture image={images.sticker} sizes="(min-width: 48rem) 20rem, 17rem" className="w-full rounded-[1.5rem]" />
          </div>
        </div>
      </div>
    </section>
  )
}
