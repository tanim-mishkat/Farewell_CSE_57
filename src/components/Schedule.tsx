import { site } from '../data/site'
import { SectionHeading } from './SectionHeading'

export function Schedule() {
  const { note, items } = site.schedule

  return (
    <section id="schedule" aria-labelledby="schedule-title" className="py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="schedule-title">Plan for the day</SectionHeading>
          <p className="mt-5">
            <span className="todo">{note}</span>
          </p>
        </div>

        <ol className="git-log lg:col-span-7 lg:col-start-6">
          {items.map((item, i) => (
            <li key={item.time} className="grid items-baseline gap-x-6 sm:grid-cols-[6.5rem_1fr]">
              <span aria-hidden="true" className="git-dot" />
              <span className="font-mono text-sm text-slate sm:text-base">{item.time}</span>
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-xl font-semibold [font-stretch:104%] md:text-2xl">
                {item.title}
                {i === items.length - 1 && (
                  <span className="rounded-sm bg-yellow px-1.5 py-0.5 font-mono text-xs font-normal [font-stretch:normal]">
                    HEAD -&gt; main
                  </span>
                )}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
