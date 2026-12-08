import { site } from '../data/site'
import { CopyButton } from './CopyButton'
import { PhoneIcon } from './icons'
import { Phone } from './Phone'
import { Value } from './Value'

// One card per person: a CR who serves two sections gets one card for both.
function groups() {
  const out: { sections: string[]; name: string; phone: string }[] = []
  for (const cr of site.crs) {
    const same = out.find((g) => g.phone === cr.phone && g.name === cr.name)
    if (same) same.sections.push(cr.section)
    else out.push({ sections: [cr.section], name: cr.name, phone: cr.phone })
  }
  return out
}

const sectionLabel = (sections: string[]) =>
  sections.length === 1 ? `Section ${sections[0]}` : `Sections ${sections.slice(0, -1).join(', ')} and ${sections.at(-1)}`

/** The section CRs as cards: section letter, name and a tap-to-call number. */
export function CrCards() {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {groups().map((cr) => (
        <li key={cr.sections.join('')} className="flex flex-col gap-5 rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid h-14 min-w-14 flex-none place-items-center rounded-2xl bg-yellow px-3 font-display text-2xl font-extrabold tracking-[-0.04em] text-ink"
            >
              {cr.sections.join('')}
            </span>
            <div className="min-w-0">
              <h2 className="font-mono text-xs text-periwinkle-light">{sectionLabel(cr.sections)}</h2>
              <p className="mt-1 font-display text-lg leading-snug font-semibold tracking-[-0.015em]">
                <Value text={cr.name} />
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="inline-flex items-center gap-2.5 font-mono text-lg">
              <PhoneIcon width={16} height={16} className="text-yellow" />
              <Phone number={cr.phone} />
            </span>
            <CopyButton value={cr.phone} label={`${sectionLabel(cr.sections)} CR phone`} />
          </div>
        </li>
      ))}
    </ul>
  )
}
