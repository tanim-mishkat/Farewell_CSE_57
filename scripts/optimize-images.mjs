// Makes optimised copies of assets/ for the site. Run by hand: npm run images
import sharp from 'sharp'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'assets'
const OUT = 'public/images'
const WHITE = '#ffffff'

const src = (file) => path.join(SRC, file)

// Each step re-reads the buffer so operations run in the order written.
async function load(file, { extract, trim, pad } = {}) {
  let buf = await sharp(file).autoOrient().toBuffer()
  if (extract) buf = await sharp(buf).extract(extract).toBuffer()
  if (trim) buf = await sharp(buf).trim({ background: WHITE, threshold: 24 }).toBuffer()
  if (pad) buf = await sharp(buf).extend({ ...pad, background: WHITE }).toBuffer()
  return buf
}

// Fails on any width that would enlarge the source: fix the widths here and in src/data/site.ts. Alpha is kept.
async function webp(buf, name, widths, { aspect, fit = 'contain', quality = 80, alphaQuality = 100 } = {}) {
  const { width: srcW, height: srcH } = await sharp(buf).metadata()
  for (const width of widths) {
    const height = aspect ? Math.round(width / aspect) : undefined
    const scale = height ? (fit === 'cover' ? Math.max : Math.min)(width / srcW, height / srcH) : width / srcW
    if (scale > 1) throw new Error(`${name}-${width}.webp would enlarge the ${srcW}x${srcH} source`)
    const info = await sharp(buf)
      .resize({ width, height, fit, background: WHITE })
      .webp({ quality, alphaQuality, effort: 6 })
      .toFile(path.join(OUT, `${name}-${width}.webp`))
    console.log(`${name}-${width}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`)
  }
}

// Lifts a light grey background pattern to pure white (near-white, low-colour pixels only),
// so the card's multiply blend drops it into the sky colour.
async function whiten(buf, floor = 205) {
  const { data, info } = await sharp(buf).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 3) {
    const lo = Math.min(data[i], data[i + 1], data[i + 2])
    const hi = Math.max(data[i], data[i + 1], data[i + 2])
    if (lo >= floor && hi - lo < 24) data[i] = data[i + 1] = data[i + 2] = 255
  }
  return sharp(data, { raw: info }).png().toBuffer()
}

