import { useId, useState } from 'react'
import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'
import { Value } from './Value'

interface ItemProps {
  question: string
  answer: string
  open: boolean
  onToggle: () => void
}

function FaqItem({ question, answer, open, onToggle }: ItemProps) {
  const id = useId()
  return (
    <div className="border-b border-ink/15">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-semibold transition-colors [font-stretch:104%] hover:text-blue md:text-xl"
        >
          {question}
          <span aria-hidden="true" className="faq-icon" />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} data-open={open} inert={!open} className="faq-panel">
        <div className="overflow-hidden">
          <p className="pr-10 pb-6 text-ink/85">
            <Value text={answer} />
          </p>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sky py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title">Questions</SectionHeading>
          <p className="mt-5 text-slate">
            Other questions? Ask your{' '}
            <a href="#contacts" className="font-semibold text-blue underline underline-offset-4 hover:text-ink">
              section CR
            </a>
            .
          </p>
        </div>
        <div className="border-t border-ink/15 lg:col-span-8">
          {site.faq.map((item, i) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
