import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { useNearView } from '../hooks/useNearView'
import { CARD_FONTS, CARD_SIZES, drawCard, type CardSize, type Photo } from '../card/draw'
import { cardWords, loadSticker } from '../card/content'
import { CameraIcon } from './icons'
import { SectionHeading } from './SectionHeading'

// A cheerful avatar stands in for the visitor's photo on each sample card.
const SAMPLE_PHOTOS: Record<CardSize, string> = { post: '/images/avatar-sample-1-800.webp', story: '/images/avatar-sample-2-800.webp' }

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/** Draws the two sample cards for today's phase, off screen, as image URLs. */
async function sampleCards() {
  const sizes = Object.keys(CARD_SIZES) as CardSize[]
  const [sticker, photoImgs] = await Promise.all([
    loadSticker(),
    Promise.all(sizes.map((s) => loadImage(SAMPLE_PHOTOS[s]))),
    ...CARD_FONTS.map((f) => document.fonts.load(f)),
  ])
  const { words } = cardWords(Date.now())
  const out = {} as Record<CardSize, string>
  for (const [i, size] of sizes.entries()) {
    const img = photoImgs[i]
    const photo: Photo = { source: img, width: img.naturalWidth, height: img.naturalHeight }
    const canvas = document.createElement('canvas')
    canvas.width = CARD_SIZES[size].width
    canvas.height = CARD_SIZES[size].height
    drawCard(canvas.getContext('2d')!, size, { photo, name: 'Your name', section: '', zoom: 1, shift: { x: 0, y: 0 }, ...words }, sticker, false)
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.85))
    // Release the canvas: iOS caps total canvas memory.
    canvas.width = canvas.height = 0
    if (blob) out[size] = URL.createObjectURL(blob)
  }
  return out
}

const FRAME = 'overflow-hidden rounded-2xl border-[1.5px] border-ink bg-sky'

/** Home-page section that leads to the photo card page. The samples are drawn when the section is near. */
export function CardSection() {
  const { card } = site
  const root = useRef<HTMLElement>(null)
  const near = useNearView(root)
  const [samples, setSamples] = useState<Record<CardSize, string> | null>(null)

  useEffect(() => {
    if (!near) return
    let urls: Record<CardSize, string> | null = null
    let live = true
    sampleCards()
      .then((made) => {
        if (live) {
          urls = made
          setSamples(made)
        } else {
          Object.values(made).forEach((url) => URL.revokeObjectURL(url))
        }
      })
      .catch(() => {})
    return () => {
      live = false
      if (urls) Object.values(urls).forEach((url) => URL.revokeObjectURL(url))
    }
  }, [near])

  return (
    <section id="card" ref={root} aria-labelledby="card-title" className="on-yellow card-top overflow-hidden bg-yellow py-24 text-ink md:py-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="card-title" kicker="git tag my-card">
            {card.title}
          </SectionHeading>
          <p className="lead mt-6">{card.lead}</p>
          <p className="mt-3 text-ink/75">{card.privacy}</p>
          <a href="/card/" className="btn btn-ink mt-9 min-h-16 w-full px-8 text-lg sm:w-auto">
            <CameraIcon />
            Make your card
          </a>
        </div>

        <figure className="lg:col-span-7">
          <div className="flex items-end justify-center gap-4 sm:gap-6">
            <div className={`${FRAME} aspect-[4/5] w-[58%] -rotate-2`}>
              {samples && <img src={samples.post} alt="Sample photo card, post size." width={1080} height={1350} className="size-full" />}
            </div>
            <div className={`${FRAME} aspect-[9/16] w-[36%] rotate-2`}>
              {samples && <img src={samples.story} alt="Sample photo card, story size." width={1080} height={1920} className="size-full" />}
            </div>
          </div>
          <figcaption className="mt-8 text-center font-mono text-xs text-ink/75">Sample cards. The words change as the day gets closer.</figcaption>
        </figure>
      </div>
    </section>
  )
}