// Placeholder photo frame: a drawn frame with the CSE57 lockup as the photo.
async function frameMockup() {
  const [w, h] = [800, 1000]
  const photo = { x: 164, y: 324, w: 472, h: 332 }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><filter id="s" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="12"/></filter></defs>
    <rect width="${w}" height="${h}" fill="${WHITE}"/>
    <ellipse cx="400" cy="748" rx="300" ry="14" fill="#16164A" opacity="0.22" filter="url(#s)"/>
    <rect x="90" y="250" width="620" height="480" rx="6" fill="#1E1E44"/>
    <rect x="98" y="258" width="604" height="464" rx="3" fill="none" stroke="#3A3A66" stroke-width="2"/>
    <rect x="124" y="284" width="552" height="412" fill="#FBFBFD"/>
    <rect x="124" y="284" width="552" height="412" fill="none" stroke="#DDE1EA" stroke-width="3"/>
    <rect x="${photo.x - 1}" y="${photo.y - 1}" width="${photo.w + 2}" height="${photo.h + 2}" fill="none" stroke="#D3D8E3" stroke-width="2"/>
  </svg>`
  // The Batch 57 collage stands in for the section group photo the frame will hold.
  const art = await sharp(await sectionPhoto())
    .resize({ width: photo.w, height: photo.h, fit: 'cover' })
    .toBuffer()
  return sharp(Buffer.from(svg))
    .composite([{ input: art, left: photo.x, top: photo.y }])
    .png()
    .toBuffer()
}

// The logo on a transparent background. pixel(r, g, b) returns [r, g, b, alpha].
async function logoCutout(pixel) {
  const { data, info } = await sharp(await load(src('brand-cse57-logo.jpeg'), { trim: true }))
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) out.set(pixel(data[i], data[i + 1], data[i + 2]), j)
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

// The logo's own inks (navy, red, slate), measured from the artwork.
const INKS = [
  [22, 22, 74],
  [220, 25, 32],
  [98, 98, 122],
]

// Logo in its own colours. Each pixel is read as one ink blended with white:
// the ink that explains it best gives the colour, and the blend amount gives the alpha.
function inkPixel(r, g, b) {
  let best = [0, 0, 0, 0]
  let bestErr = Infinity
  for (const ink of INKS) {
    const a = Math.min(1, Math.max(0, (765 - r - g - b) / (765 - ink[0] - ink[1] - ink[2])))
    const err = [r, g, b].reduce((sum, c, k) => sum + (c - (a * ink[k] + (1 - a) * 255)) ** 2, 0)
    if (err < bestErr) [best, bestErr] = [[...ink, a < 0.1 ? 0 : Math.round(a * 255)], err]
  }
  return best
}

const inkLogo = () => logoCutout(inkPixel)
const whiteLogo = () => logoCutout((r, g, b) => [255, 255, 255, inkPixel(r, g, b)[3]])

// The hero drawing as a negative: white lines on transparent. Alpha is the darkness, with a floor so the paper tone vanishes.
async function negativeDrawing(buf) {
  const { data, info } = await sharp(buf).greyscale().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4, 255)
  for (let i = 0; i < data.length; i++) {
    out[i * 4 + 3] = Math.min(255, Math.max(0, Math.round(((255 - data[i] - 18) * 255) / (255 - 18))))
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

// University logo for the night footer: the English part only, reversed (navy to white, grey to periwinkle-light, red kept).
// The vector has three flat colours, so the swap is done on the SVG text before rendering.
async function muLogoEnglish() {
  const svg = (await readFile(src('brand-mu-logo.svg'), 'utf8')).replace(/#24204D/gi, '#FFFFFF').replace(/#737A7F/gi, '#A9B9F2')
  const full = await sharp(Buffer.from(svg), { density: 300 }).png().toBuffer()
  const { width, height } = await sharp(full).metadata()
  const top = Math.round(height * 0.37) // just below the Bangla line
  const english = await sharp(full).extract({ left: 0, top, width, height: height - top }).png().toBuffer()
  return sharp(english).trim().png().toBuffer()
}

// Section group photo. Uses assets/photo-batch-57-collage.* if it is there; otherwise a plain drawn stand-in.
async function sectionPhoto() {
  const file = (await readdir(SRC)).find((f) => /^photo-batch-57-collage\.(png|jpe?g|webp)$/i.test(f))
  if (file) return load(path.join(SRC, file))
  console.log('photo-batch-57-collage not found in assets/, drawing a stand-in')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1600">
    <rect width="2400" height="1600" fill="#0F0F38"/>
    <text x="1200" y="816" fill="#A9B9F2" font-family="sans-serif" font-size="66" text-anchor="middle">Section group photo</text>
  </svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

async function icons() {
  // The "57'" part of the wordmark, on a white square.
  const mark = await load(src('brand-cse57-logo.jpeg'), { extract: { left: 925, top: 270, width: 610, height: 280 }, trim: true })
  const { width, height } = await sharp(mark).metadata()
  const side = Math.round(Math.max(width, height) * 1.18)
  const square = await sharp(mark)
    .extend({
      top: Math.floor((side - height) / 2),
      bottom: Math.ceil((side - height) / 2),
      left: Math.floor((side - width) / 2),
      right: Math.ceil((side - width) / 2),
      background: WHITE,
    })
    .toBuffer()
  for (const [name, size] of [['icon-32', 32], ['icon-192', 192], ['apple-touch-icon', 180]]) {
    await sharp(square).resize(size, size).png().toFile(path.join('public', `${name}.png`))
    console.log(`${name}.png  ${size}x${size}`)
  }
  // favicon.ico with 16, 32 and 48 px PNGs inside: the file Google and browsers fall back to (Google's minimum is 48 px).
  const sizes = [16, 32, 48]
  await writeFile(path.join('public', 'favicon.ico'), ico(await Promise.all(sizes.map((s) => sharp(square).resize(s, s).png().toBuffer())), sizes))
  console.log('favicon.ico  16, 32, 48')
}

// An ICO file whose entries are PNGs: a 6-byte header, a 16-byte entry per image, then the images.
function ico(pngs, sizes) {
  const head = Buffer.alloc(6 + 16 * pngs.length)
  head.writeUInt16LE(1, 2)
  head.writeUInt16LE(pngs.length, 4)
  let offset = head.length
  pngs.forEach((png, i) => {
    const at = 6 + 16 * i
    head.writeUInt8(sizes[i] % 256, at)
    head.writeUInt8(sizes[i] % 256, at + 1)
    head.writeUInt16LE(1, at + 4)
    head.writeUInt16LE(32, at + 6)
    head.writeUInt32LE(png.length, at + 8)
    head.writeUInt32LE(offset, at + 12)
    offset += png.length
  })
  return Buffer.concat([head, ...pngs])
}

async function main() {
  await mkdir(OUT, { recursive: true })

  // Identity and illustration
  const campus = await load(src('art-campus-bus-drawing.jpeg'), { trim: true, pad: { top: 24, left: 24, right: 24 } })
  await webp(campus, 'campus-drawing', [1280, 2304])
  await webp(await negativeDrawing(campus), 'campus-drawing-negative', [1280, 2304], { alphaQuality: 60 })
  await webp(await inkLogo(), 'logo-cse57', [320, 640])
  await webp(await whiteLogo(), 'logo-cse57-white', [320, 640])
  await webp(await muLogoEnglish(), 'mu-logo-english', [960, 1920, 2880])

  // Kit (The Last Commit mockups, 1280x640). The bottle sheet is split at x 528, in the gap between
  // the bottles (end at 473) and the keychains (start at 584), not at the middle, which cuts a keychain.
  await webp(await load(src('kit-tshirt-the-last-commit.jpeg'), { trim: true }), 'kit-tshirt-the-last-commit', [700, 960])
  const kitPad = { top: 60, bottom: 60, left: 60, right: 60 }
  const kitSrc = src('kit-bottle-and-keychain-the-last-commit.jpeg')
  await webp(await load(kitSrc, { extract: { left: 0, top: 0, width: 528, height: 640 }, trim: true, pad: kitPad }), 'kit-bottle-two-sides', [400, 500], { aspect: 4 / 5 })
  await webp(await load(kitSrc, { extract: { left: 528, top: 0, width: 752, height: 640 }, trim: true, pad: kitPad }), 'kit-keychain-two-sides', [400, 520], { aspect: 4 / 5 })
  await webp(await frameMockup(), 'kit-photo-frame', [400, 800], { aspect: 4 / 5 })

  // The Last Commit artwork, cut from its patterned square with a margin
  const lastCommit = await load(src('poster-the-last-commit-2022-26.jpeg'), { extract: { left: 586, top: 654, width: 2945, height: 2708 } })
  // Card page sticker: the pattern whitened away, then trimmed
  const sticker = await sharp(await whiten(lastCommit)).trim({ background: WHITE, threshold: 24 }).extend({ top: 40, bottom: 40, left: 40, right: 40, background: WHITE }).toBuffer()
  await webp(sticker, 'sticker-the-last-commit', [360, 720, 1080])
  // Intro and About poster
  await webp(lastCommit, 'farewell-poster', [360, 720, 1080], { quality: 72 })

  // Section group photos: the stand-in, cropped to 3:2
  await webp(await sectionPhoto(), 'batch-57-collage', [800, 1200, 1600, 2400], { aspect: 3 / 2, fit: 'cover' })
  // Real section photos, kept whole so no one at the edge is cut off. 1200 serves most phones; quality 72 keeps tab changes quick.
  await webp(await load(src('photo-section-ab.jpeg')), 'section-ab', [898])
  await webp(await load(src('photo-section-c.jpeg')), 'section-c', [800, 1200, 1600, 2137], { quality: 72 })
  // Cropped to 3:2 (100 px off the top, 233 px of floor off the bottom) so it fills the frame.
  await webp(await load(src('photo-section-d.jpeg'), { extract: { left: 0, top: 100, width: 4000, height: 2667 } }), 'section-d', [800, 1200, 1600, 2400], { quality: 72 })
  await webp(await sharp(await load(src('photo-section-e.png'))).flatten({ background: WHITE }).toBuffer(), 'section-e', [800, 1200, 1600, 2400], { quality: 72 })
  await webp(await load(src('photo-section-fg-final.jpeg')), 'section-fg', [800, 1200, 1600, 2400], { quality: 72 })

  // Campus photos
  await webp(await load(src('photo-campus-building.jpeg')), 'campus-building', [800, 1600], { quality: 72 })

  // Sample card avatars (Open Peeps via DiceBear, CC0), rendered at 2x so the card frame stays sharp
  for (const n of [1, 2]) await webp(await sharp(src(`art-avatar-sample-${n}.svg`), { density: 144 }).png().toBuffer(), `avatar-sample-${n}`, [800])

  // Gallery: banners, then posters. The rooster posters, poster-coming-soon-copy and the -lowres copies are left out on purpose.
  await webp(await load(src('banner-the-last-commit-2022-26.jpeg')), 'banner-the-last-commit-2022-26', [800, 1280])
  await webp(await load(src('banner-farewell-party-2027.jpeg')), 'banner-farewell-party-2027', [800, 1600])
  const posters = [
    'poster-the-last-commit-2022-26',
    'poster-note-to-self',
    'poster-breaking-news',
    'poster-the-last-commit-coming-soon',
    'poster-the-last-commit-register-now',
    'poster-registration-going-on',
    'poster-curtain-reveal',
    'poster-warning-signs',
    'poster-time-to-move-on',
    'poster-the-last-commit-9-january',
    'poster-cse57-2027-square',
    'poster-cse57-campus-square',
    'poster-farewell-party-2027-square',
    'poster-coming-soon-ribbon',
    'poster-farewell-party-green',
  ]
  for (const name of posters) await webp(await load(src(`${name}.jpeg`)), name, [600])

  // Link preview image (JPEG for Facebook). The 1280x480 banner is scaled up slightly to fill 1200x630.
  await sharp(src('banner-the-last-commit-2022-26.jpeg'))
    .resize(1200, 630, { fit: 'cover', position: 'right' })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path.join('public', 'og-image.jpg'))
  console.log('og-image.jpg  1200x630')

  await icons()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
