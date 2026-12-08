import { site } from '../data/site'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { PeopleWall } from './committee/PeopleWall'
import { TeamTabs } from './committee/TeamTabs'
import { Flow } from './Flow'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

export function Committee() {
  const { lead } = site.committee
  const desktop = useMediaQuery('(min-width: 64rem)')

  return (
    <section
      id="committee"
      aria-labelledby="committee-title"
      className="card-top on-blue relative isolate bg-blue pt-24 pb-[clamp(10rem,24vw,22rem)] text-white md:pt-36"
    >
      <Flow tone="blue">
        <Picture image={site.images.campusNegative} sizes="max(100vw, min(110rem, 160vw))" className="committee-drawing" />
      </Flow>
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading id="committee-title" kicker="cat committee.txt" className="[&_.kicker]:text-white">
            Farewell organising committee
          </SectionHeading>
          <p className="lead max-w-sm">{lead}</p>
        </div>

        <div className="mt-12 md:mt-16">
          {desktop ? <PeopleWall /> : <TeamTabs />}
        </div>
      </div>
    </section>
  )
}
