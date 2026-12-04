import { site } from '../data/site'
import { Avatar } from './Avatar'
import { Flow } from './Flow'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

export function Committee() {
  const { lead, teams } = site.committee

  return (
    <section
      id="committee"
      aria-labelledby="committee-title"
      className="card-top on-blue relative isolate bg-blue pt-24 pb-[clamp(10rem,24vw,22rem)] text-white md:pt-36"
    >
      <Flow tone="blue">
        <Picture image={site.images.campusNegative} sizes="max(100vw, min(110rem, 160vw))" className="committee-drawing" />
      </Flow>
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="committee-title" kicker="cat committee.txt" className="[&_.kicker]:text-white">
            Organising committee
          </SectionHeading>
          <p className="lead max-w-sm">{lead}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {teams.map((team) => (
            <li key={team.name} className="on-light rounded-[1.5rem] bg-white p-6 text-ink md:p-7">
              <h3 className="font-mono text-xs tracking-[0.14em] text-blue uppercase">{team.name}</h3>
              <ul className="mt-5 space-y-3">
                {team.members.map((m) => (
                  <li key={m.name} className="flex items-center gap-3">
                    <Avatar name={m.name} photo={m.photo} className="size-11 bg-sky text-sm text-blue" />
                    <span className="min-w-0 flex-1 font-display text-lg leading-snug font-semibold tracking-[-0.015em]">{m.name}</span>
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
