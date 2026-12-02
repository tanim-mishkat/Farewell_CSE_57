import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'
import { Value } from './Value'

export function Committee() {
  return (
    <section id="committee" aria-labelledby="committee-title" className="border-t border-ink/10 py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="committee-title">Organising committee</SectionHeading>
        </div>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {site.committee.map((member, i) => (
            <li key={i}>
              <p className="font-display text-xl font-semibold">
                <Value text={member.name} />
              </p>
              <p className="mt-1 text-slate">
                <Value text={member.role} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
