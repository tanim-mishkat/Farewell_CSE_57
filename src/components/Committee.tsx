import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'

export function Committee() {
  const { lead, teams } = site.committee

  return (
    <section id="committee" aria-labelledby="committee-title" className="bg-sky pt-8 pb-24 md:pb-36">
      <div className="shell border-t border-ink/10 pt-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="committee-title" kicker="cat committee.txt">
            Organising committee
          </SectionHeading>
          <p className="lead max-w-sm text-slate">{lead}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {teams.map((team) => (
            <li key={team.name} className="rounded-[1.5rem] bg-white p-6 md:p-7">
              <h3 className="font-mono text-xs tracking-[0.14em] text-blue uppercase">{team.name}</h3>
              <ul className="mt-5 space-y-3">
                {team.members.map((m) => (
                  <li key={m.name} className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg leading-snug font-semibold tracking-[-0.015em]">{m.name}</span>
                    <span className="flex-none rounded-full bg-sky px-2.5 py-0.5 font-mono text-xs">{m.section}</span>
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
