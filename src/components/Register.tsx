import { site } from '../data/site'
import { formatDate, formatDeadline, formatFee } from '../lib/format'
import { ExternalIcon } from './icons'
import { PaymentMethods } from './PaymentMethods'
import { ReferenceBuilder } from './ReferenceBuilder'
import { SectionHeading } from './SectionHeading'

export function Register({ open }: { open: boolean }) {
  const { fee, opensAt, closesAt, formUrl, reference } = site.registration
  const deadline = formatDeadline(closesAt)

  if (!open) {
    return (
      <section id="register" aria-labelledby="register-title" className="bg-sky py-20 md:py-28">
        <div className="shell">
          <SectionHeading id="register-title">Registration is closed</SectionHeading>
          <p className="lead mt-4">Payments ended on {deadline}.</p>
        </div>
      </section>
    )
  }

  const steps = [
    { title: 'Pay the fee', text: `Send ${formatFee(fee)} by bKash, Nagad, bank transfer, or in cash to your section CR.` },
    {
      title: 'Write your reference',
      text: `For bKash and Nagad, write ${reference.prefix} + the last 3 digits of your ID + your section.`,
    },
    { title: 'Submit the form', text: 'Fill in our Google Form with your transaction details before the deadline.' },
  ]

  return (
    <section id="register" aria-labelledby="register-title" className="on-yellow bg-yellow py-20 md:py-28">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-10">
        <div className="lg:col-span-5">
          <SectionHeading id="register-title">How to register</SectionHeading>
          <p className="lead mt-5 font-semibold">
            Pay {formatFee(fee)} by {deadline} (Bangladesh time).
          </p>
          <p className="mt-2 text-ink/80">
            Payment window: {formatDate(opensAt, { year: false })} to {formatDate(closesAt)}.
          </p>

          <ol className="mt-10 space-y-7">
            {steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.75rem_1fr] gap-3">
                <span aria-hidden="true" className="font-display text-4xl leading-none font-extrabold text-blue [font-stretch:115%]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="h3">{step.title}</h3>
                  <p className="mt-1 text-ink/85">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-10 rounded-md bg-paper p-5 sm:p-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <ReferenceBuilder />
          <PaymentMethods />
        </div>

        <div className="lg:sticky lg:top-24 lg:col-span-5 lg:row-start-2 lg:self-start">
          <a
            href={formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ink min-h-13 w-full px-6 sm:w-auto sm:text-lg"
          >
            Open the registration form
            <ExternalIcon />
          </a>
          <p className="mt-3 text-sm text-ink/80">Opens Google Forms in a new tab. Submit it after you pay.</p>
        </div>
      </div>
    </section>
  )
}
