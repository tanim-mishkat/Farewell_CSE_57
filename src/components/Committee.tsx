import { site } from '../data/site'
import { Phone } from './Phone'
import { SectionHeading } from './SectionHeading'

export function Committee() {
  const { lead, teams } = site.committee

  return (
    <section id="committee" aria-labelledby="committee-title" className="bg-mist pt-16 pb-24 md:pb-36">
      <div className="shell border-t border-ink/10 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="committee-title" kicker="cat committee.txt">
            Organising committee
          </SectionHeading>
          <p className="lead max-w-sm text-slate">{lead}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {teams.map((team) => (
            <li key={team.name} className="rounded-[1.5rem] bg-white p-6">
              <h3 className="h3">{team.name}</h3>
              <ul className="mt-4 divide-y divide-ink/10">
                {team.members.map((m) => (
                  <li key={m.name} className="py-3">
                    <p className="font-semibold">{m.name}</p>
                    <p className="mt-0.5 flex flex-wrap items-baseline gap-x-3 text-[0.95rem]">
                      <span className="font-mono text-xs text-slate">{m.section}</span>
                      {m.phone && <Phone number={m.phone} />}
                    </p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
