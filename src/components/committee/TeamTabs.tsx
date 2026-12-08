import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { cx } from '../../lib/cx'
import { ScrollTrigger } from '../../lib/gsap'
import { Avatar } from '../Avatar'
import { countOf, teams } from './data'
import { SectionPill } from './shared'

function nextIndex(key: string, i: number) {
  if (key === 'ArrowRight') return (i + 1) % teams.length
  if (key === 'ArrowLeft') return (i - 1 + teams.length) % teams.length
  if (key === 'Home') return 0
  if (key === 'End') return teams.length - 1
  return null
}

/** Phones and tablets: a chip row picks the team; one panel shows its people. */
export function TeamTabs() {
  const [index, setIndex] = useState(0)
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const team = teams[index]

  // The panel height changes with the team: measure again, and keep the chosen chip in view.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const row = list.current
    const chip = row?.children[index] as HTMLElement | undefined
    if (row && chip && row.scrollWidth > row.clientWidth) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: smooth ? 'smooth' : 'auto' })
    }
    ScrollTrigger.refresh()
  }, [index])

  const onKeyDown = (e: KeyboardEvent<HTMLElement>, i: number) => {
    const next = e.altKey || e.ctrlKey || e.metaKey ? null : nextIndex(e.key, i)
    if (next === null) return
    e.preventDefault()
    setIndex(next)
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
  }

  return (
    <div>
      <div
        ref={list}
        role="tablist"
        aria-label="Team"
        className="relative -mx-5 flex snap-x snap-proximity scroll-px-5 gap-2 overflow-x-auto px-5 pt-2 pb-4 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,#000_1.25rem,#000_calc(100%-1.25rem),transparent)] md:-mx-10 md:scroll-px-10 md:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {teams.map((t, i) => {
          const selected = i === index
          return (
            <button
              key={t.name}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setIndex(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cx(
                'flex min-h-11 flex-none snap-start items-center justify-between gap-3 rounded-full px-4 text-left font-display text-base font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-yellow motion-reduce:transition-none',
                selected ? 'bg-yellow text-ink' : 'bg-white/15 text-white',
              )}
            >
              {t.name}
              <span className="font-mono text-xs">{t.members.length}</span>
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${index}`}
        className="on-light rounded-[1.5rem] bg-white p-6 text-ink md:p-8"
      >
        <div key={index} className="rise-in">
          <h3 className="font-mono text-xs tracking-[0.14em] text-blue uppercase">{team.name}</h3>
          <p className="mt-1 text-sm text-slate">{countOf(team)}</p>
          <ul className="mt-6 space-y-3">
            {team.members.map((m) => (
              <li key={m.name} className="flex items-center gap-3">
                <Avatar name={m.name} photo={m.photo} className="size-11 bg-sky text-sm text-blue" />
                <span className="min-w-0 flex-1 font-display text-lg leading-snug font-semibold tracking-[-0.015em]">{m.name}</span>
                <SectionPill>{m.section}</SectionPill>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
