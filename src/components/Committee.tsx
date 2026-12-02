import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'
import { Value } from './Value'

export function Committee() {
  return (
    <section id="committee" aria-labelledby="committee-title" className="bg-mist pt-16 pb-24 md:pb-36">
      <div className="shell grid gap-12 border-t border-ink/10 pt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="committee-title" kicker="cat committee.txt">
            Organising committee
          </SectionHeading>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {site.committee.map((member, i) => (
            <li key={i} className="rounded-[1.5rem] bg-white p-6">
              <p className="font-display text-2xl font-semibold [font-stretch:90%]">
                <Value text={member.name} />
              </p>
              <p className="mt-2 text-slate">
                <Value text={member.role} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
