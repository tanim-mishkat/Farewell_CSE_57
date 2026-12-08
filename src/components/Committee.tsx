import { useId, useState } from 'react'
import { site } from '../data/site'
import { ScrollTrigger } from '../lib/gsap'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { Avatar } from './Avatar'
import { Flow } from './Flow'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

type Team = (typeof site.committee.teams)[number]

// Below sm (40rem) the cards are one column: only the team name shows until it is tapped.
const COMPACT = '(max-width: 39.99rem)'

function Members({ team }: { team: Team }) {
  return (
    <ul className="space-y-3">
      {team.members.map((m) => (
        <li key={m.name} className="flex items-center gap-3">
          <Avatar name={m.name} photo={m.photo} className="size-11 bg-sky text-sm text-blue" />
          <span className="min-w-0 flex-1 font-display text-lg leading-snug font-semibold tracking-[-0.015em]">{m.name}</span>
          <span className="flex-none rounded-full bg-sky px-2.5 py-0.5 font-mono text-xs">{m.section}</span>
        </li>
      ))}
    </ul>
  )
}

function TeamCard({ team, compact }: { team: Team; compact: boolean }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const count = team.members.length

  return (
    <li className="on-light rounded-[1.5rem] bg-white p-6 text-ink md:p-7">
      {compact ? (
        <>
          <h3>
            <button
              type="button"
              id={`${id}-t`}
              aria-expanded={open}
              aria-controls={`${id}-m`}
              onClick={() => {
                setOpen(!open)
                window.setTimeout(() => ScrollTrigger.refresh(), 500)
              }}
              className="flex min-h-11 w-full items-center justify-between gap-4 text-left"
            >
              <span>
                <span className="block font-mono text-sm tracking-[0.14em] text-blue uppercase">{team.name}</span>
                <span className="mt-1 block text-sm text-slate">{count === 1 ? '1 person' : `${count} people`}</span>
              </span>
              <span aria-hidden="true" className="faq-icon" />
            </button>
          </h3>
          <div id={`${id}-m`} role="region" aria-labelledby={`${id}-t`} data-open={open} inert={!open} className="faq-panel">
            <div className="min-h-0 overflow-hidden supports-[overflow:clip]:overflow-clip">
              <div className="pt-5">
                <Members team={team} />
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <h3 className="font-mono text-xs tracking-[0.14em] text-blue uppercase">{team.name}</h3>
          <div className="mt-5">
            <Members team={team} />
          </div>
        </>
      )}
    </li>
  )
}

export function Committee() {
  const { lead, teams } = site.committee
  const compact = useMediaQuery(COMPACT)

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
            <TeamCard key={team.name} team={team} compact={compact} />
          ))}
        </ul>
      </div>
    </section>
  )
}
