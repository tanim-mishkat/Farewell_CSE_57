// Draws the photo card on a canvas. Sizes are in card pixels; the canvas is the card's full size.

export type CardSize = 'post' | 'story'

export const CARD_SIZES: Record<CardSize, { width: number; height: number; label: string }> = {
  post: { width: 1080, height: 1350, label: 'Post (4:5)' },
  story: { width: 1080, height: 1920, label: 'Story (9:16)' },
}

const C = {
  ink: '#16164A',
  night: '#0F0F38',
  blue: '#014EB8',
  periwinkleLight: '#A9B9F2',
  yellow: '#FECD06',
  paper: '#F6F3EC',
  sky: '#E2EDFF',
  slate: '#55566C',
  white: '#FFFFFF',
}
const DISPLAY = '"Mona Sans Variable", system-ui, sans-serif'
const SERIF = '"Instrument Serif", Georgia, serif'
const MONO = '"Geist Mono Variable", ui-monospace, monospace'

/** Fonts the card uses. Load them before drawing, or the canvas falls back to system fonts. */
export const CARD_FONTS = [`800 80px ${DISPLAY}`, `700 48px ${DISPLAY}`, `italic 400 48px ${SERIF}`, `500 32px ${MONO}`]

export interface Photo {
  source: CanvasImageSource
  width: number
  height: number
}

export interface CardContent {
  photo: Photo | null
  name: string
  section: string
  /** 1 fills the frame; larger zooms in. */
  zoom: number
  /** Where the photo sits inside the frame, -1 to 1 on each axis (0 is centred). */
  shift: { x: number; y: number }
  badge: { above?: string; big: string; below?: string }
  line: string
  /** Footer of the card. */
  site: string
  date: string
}

interface Layout {
  sticker: { y: number; w: number }
  photo: { y: number; size: number }
  name: number
  section: number
  band: { y: number; h: number }
}

const LAYOUTS: Record<CardSize, Layout> = {
  post: { sticker: { y: 46, w: 370 }, photo: { y: 392, size: 560 }, name: 1052, section: 1104, band: { y: 1150, h: 116 } },
  story: { sticker: { y: 150, w: 520 }, photo: { y: 650, size: 760 }, name: 1568, section: 1630, band: { y: 1686, h: 150 } },
}

const BORDER = 18
const TILT = (-3 * Math.PI) / 180
const BAR = 84

/** The photo frame's square in card pixels, before its tilt (radians). The preview puts its drag area here. */
export function photoFrame(size: CardSize) {
  const { y, size: side } = LAYOUTS[size].photo
  return { x: (CARD_SIZES[size].width - side) / 2, y, side, tilt: TILT }
}

/** How far the photo can move inside the frame, in card pixels, for the given zoom. */
export function photoOverflow(size: CardSize, photo: Photo, zoom: number) {
  const inner = LAYOUTS[size].photo.size - BORDER * 2
  const scale = Math.max(inner / photo.width, inner / photo.height) * zoom
  return { x: (photo.width * scale - inner) / 2, y: (photo.height * scale - inner) / 2 }
}

function setFont(ctx: CanvasRenderingContext2D, font: (px: number) => string, px: number, maxWidth: number, text: string) {
  let size = px
  ctx.font = font(size)
  while (size > 12 && ctx.measureText(text).width > maxWidth) {
    size -= 2
    ctx.font = font(size)
  }
  return size
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  // ctx.roundRect needs Safari 16; older Safari gets the same path from arcs.
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r)
    return
  }
  const radius = Math.min(r, w / 2, h / 2)
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function drawFrame(ctx: CanvasRenderingContext2D, layout: Layout, width: number, card: CardContent, preview: boolean) {
  const { size, y } = layout.photo
  const cx = width / 2
  const cy = y + size / 2
  const inner = size - BORDER * 2

  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(TILT)
  // A solid offset block behind the print, like a sticker on the posters.
  ctx.fillStyle = C.blue
  roundRect(ctx, -size / 2 + 16, -size / 2 + 16, size, size, 28)
  ctx.fill()
  ctx.fillStyle = C.white
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 5
  roundRect(ctx, -size / 2, -size / 2, size, size, 28)
  ctx.fill()
  ctx.stroke()

  ctx.save()
  roundRect(ctx, -inner / 2, -inner / 2, inner, inner, 14)
  ctx.clip()
  if (card.photo) {
    const { photo } = card
    const scale = Math.max(inner / photo.width, inner / photo.height) * card.zoom
    const w = photo.width * scale
    const h = photo.height * scale
    const dx = ((w - inner) / 2) * card.shift.x
    const dy = ((h - inner) / 2) * card.shift.y
    ctx.drawImage(photo.source, -w / 2 + dx, -h / 2 + dy, w, h)
  } else {
    ctx.fillStyle = C.paper
    ctx.fillRect(-inner / 2, -inner / 2, inner, inner)
    if (preview) {
      ctx.fillStyle = C.slate
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = `700 ${Math.round(size * 0.07)}px ${DISPLAY}`
      ctx.fillText('Add your photo', 0, 0)
    }
  }
  ctx.restore()
  ctx.restore()
}

