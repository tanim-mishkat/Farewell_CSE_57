import { useId, useState } from 'react'
import { site } from '../data/site'
import type { Link } from '../data/types'
import { ScrollTrigger } from '../lib/gsap'
import { ExternalIcon } from './icons'
import { SectionHeading } from './SectionHeading'
import { Value } from './Value'

interface ItemProps {
  question: string
  answer: string
  link?: Link
  open: boolean
  onToggle: () => void
}

function FaqItem({ question, answer, link, open, onToggle }: ItemProps) {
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
          className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-semibold tracking-[-0.02em] transition-colors hover:text-blue md:text-2xl"
        >
          {question}
          <span aria-hidden="true" className="faq-icon" />
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} data-open={open} inert={!open} className="faq-panel">
        <div className="overflow-hidden">
          <div className="max-w-2xl pr-14 pb-7 text-lg text-ink/80">
            <p>
              <Value text={answer} />
            </p>
            {link && (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 font-semibold text-blue underline underline-offset-4 hover:text-ink"
              >
                {link.label}
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" aria-labelledby="faq-title" className="card-top bg-paper py-24 md:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="faq-title" kicker="cat faq.md">
            Questions
          </SectionHeading>
          <p className="lead max-w-sm text-slate">
            Other questions? Ask your{' '}
            <a href="#contacts" className="font-semibold text-blue underline underline-offset-4 hover:text-ink">
              section CR
            </a>
            .
          </p>
        </div>
        <div className="mt-12 border-t border-ink/15 md:mt-16 lg:ml-[calc(100%/3)]">
          {site.faq.map((item, i) => (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
              link={item.link}
              open={openIndex === i}
              onToggle={() => {
                setOpenIndex(openIndex === i ? null : i)
                window.setTimeout(() => ScrollTrigger.refresh(), 500)
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
