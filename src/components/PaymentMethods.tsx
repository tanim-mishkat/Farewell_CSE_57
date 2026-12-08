import { site } from '../data/site'
import { formatPhone } from '../lib/format'
import { CopyButton } from './CopyButton'
import { ArrowIcon } from './icons'

export function PaymentMethods() {
  const { wallets, bank, registration } = site
  const bankRows: [string, string][] = [
    ['Bank', bank.bank],
    ['Account title', bank.accountTitle],
    ['Account number', bank.accountNumber],
    ['Branch', bank.branch],
    ['Routing number', bank.routingNumber],
  ]

  return (
    <div className="space-y-8">
      <div>
        <h3 className="h3">bKash and Nagad</h3>
        <ul className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
          {wallets.map((w) => (
            <li key={w.provider} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
              <div>
                <p className="text-sm text-slate">
                  {w.provider} ({w.accountType})
                </p>
                <p className="font-display text-2xl font-bold tabular-nums tracking-[-0.02em]">{formatPhone(w.number)}</p>
                <p className="text-sm">{w.holder}</p>
              </div>
              <CopyButton value={w.number} label={`${w.provider} number`} />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="h3">Bank transfer</h3>
        <dl className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
          {bankRows.map(([term, value]) => (
            <div key={term} className="grid gap-x-3 gap-y-0.5 py-2.5 sm:grid-cols-[10rem_1fr] sm:items-center">
              <dt className="text-sm text-slate">{term}</dt>
              <dd className="flex flex-wrap items-center justify-between gap-2 font-semibold tabular-nums">
                {value}
                {term === 'Account number' && <CopyButton value={value} label="bank account number" />}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div>
        <h3 className="h3">Cash</h3>
        <p className="mt-2">
          {registration.cashNote}
        </p>
        <p className="mt-2">
          <a href="/cr-information/" className="link inline-flex items-center gap-2">
            Find your section CR
            <ArrowIcon />
          </a>
        </p>
      </div>
    </div>
  )
}
