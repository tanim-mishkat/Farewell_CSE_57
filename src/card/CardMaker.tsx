import { useEffect, useRef, useState, type ChangeEvent, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import { site } from '../data/site'
import type { CardPhase } from '../data/types'
import { CARD_PHASES } from '../lib/cardPhase'
import { useNow } from '../hooks/useNow'
import { useSmoothScroll } from '../hooks/useSmoothScroll'
import { Flow } from '../components/Flow'
import { Picture } from '../components/Picture'
import { ArrowIcon, CameraIcon, CheckIcon, ShareIcon } from '../components/icons'
import { cardWords, loadSticker } from './content'
import { CARD_FONTS, CARD_SIZES, drawCard, photoFrame, photoOverflow, type CardContent, type CardSize, type Photo } from './draw'

const FILE_NAME = 'the-last-commit-card.jpg'
// Phone photos are large; a smaller copy keeps dragging smooth and is still sharper than the frame.
const MAX_PHOTO = 1600

const clamp = (n: number) => Math.min(1, Math.max(-1, n))

// ?phase=today shows another phase's card, to check it before the day.
function phaseOverride(): CardPhase | null {
  const value = new URLSearchParams(location.search).get('phase')
  return CARD_PHASES.find((p) => p === value) ?? null
}

async function loadPhoto(file: File): Promise<Photo> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const scale = Math.min(1, MAX_PHOTO / Math.max(img.naturalWidth, img.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(img.naturalWidth * scale)
    canvas.height = Math.round(img.naturalHeight * scale)
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
    return { source: canvas, width: canvas.width, height: canvas.height }
  } finally {
    URL.revokeObjectURL(url)
  }
}

function toFile(canvas: HTMLCanvasElement) {
  return new Promise<File | null>((resolve) =>
    canvas.toBlob((blob) => resolve(blob && new File([blob], FILE_NAME, { type: 'image/jpeg' })), 'image/jpeg', 0.92),
  )
}

// Fixed burst: 16 pieces spread evenly, alternating near and far.
const CONFETTI = Array.from({ length: 16 }, (_, i) => {
  const angle = (i / 16) * 2 * Math.PI
  const reach = i % 2 ? 90 : 150
  return {
    '--x': `${Math.round(Math.cos(angle) * reach * 1.8)}px`,
    '--y': `${Math.round(Math.sin(angle) * reach)}px`,
    '--r': `${(i % 2 ? 1 : -1) * (180 + i * 30)}deg`,
    '--d': `${(i % 4) * 40}ms`,
  } as CSSProperties
})

function StepTitle({ n, done, children }: { n: number; done?: boolean; children: string }) {
  const tone = done === undefined ? 'bg-sky text-ink' : done ? 'cm-done bg-ink text-yellow' : 'bg-yellow text-ink'
  return (
    <span className="flex items-center gap-3 font-display text-lg font-semibold text-ink">
      <span aria-hidden="true" className={`grid size-8 flex-none place-items-center rounded-full font-display text-sm font-semibold ${tone}`}>
        {done ? <CheckIcon width={16} height={16} strokeWidth={3} /> : n}
      </span>
      {children}
    </span>
  )
}

const step = 'py-6 first:pt-0 last:pb-0'
// The preview's width, from the card's aspect (--ar); the zoom row below matches it.
const cardWidth = 'mx-auto w-[min(100%,calc(62dvh*var(--ar)))] lg:w-[min(100%,calc(78dvh*var(--ar)))]'
const pill =
  'cm-pick flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink/25 px-4 font-display font-semibold transition-colors duration-200 hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue'

export function CardMaker() {
  const { card, event, sections, images } = site
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const drag = useRef<{ id: number; x: number; y: number; shift: { x: number; y: number } } | null>(null)

  const [photo, setPhoto] = useState<Photo | null>(null)
  const [photoError, setPhotoError] = useState(false)
  const [name, setName] = useState('')
  const [section, setSection] = useState('')
  const [size, setSize] = useState<CardSize>('post')
  const [zoom, setZoom] = useState(1)
  const [shift, setShift] = useState({ x: 0, y: 0 })
  const [sticker, setSticker] = useState<HTMLImageElement | null>(null)
  const [fontsReady, setFontsReady] = useState(false)
  const [result, setResult] = useState<{ url: string; key: string } | null>(null)
  const [busy, setBusy] = useState(false)
  // URL of the made card whose confetti has finished; the pieces then unmount so they stop counting toward page width.
  const [burstDone, setBurstDone] = useState<string | null>(null)
  const [override] = useState(phaseOverride)

  useSmoothScroll()
  const now = useNow(60_000)
  const { phase, words } = cardWords(now, override)
  const content: CardContent = { photo, name, section, zoom, shift, ...words }

  useEffect(() => {
    loadSticker().then(setSticker)
    Promise.all(CARD_FONTS.map((font) => document.fonts.load(font))).finally(() => setFontsReady(true))
  }, [])

  // Redraw the preview on every change. Before the fonts load it would flash system fonts, so it waits.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !fontsReady) return
    const id = requestAnimationFrame(() => drawCard(canvas.getContext('2d')!, size, content, sticker, true))
    return () => cancelAnimationFrame(id)
  })

  // Free the made card's URL when it is replaced, cleared or the page closes.
  useEffect(() => () => {
    if (result) URL.revokeObjectURL(result.url)
  }, [result])

  // A made card shows only while nothing has changed since.
  const key = JSON.stringify([name, section, size, zoom, shift, phase, photo?.width, photo?.height])
  const made = result?.key === key ? result.url : null

  const choosePhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      setPhoto(await loadPhoto(file))
      setResult(null)
      setPhotoError(false)
      setZoom(1)
      setShift({ x: 0, y: 0 })
    } catch {
      setPhotoError(true)
    }
  }

  const moveBy = (dx: number, dy: number, from = shift) => {
    if (!photo) return
    const room = photoOverflow(size, photo, zoom)
    setShift({ x: room.x > 1 ? clamp(from.x + dx / room.x) : 0, y: room.y > 1 ? clamp(from.y + dy / room.y) : 0 })
  }

  // Dragging works only on the photo frame, so the rest of the card still scrolls the page on phones.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!photo) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, shift }
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    const canvas = canvasRef.current
    if (!d || d.id !== e.pointerId || !canvas) return
    const ratio = CARD_SIZES[size].width / canvas.getBoundingClientRect().width
    moveBy((e.clientX - d.x) * ratio, (e.clientY - d.y) * ratio, d.shift)
  }
  const onPointerUp = () => {
    drag.current = null
  }
  const onKeyDown = (e: KeyboardEvent<HTMLCanvasElement>) => {
    const step = 24
    const moves: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
    const move = moves[e.key]
    if (!move || !photo) return
    e.preventDefault()
    moveBy(...move)
  }

  // Busy always resets, even if drawing or encoding fails. The canvas is released: iOS caps total canvas memory.
  const makeFile = async () => {
    setBusy(true)
    const canvas = document.createElement('canvas')
    try {
      canvas.width = CARD_SIZES[size].width
      canvas.height = CARD_SIZES[size].height
      drawCard(canvas.getContext('2d')!, size, content, sticker, false)
      const file = await toFile(canvas)
      if (file) setResult({ url: URL.createObjectURL(file), key })
      return file
    } finally {
      canvas.width = canvas.height = 0
      setBusy(false)
    }
  }

  const canShare = typeof navigator.canShare === 'function'

  const share = async () => {
    const file = await makeFile()
    if (!file) return
    const data = { files: [file], title: event.name }
    if (navigator.canShare?.(data)) {
      try {
        await navigator.share(data)
      } catch {
        // Closing the share sheet is fine; the card stays below to save by hand.
      }
    }
  }

  const download = async () => {
    const file = await makeFile()
    if (!file) return
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = FILE_NAME
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }

  const hasName = name.trim() !== ''
  const ready = photo !== null && hasName && section !== ''
  const missing = ([[!photo, 'photo'], [!hasName, 'name'], [!section, 'section']] as const).filter(([gap]) => gap).map(([, word]) => word)
  const missingText = missing.length > 1 ? `${missing.slice(0, -1).join(', ')} and ${missing.at(-1)}` : missing[0]
  const { width, height } = CARD_SIZES[size]
  const frame = photoFrame(size)
  const openPicker = () => {
    if (!photo) fileRef.current?.click()
  }
  const nudge = ready ? 'cm-nudge' : ''

  return (
    <div className="relative isolate min-h-dvh overflow-x-clip bg-sky">
      <Flow tone="sky" />
      <header className="shell flex items-center justify-between gap-4 py-5">
        <a href="/" className="flex-none">
          <Picture image={images.logo} sizes="160px" eager className="h-8 w-auto" />
        </a>
        <a href="/" aria-label="Back to the site" title="Back to the site" className="btn-yellow grid size-12 place-items-center rounded-full border-[1.5px]">
          <ArrowIcon width={20} height={20} className="rotate-180" />
        </a>
      </header>

      <main className="shell pt-6 pb-24 md:pt-12">
        <p className="kicker" aria-hidden="true">
          cd ./card
        </p>
        <h1 className="display-2 mt-5">{card.title}</h1>
        <p className="lead mt-5">{card.lead}</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-8">
          <div
            style={{ '--ar': width / height } as CSSProperties}
            className="on-yellow rounded-[2rem] bg-yellow p-5 sm:p-8 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:self-start"
          >
            {/* Sized from the card's aspect, so the wrapper hugs the canvas and the drag area lines up with the frame. */}
            <div className={`relative ${cardWidth} ${photo ? 'cm-pop' : 'cm-idle'}`}>
              <canvas
                ref={canvasRef}
                width={width}
                height={height}
                role="img"
                aria-label={`Card preview. ${photo ? 'Drag the photo, or use the arrow keys, to move it.' : 'Choose a photo to start.'}`}
                tabIndex={photo ? 0 : -1}
                onClick={openPicker}
                onKeyDown={onKeyDown}
                className={`block h-auto w-full rounded-2xl border-[1.5px] border-ink/15 ${photo ? '' : 'cursor-pointer'}`}
              />
              <div
                aria-hidden="true"
                onClick={openPicker}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{
                  left: `${(frame.x / width) * 100}%`,
                  top: `${(frame.y / height) * 100}%`,
                  width: `${(frame.side / width) * 100}%`,
                  height: `${(frame.side / height) * 100}%`,
                  rotate: `${frame.tilt}rad`,
                }}
                className={`absolute ${photo ? 'cursor-grab touch-none active:cursor-grabbing' : 'cursor-pointer'}`}
              />
            </div>
            {/* Right under the preview, so the photo can be zoomed while watching it. */}
            <div className={`mt-3 flex items-center gap-3 ${cardWidth}`}>
              <label htmlFor="card-zoom" className="font-display text-sm font-semibold text-ink">
                Zoom
              </label>
              <input
                id="card-zoom"
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                disabled={!photo}
                aria-valuetext={`${Math.round(zoom * 100)}%`}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="h-11 min-w-0 flex-1 cursor-pointer accent-ink disabled:cursor-default disabled:opacity-40"
              />
            </div>
            <p className="mt-2 text-center text-sm font-semibold text-ink">{photo ? 'Drag the photo to move it.' : 'Tap the card to add your photo.'}</p>
          </div>

          <form className="on-light divide-y divide-ink/10 rounded-[2rem] bg-white p-6 sm:p-8 lg:col-span-5 lg:row-span-2 lg:row-start-1 lg:self-start" onSubmit={(e) => e.preventDefault()}>
            <div className={step}>
              <p>
                <StepTitle n={1} done={photo !== null}>
                  Your photo
                </StepTitle>
              </p>
              <input ref={fileRef} type="file" accept="image/*" onChange={choosePhoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
              <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-ink mt-4">
                <CameraIcon />
                {photo ? 'Change photo' : 'Choose a photo'}
              </button>
              <p className="mt-3 text-sm text-slate">{card.privacy}</p>
              {photoError && (
                <p role="alert" className="mt-2 text-sm font-semibold">
                  This file did not open as a photo. Try a JPG or PNG.
                </p>
              )}
            </div>

            <div className={step}>
              <label htmlFor="card-name" className="block">
                <StepTitle n={2} done={hasName}>
                  Your name
                </StepTitle>
              </label>
              <input
                id="card-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={32}
                autoComplete="name"
                className="mt-4 block min-h-13 w-full rounded-2xl border-[1.5px] border-ink/25 bg-white px-4 text-lg text-ink placeholder:text-slate/85 focus:border-ink"
                placeholder="As you want it on the card"
              />
            </div>

            <fieldset className={step}>
              <legend className="float-left mb-4 w-full">
                <StepTitle n={3} done={section !== ''}>
                  Your section
                </StepTitle>
              </legend>
              <div className="clear-left grid grid-cols-7 gap-2">
                {sections.map((s) => (
                  <label key={s} className={pill}>
                    <input type="radio" name="section" value={s} checked={section === s} onChange={() => setSection(s)} className="sr-only" />
                    {s}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={step}>
              <legend className="float-left mb-4 w-full">
                <StepTitle n={4}>Card size</StepTitle>
              </legend>
              <div className="clear-left grid grid-cols-2 gap-2">
                {(Object.keys(CARD_SIZES) as CardSize[]).map((s) => (
                  <label key={s} className={pill}>
                    <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} className="sr-only" />
                    {CARD_SIZES[s].label}
                  </label>
                ))}
              </div>
            </fieldset>
          </form>

          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-2">
            <div className="flex flex-wrap justify-center gap-3">
              {canShare && (
                <button type="button" onClick={share} disabled={!ready || busy} className={`btn btn-yellow disabled:opacity-50 ${nudge}`}>
                  <ShareIcon />
                  Share the card
                </button>
              )}
              <button type="button" onClick={download} disabled={!ready || busy} className={`btn btn-outline disabled:opacity-50 ${canShare ? '' : nudge}`}>
                Download the card
              </button>
            </div>
            {!ready && <p className="mt-4 text-center text-sm text-slate">Add your {missingText} first.</p>}

            {made && (
              <div className="relative mt-10 text-center">
                {burstDone !== made && (
                  // The last piece has the longest delay, so its end is the end of the burst.
                  <div className="cm-confetti" aria-hidden="true" onAnimationEnd={(e) => e.target === e.currentTarget.lastElementChild && setBurstDone(made)}>
                    {CONFETTI.map((vars, i) => (
                      <i key={i} style={vars} />
                    ))}
                  </div>
                )}
                <p role="status" className="relative font-display font-semibold">
                  Your card is ready. If the download did not start, press and hold the card to save it.
                </p>
                <img src={made} alt="Your finished photo card" width={width} height={height} className="cm-result relative mx-auto mt-5 h-auto max-h-[78dvh] w-auto max-w-full rounded-2xl" />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
