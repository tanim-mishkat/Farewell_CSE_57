import { useRef } from 'react'
import { site } from '../data/site'
import { gsap, MOTION, useGSAP } from '../lib/gsap'
import { useNearView } from '../hooks/useNearView'
import { cx } from '../lib/cx'
import { Picture } from './Picture'

const decimalsOf = (n: number) => (Number.isInteger(n) ? 0 : 1)

/** 1750 -> "1,750", 8.5 -> "8.5". The count-up keeps the final number of decimals. */
const formatCount = (n: number, decimals = decimalsOf(n)) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

export function Numbers() {
  const { numbers, images } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)

  // Numbers count up once they scroll into view.
  useGSAP(
    () => {
      if (!near) return
      const mm = gsap.matchMedia()
      mm.add(MOTION, () => {
        const counters = gsap.utils.toArray<HTMLElement>('[data-count]')
        counters.forEach((el) => {
          const end = Number(el.dataset.count)
          const decimals = decimalsOf(end)
          const n = { v: 0 }
          el.textContent = formatCount(0, decimals)
          gsap.to(n, {
            v: end,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = formatCount(n.v, decimals)
            },
          })
        })
        return () => counters.forEach((el) => (el.textContent = formatCount(Number(el.dataset.count))))
      })
    },
    { scope: root, dependencies: [near] },
  )

  return (
    <section id="numbers" ref={root} aria-label="The farewell in numbers" className="on-dark relative isolate overflow-hidden bg-night py-24 text-white md:py-32">
      <Picture image={images.campus} sizes="80rem" className="ghost-art hidden md:block absolute right-0 bottom-0 -z-10 w-[80rem] max-w-none" />
      <dl className="shell grid grid-cols-2 gap-y-14 lg:grid-cols-4">
        {numbers.map((item, i) => (
          <div key={item.label} className="border-l border-white/15 pl-5 md:pl-8">
            <dt className="font-mono text-xs text-periwinkle-light">{item.label}</dt>
            <dd>
              <span className="sr-only">{formatCount(item.value)}</span>
              <span
                aria-hidden="true"
                data-count={item.value}
                className={cx('mt-2 block font-display text-[clamp(3.5rem,1.5rem+6vw,7.5rem)] leading-none font-extrabold tabular-nums [font-stretch:75%]', i === 0 && 'text-yellow')}
              >
                {formatCount(item.value)}
              </span>
              <span className="mt-3 block text-sm text-white/65">{item.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