function drawBadge(ctx: CanvasRenderingContext2D, layout: Layout, width: number, card: CardContent) {
  const { size, y } = layout.photo
  const r = size * 0.24
  const { above, big, below } = card.badge

  ctx.save()
  ctx.translate(width / 2 + size / 2 - r * 0.25, y + size - r * 0.9)
  ctx.rotate((8 * Math.PI) / 180)
  ctx.fillStyle = C.yellow
  ctx.strokeStyle = C.ink
  ctx.lineWidth = 6
  ctx.beginPath()
  ctx.arc(0, 0, r, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()

  ctx.fillStyle = C.ink
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const max = r * 1.55
  const lines: { text: string; font: (px: number) => string; px: number }[] = []
  if (above) lines.push({ text: above, font: (px) => `italic 400 ${px}px ${SERIF}`, px: r * 0.4 })
  lines.push({ text: big, font: (px) => `800 ${px}px ${DISPLAY}`, px: r * (/^\d+$/.test(big) ? 0.82 : 0.5) })
  if (below) lines.push({ text: below, font: (px) => `700 ${px}px ${DISPLAY}`, px: r * 0.2 })

  const sized = lines.map((line) => ({ ...line, px: setFont(ctx, line.font, Math.round(line.px), max, line.text) }))
  const gap = r * 0.04
  const height = sized.reduce((sum, line) => sum + line.px * 0.8, 0) + gap * (sized.length - 1)
  let baseline = -height / 2
  for (const line of sized) {
    baseline += line.px * 0.8
    ctx.font = line.font(line.px)
    ctx.fillText(line.text, 0, baseline)
    baseline += gap
  }
  ctx.restore()
}

/** Draws the whole card. preview: also draws hints for empty fields ("Add your photo", "Your name"). */
export function drawCard(ctx: CanvasRenderingContext2D, size: CardSize, card: CardContent, sticker: HTMLImageElement | null, preview: boolean) {
  const { width, height } = CARD_SIZES[size]
  const layout = LAYOUTS[size]

  ctx.save()
  ctx.fillStyle = C.sky
  ctx.fillRect(0, 0, width, height)

  // Top edge: blue with a yellow slant, as on the posters.
  ctx.fillStyle = C.blue
  ctx.fillRect(0, 0, width, 22)
  ctx.fillStyle = C.yellow
  ctx.beginPath()
  ctx.moveTo(width * 0.56, 0)
  ctx.lineTo(width * 0.86, 0)
  ctx.lineTo(width * 0.83, 22)
  ctx.lineTo(width * 0.53, 22)
  ctx.fill()

  // The sticker has a white background; multiply drops it into the sky colour.
  if (sticker) {
    const h = (layout.sticker.w * sticker.naturalHeight) / sticker.naturalWidth
    ctx.globalCompositeOperation = 'multiply'
    ctx.drawImage(sticker, (width - layout.sticker.w) / 2, layout.sticker.y, layout.sticker.w, h)
    ctx.globalCompositeOperation = 'source-over'
  }

  drawFrame(ctx, layout, width, card, preview)
  drawBadge(ctx, layout, width, card)

  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  const name = card.name.trim()
  if (name || preview) {
    ctx.fillStyle = name ? C.ink : 'rgba(85, 86, 108, 0.55)'
    setFont(ctx, (px) => `800 ${px}px ${DISPLAY}`, size === 'story' ? 84 : 76, width - 140, name || 'Your name')
    ctx.fillText(name || 'Your name', width / 2, layout.name)
  }
  ctx.fillStyle = C.slate
  ctx.font = `500 ${size === 'story' ? 36 : 32}px ${MONO}`
  ctx.fillText(card.section ? `CSE 57 · Section ${card.section}` : 'CSE 57', width / 2, layout.section)

  // The message band, resting on the bottom bar.
  const { y, h } = layout.band
  ctx.fillStyle = C.yellow
  ctx.fillRect(0, y, width, h)
  ctx.fillStyle = C.ink
  ctx.fillRect(0, y, width, 5)
  setFont(ctx, (px) => `800 ${px}px ${DISPLAY}`, size === 'story' ? 60 : 54, width - 120, card.line)
  ctx.textBaseline = 'middle'
  ctx.fillText(card.line, width / 2, y + h / 2 + 2)

  // Bottom bar: site address and date.
  ctx.fillStyle = C.night
  ctx.fillRect(0, height - BAR, width, BAR)
  ctx.font = `500 30px ${MONO}`
  ctx.textAlign = 'left'
  ctx.fillStyle = C.white
  ctx.fillText(card.site, 56, height - BAR / 2)
  ctx.textAlign = 'right'
  ctx.fillStyle = C.periwinkleLight
  ctx.fillText(card.date, width - 56, height - BAR / 2)
  ctx.restore()
}
