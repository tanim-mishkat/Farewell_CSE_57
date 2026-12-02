import { site } from '../data/site'
import type { KitItem } from '../data/types'
import { cx } from '../lib/cx'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

function KitTile({ item, wide = false }: { item: KitItem; wide?: boolean }) {
  return (
    <figure className={cx('tile relative', wide ? 'col-span-3 aspect-[1400/743]' : 'aspect-[4/5]')}>
      <Picture
        image={item.image}
        sizes={wide ? '(min-width: 64rem) 46rem, 92vw' : '(min-width: 64rem) 15rem, 30vw'}
        className="size-full object-contain"
      />
      {item.note && (
        <figcaption className="absolute bottom-2 left-2 rounded-sm bg-paper/90 px-1.5 text-xs text-slate">
          {item.note}
        </figcaption>
      )}
    </figure>
  )
}

export function Included() {
  const { kit, included } = site
  const [first, ...rest] = kit.items

  return (
    <section id="included" aria-labelledby="included-title" className="border-t border-ink/10 py-20 md:py-28">
      <div className="shell">
        <SectionHeading id="included-title">What's included</SectionHeading>
        <p className="lead mt-4 text-slate">Your registration includes all of this.</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <h3 className="h3">Farewell kit</h3>
            <ul className="mt-4 space-y-2">
              {kit.items.map((item) => (
                <li key={item.name}>{item.name}</li>
              ))}
              <li>{kit.extras}</li>
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4 lg:col-span-8">
            <KitTile item={first} wide />
            {rest.map((item) => (
              <KitTile key={item.name} item={item} />
            ))}
          </div>
        </div>

        <dl className="mt-16 border-t border-ink/15 md:mt-20">
          {included.map((group) => (
            <div key={group.title} className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-12 md:py-8">
              <dt className="h3 md:col-span-4">{group.title}</dt>
              <dd className="md:col-span-8">
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
