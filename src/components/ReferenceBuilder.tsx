import { useId, useState } from 'react'
import { site } from '../data/site'
import { CopyButton } from './CopyButton'

export function ReferenceBuilder() {
  const { prefix, exampleDigits, exampleSection } = site.registration.reference
  const [digits, setDigits] = useState('')
  const [section, setSection] = useState('')
  const inputId = useId()
  const complete = digits.length === 3 && section !== ''
  const reference = `${prefix}${digits.padEnd(3, '_')}${section || '_'}`

  return (
    <div>
      <h3 className="h3">Your payment reference</h3>
      <p className="mt-2 text-slate">For bKash and Nagad. Type the last 3 digits of your ID and pick your section.</p>

      <div className="mt-5 flex flex-wrap items-end gap-x-8 gap-y-5">
        <div>
          <label htmlFor={inputId} className="block text-sm font-semibold">
            Last 3 digits of your ID
          </label>
          <input
            id={inputId}
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={digits}
            placeholder={exampleDigits}
            onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, 3))}
            className="mt-2 h-11 w-24 rounded-md border border-ink/30 px-3 font-display text-lg tracking-wider tabular-nums placeholder:text-slate/85 focus:border-blue"
          />
        </div>
        <fieldset className="max-w-sm min-w-0 flex-1 basis-60">
          <legend className="text-sm font-semibold">Section</legend>
          <div className="mt-2 grid grid-cols-7 gap-1">
            {site.sections.map((s) => (
              <label key={s} className="relative">
                <input
                  type="radio"
                  name="section"
                  value={s}
                  checked={section === s}
                  onChange={() => setSection(s)}
                  className="peer sr-only"
                />
                <span className="flex h-11 w-full cursor-pointer items-center justify-center rounded-md border border-ink/30 font-display font-semibold transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue hover:border-ink">
                  {s}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-5 flex min-h-16 flex-wrap items-center justify-between gap-3 rounded-md bg-sky px-4 py-3">
        <output className="font-display text-2xl font-bold tracking-wide md:text-[1.75rem]">
          {reference}
        </output>
        {complete ? (
          <CopyButton value={reference} label="payment reference" />
        ) : (
          <span className="text-sm text-slate">Example: {prefix}{exampleDigits}{exampleSection}</span>
        )}
      </div>
    </div>
  )
}
