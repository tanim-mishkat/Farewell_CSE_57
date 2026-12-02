import { site } from '../data/site'
import { formatDate, formatDeadline } from '../lib/format'
import { isPlaceholder } from '../lib/placeholder'
import { CopyButton } from './CopyButton'
import { ExternalIcon, FacebookIcon } from './icons'
import { Value } from './Value'

const heading = 'font-display text-sm font-semibold text-yellow [font-stretch:106%]'

export function Footer({ open }: { open: boolean }) {
  const { event, registration, crs, socials, credit } = site

  return (
    <footer id="footer" className="on-ink bg-ink text-white">
      <div className="shell py-20 md:py-24">
        <p className="font-display text-[clamp(2.25rem,1rem+5vw,5rem)] leading-none font-extrabold [font-stretch:120%]">
          See you on {formatDate(event.startsAt, { year: false })}.
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className={heading}>Register</h2>
            {open ? (
              <>
                <a
                  href={registration.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-yellow"
                >
                  Open the registration form
                  <ExternalIcon />
                </a>
                <p className="mt-2 text-white/75">Pay by {formatDeadline(registration.closesAt)}.</p>
              </>
            ) : (
              <p className="mt-3 text-white/75">Registration is closed.</p>
            )}

            <h2 className={`${heading} mt-10`}>Follow us</h2>
            <ul className="mt-3 space-y-3">
              {socials.map((s) => (
                <li key={s.label} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {isPlaceholder(s.url) ? (
                    <>
                      <span className="inline-flex items-center gap-2">
                        <FacebookIcon />
                        {s.label}
                      </span>
                      <Value text={s.url} className="text-white/75" />
                    </>
                  ) : (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-yellow"
                    >
                      <FacebookIcon />
                      {s.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div id="contacts" className="md:col-span-7 md:col-start-6">
            <h2 className={heading}>Section CRs</h2>
            {open && <p className="mt-3 text-white/75">{registration.cashNote}</p>}
            <table className="mt-4 w-full text-left">
              <caption className="sr-only">Section CR names and phone numbers</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Section</th>
                  <th scope="col">Name</th>
                  <th scope="col">Phone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/15 border-y border-white/15">
                {crs.map((cr) => (
                  <tr key={cr.section}>
                    <th scope="row" className="w-12 py-3 font-display font-bold">
                      {cr.section}
                    </th>
                    <td className="py-3 pr-3">
                      <Value text={cr.name} />
                    </td>
                    <td className="py-3">
                      <span className="flex flex-wrap items-center justify-end gap-2">
                        <Value text={cr.phone} className="tabular-nums" />
                        <CopyButton value={cr.phone} label={`Section ${cr.section} CR phone`} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/70">
          <p>{credit}</p>
          <p className="font-mono">HEAD -&gt; main</p>
        </div>
      </div>
    </footer>
  )
}
