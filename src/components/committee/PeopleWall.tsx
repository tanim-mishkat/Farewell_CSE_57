import { useState } from 'react'
import { cx } from '../../lib/cx'
import { Avatar } from '../Avatar'
import type { Member } from '../../data/types'
import { countOf, teams } from './data'
import { SectionPill } from './shared'

interface Person extends Member {
  teams: string[]
}

/** Each person once, sorted by name, with the teams they sit on. */
function uniquePeople(): Person[] {
  const byName = new Map<string, Person>()
  for (const team of teams) {
    for (const m of team.members) {
      const person = byName.get(m.name)
      if (person) person.teams.push(team.name)
      else byName.set(m.name, { ...m, teams: [team.name] })
    }
  }
  return [...byName.values()].sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }))
}

const PEOPLE = uniquePeople()

// 36px chip, with a pseudo-element that grows the tap area to 44px.
const CHIP =
  'relative h-9 rounded-full border px-4 font-display text-sm font-semibold transition-colors duration-300 before:absolute before:-inset-y-1 before:inset-x-0 motion-reduce:transition-none'

/** Desktop: everyone once; a team filter fades the others, so nothing moves. */
export function PeopleWall() {
  const [team, setTeam] = useState<string | null>(null)
  const selected = teams.find((t) => t.name === team)

  return (
    <div>
      <div role="group" aria-label="Filter by team" className="flex flex-wrap justify-center gap-2">
        {[null, ...teams.map((t) => t.name)].map((name) => {
          const on = name === team
          return (
            <button
              key={name ?? 'all'}
              type="button"
              aria-pressed={on}
              onClick={() => setTeam(name)}
              className={cx(CHIP, on ? 'border-yellow bg-yellow text-ink' : 'border-white/40 text-white [&:hover]:bg-white/15')}
            >
              {name ?? 'All'}
            </button>
          )
        })}
      </div>

      <p className="mt-5 min-h-6 text-center font-mono text-sm text-white" aria-live="polite">
        {selected ? `${selected.name} · ${countOf(selected)}` : `${PEOPLE.length} people`}
      </p>

      <ul className="mt-5 flex flex-wrap justify-center gap-3">
        {PEOPLE.map((p) => (
          <li
            key={p.name}
            className={cx(
              'on-light flex items-center gap-2 rounded-full bg-white py-1.5 pr-3 pl-1.5 text-ink transition-opacity duration-300 motion-reduce:transition-none',
              selected && !p.teams.includes(selected.name) && 'opacity-25',
            )}
          >
            <Avatar name={p.name} photo={p.photo} className="size-8 bg-sky text-xs text-blue" />
            <span className="font-display text-base leading-snug font-semibold tracking-[-0.015em]">{p.name}</span>
            <SectionPill>{p.section}</SectionPill>
          </li>
        ))}
      </ul>
    </div>
  )
}
