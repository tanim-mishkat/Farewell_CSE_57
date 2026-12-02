import { site } from '../data/site'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell grid items-center gap-10 py-20 md:py-28 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <SectionHeading id="about-title">About</SectionHeading>
        <div className="mt-6 space-y-2 font-display text-[clamp(1.375rem,1rem+1.5vw,2.125rem)] leading-snug font-medium [font-stretch:104%]">
          {site.about.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
      <Picture
        image={site.images.sticker}
        sizes="(min-width: 64rem) 22rem, 70vw"
        className="w-full max-w-[22rem] justify-self-center lg:col-span-4 lg:col-start-9 lg:justify-self-end"
      />
    </section>
  )
}
