import { site } from '../data/site'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { CrCards } from '../components/CrCards'
import { ArrowIcon } from '../components/icons'
import { Picture } from '../components/Picture'

export function CrPage() {
  const { crPage, images } = site
  useSmoothScroll()

  return (
    <div className="on-dark min-h-dvh overflow-x-clip bg-night text-white">
      <header className="shell flex items-center justify-between gap-4 py-5">
        <a href="/" className="flex-none">
          <Picture image={images.logoWhite} sizes="160px" eager className="h-8 w-auto" />
        </a>
        <a href="/" aria-label="Back to the site" title="Back to the site" className="btn-yellow grid size-12 place-items-center rounded-full border-[1.5px]">
          <ArrowIcon width={20} height={20} className="rotate-180" />
        </a>
      </header>

      <main className="shell pt-6 pb-24 md:pt-12">
        <p className="kicker" aria-hidden="true">
          cat crs.txt
        </p>
        <h1 className="display-2 mt-5">{crPage.title}</h1>
        <p className="lead mt-5 max-w-xl">{crPage.lead}</p>
        <CrCards />
        <p className="mt-10">
          <a href="/#register" className="link inline-flex items-center gap-2">
            Back to the programme
            <ArrowIcon />
          </a>
        </p>
      </main>
    </div>
  )
}
