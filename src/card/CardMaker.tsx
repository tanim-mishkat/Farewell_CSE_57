import { useEffect, useRef, useState, type ChangeEvent, type KeyboardEvent, type PointerEvent } from 'react'
import { site } from '../data/site'
import type { CardBadge, CardPhase } from '../data/types'
import { formatDate } from '../lib/format'
import { CARD_PHASES, cardPhase } from '../lib/cardPhase'
import { useNow } from '../hooks/useNow'
import { Picture } from '../components/Picture'
import { CameraIcon, ShareIcon } from '../components/icons'
import { CARD_FONTS, CARD_SIZES, drawCard, photoOverflow, type CardContent, type CardSize, type Photo } from './draw'

const STICKER = '/images/farewell-sticker-720.webp'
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

const fieldLabel = 'block font-mono text-sm text-slate'
const pill =
  'flex min-h-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-ink/25 px-4 font-display font-semibold transition-colors duration-200 hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-blue'

export function CardMaker() {
  const { card, event, registration, sections, meta, images } = site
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
  const [override] = useState(phaseOverride)

  const now = useNow(60_000)
  const { phase: datePhase, days } = cardPhase(now, { closesAt: registration.closesAt, startsAt: event.startsAt, endsAt: event.endsAt })
  const phase = override ?? datePhase
  const { badge, line }: { badge: CardBadge; line: string } = card.phases[phase]
  const count = Math.max(days, 1)

  const content: CardContent = {
    photo,
    name,
    section,
    zoom,
    shift,
    badge: {
      above: badge.above,
      big: badge.big.replace('{days}', String(count)),
      below: count === 1 && badge.belowOne ? badge.belowOne : badge.below,
    },
    line,
    site: new URL(meta.url).host,
    date: formatDate(event.startsAt),
  }

  useEffect(() => {
    const img = new Image()
    img.onload = () => setSticker(img)
    img.src = STICKER
    Promise.all(CARD_FONTS.map((font) => document.fonts.load(font))).finally(() => setFontsReady(true))
  }, [])

  // Redraw the preview on every change. Before the fonts load it would flash system fonts, so it waits.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !fontsReady) return
    const id = requestAnimationFrame(() => drawCard(canvas.getContext('2d')!, size, content, sticker, true))
    return () => cancelAnimationFrame(id)
  })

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

  const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!photo) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, shift }
  }
  const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const ratio = CARD_SIZES[size].width / e.currentTarget.getBoundingClientRect().width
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

  const makeFile = async () => {
    const canvas = document.createElement('canvas')
    canvas.width = CARD_SIZES[size].width
    canvas.height = CARD_SIZES[size].height
    drawCard(canvas.getContext('2d')!, size, content, sticker, false)
    const file = await toFile(canvas)
    if (file) {
      if (result) URL.revokeObjectURL(result.url)
      setResult({ url: URL.createObjectURL(file), key })
    }
    return file
  }

  const canShare = typeof navigator.canShare === 'function'

  const share = async () => {
    setBusy(true)
    const file = await makeFile()
    setBusy(false)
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
    setBusy(true)
    const file = await makeFile()
    setBusy(false)
    if (!file) return
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = FILE_NAME
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  }

  const ready = photo !== null && name.trim() !== '' && section !== ''
  const { width, height } = CARD_SIZES[size]

  return (
    <div className="min-h-dvh bg-sky">
      <header className="shell flex items-center justify-between gap-4 py-5">
        <a href="/" className="flex-none">
          <Picture image={images.logo} sizes="160px" eager className="h-8 w-auto" />
        </a>
        <a href="/" className="link font-display font-medium">
          Back to the site
        </a>
      </header>

      <main className="shell pt-6 pb-24 md:pt-12">
        <p className="kicker" aria-hidden="true">
          cd ./card
        </p>
        <h1 className="display-2 mt-5">{card.title}</h1>
        <p className="lead mt-5">{card.lead}</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <form className="space-y-8 lg:col-span-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <p className={fieldLabel}>1. Your photo</p>
              <input ref={fileRef} type="file" accept="image/*" onChange={choosePhoto} className="sr-only" tabIndex={-1} aria-hidden="true" />
              <button type="button" onClick={() => fileRef.current?.click()} className="btn btn-ink mt-3">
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

            <div>
              <label htmlFor="card-name" className={fieldLabel}>
                2. Your name
              </label>
              <input
                id="card-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={32}
                autoComplete="name"
                className="mt-3 block min-h-13 w-full rounded-2xl border-[1.5px] border-ink/25 bg-white px-4 text-lg text-ink placeholder:text-slate/70 focus:border-ink"
                placeholder="As you want it on the card"
              />
            </div>

            <fieldset>
              <legend className={fieldLabel}>3. Your section</legend>
              <div className="mt-3 grid grid-cols-7 gap-2">
                {sections.map((s) => (
                  <label key={s} className={pill}>
                    <input type="radio" name="section" value={s} checked={section === s} onChange={() => setSection(s)} className="sr-only" />
                    {s}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className={fieldLabel}>4. Card size</legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(Object.keys(CARD_SIZES) as CardSize[]).map((s) => (
                  <label key={s} className={pill}>
                    <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} className="sr-only" />
                    {CARD_SIZES[s].label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="card-zoom" className={fieldLabel}>
                5. Zoom and move
              </label>
              <input
                id="card-zoom"
                type="range"
                min={1}
                max={3}
                step={0.01}
                value={zoom}
                disabled={!photo}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="mt-4 block w-full accent-blue disabled:opacity-40"
              />
              <p className="mt-2 text-sm text-slate">Drag the photo on the card to move it.</p>
            </div>
          </form>

          <div className="lg:col-span-7">
            <canvas
              ref={canvasRef}
              width={width}
              height={height}
              role="img"
              aria-label={`Card preview. ${photo ? 'Drag, or use the arrow keys, to move your photo.' : 'Choose a photo to start.'}`}
              tabIndex={photo ? 0 : -1}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onKeyDown={onKeyDown}
              className={`mx-auto block h-auto max-h-[78dvh] w-auto max-w-full rounded-2xl border-[1.5px] border-ink/15 ${photo ? 'cursor-grab touch-none active:cursor-grabbing' : ''}`}
            />

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {canShare && (
                <button type="button" onClick={share} disabled={!ready || busy} className="btn btn-yellow disabled:opacity-50">
                  <ShareIcon />
                  Share the card
                </button>
              )}
              <button type="button" onClick={download} disabled={!ready || busy} className="btn btn-outline disabled:opacity-50">
                Download the card
              </button>
            </div>
            {!ready && <p className="mt-4 text-center text-sm text-slate">Add your photo, name and section first.</p>}

            {made && (
              <div className="mt-10 text-center">
                <p role="status" className="font-display font-semibold">
                  Your card is ready. If the download did not start, press and hold the card to save it.
                </p>
                <img src={made} alt="Your finished photo card" width={width} height={height} className="mx-auto mt-5 h-auto max-h-[78dvh] w-auto max-w-full rounded-2xl" />
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
