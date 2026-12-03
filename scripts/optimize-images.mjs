// Makes optimised copies of assets/ for the site. Run by hand: npm run images
import sharp from 'sharp'
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'assets'
const OUT = 'public/images'
const WHITE = '#ffffff'

const asset = (n) =>
  path.join(SRC, `WhatsApp Image 2026-12-02 at 11.02.47 PM${n ? ` (${n})` : ''}.jpeg`)

// Each step re-reads the buffer so operations run in the order written.
async function load(src, { extract, trim, pad } = {}) {
  let buf = await sharp(src).autoOrient().toBuffer()
  if (extract) buf = await sharp(buf).extract(extract).toBuffer()
  if (trim) buf = await sharp(buf).trim({ background: WHITE, threshold: 24 }).toBuffer()
  if (pad) buf = await sharp(buf).extend({ ...pad, background: WHITE }).toBuffer()
  return buf
}

async function webp(buf, name, widths, aspect, fit = 'contain') {
  for (const width of widths) {
    const height = aspect ? Math.round(width / aspect) : undefined
    const info = await sharp(buf)
      .resize({ width, height, fit, background: WHITE })
      .webp({ quality: 80, effort: 6 })
      .toFile(path.join(OUT, `${name}-${width}.webp`))
    console.log(`${name}-${width}.webp  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`)
  }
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
  const art = await sharp(await load(asset(22), { trim: true }))
    .resize({ width: photo.w, height: photo.h, fit: 'contain', background: WHITE })
    .toBuffer()
  return sharp(Buffer.from(svg))
    .composite([{ input: art, left: photo.x, top: photo.y }])
    .png()
    .toBuffer()
}

// The logo on a transparent background. pixel(r, g, b) returns [r, g, b, alpha].
async function logoCutout(pixel) {
  const { data, info } = await sharp(await load(asset(21), { trim: true }))
    .toColourspace('srgb')
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) out.set(pixel(data[i], data[i + 1], data[i + 2]), j)
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

// White logo for the dark hero: dark pixels turn white, the red accents stay red.
const lightLogo = () =>
  logoCutout((r, g, b) => {
    const red = r > 150 && r - g > 60 && r - b > 60
    const alpha = Math.min(255, Math.round((255 - Math.min(r, g, b)) * 1.25))
    return red ? [r, g, b, alpha] : [255, 255, 255, alpha]
  })

// The logo's own inks (navy, red, slate), measured from the artwork.
const INKS = [
  [22, 22, 74],
  [220, 25, 32],
  [98, 98, 122],
]

// Logo in its own colours for the yellow intro. Each pixel is read as one ink blended with white:
// the ink that explains it best gives the colour, and the blend amount gives the alpha.
const inkLogo = () =>
  logoCutout((r, g, b) => {
    let best = [0, 0, 0, 0]
    let bestErr = Infinity
    for (const ink of INKS) {
      const a = Math.min(1, Math.max(0, (765 - r - g - b) / (765 - ink[0] - ink[1] - ink[2])))
      const err = [r, g, b].reduce((sum, c, k) => sum + (c - (a * ink[k] + (1 - a) * 255)) ** 2, 0)
      if (err < bestErr) [best, bestErr] = [[...ink, a < 0.1 ? 0 : Math.round(a * 255)], err]
    }
    return best
  })

// Section group photo. Uses assets/section-photo-sample.* if it is there; otherwise a plain drawn stand-in.
async function sectionPhoto() {
  const file = (await readdir(SRC)).find((f) => /^section-photo-sample\.(png|jpe?g|webp)$/i.test(f))
  if (file) return load(path.join(SRC, file))
  console.log('section-photo-sample not found in assets/, drawing a stand-in')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1067">
    <rect width="1600" height="1067" fill="#0F0F38"/>
    <text x="800" y="545" fill="#A9B9F2" font-family="sans-serif" font-size="44" text-anchor="middle">Section group photo</text>
  </svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

async function icons() {
  // The "57'" part of the wordmark, on a white square.
  const mark = await load(asset(21), { extract: { left: 925, top: 270, width: 610, height: 280 }, trim: true })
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
}

async function main() {
  await mkdir(OUT, { recursive: true })

  // Identity and illustration
  await webp(await load(asset(), { trim: true, pad: { top: 24, left: 24, right: 24 } }), 'campus', [1280, 2560])
  await webp(await load(asset(), { extract: { left: 360, top: 820, width: 718, height: 266 }, trim: true }), 'bus', [640, 1280])
  await webp(await load(asset(21), { trim: true }), 'logo', [320, 640])
  await webp(await lightLogo(), 'logo-light', [320, 640])
  await webp(await inkLogo(), 'logo-ink', [640, 960, 1280])

  // Kit
  await webp(await load(asset(24), { trim: true }), 'kit-tshirt', [700, 1400])
  const kitPad = { top: 60, bottom: 60, left: 60, right: 60 }
  await webp(await load(asset(25), { extract: { left: 0, top: 0, width: 800, height: 800 }, trim: true, pad: kitPad }), 'kit-bottle', [400, 800], 4 / 5)
  await webp(await load(asset(25), { extract: { left: 800, top: 0, width: 800, height: 800 }, trim: true, pad: kitPad }), 'kit-keychain', [400, 800], 4 / 5)
  await webp(await frameMockup(), 'kit-frame', [400, 800], 4 / 5)

  // About sticker
  await webp(await load(asset(4), { trim: true, pad: { top: 40, bottom: 40, left: 40, right: 40 } }), 'sticker', [360, 720])

  // Section group photos (one stand-in for now), cropped to 3:2
  await webp(await sectionPhoto(), 'section-photo-sample', [800, 1600, 2400], 3 / 2, 'cover')

  // Gallery: banners, then posters. (7) and (9) are left out on purpose.
  for (const n of [2, 15]) await webp(await load(asset(n)), `banner-${n}`, [800, 1600])
  for (const n of [3, 5, 6, 8, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20]) {
    await webp(await load(asset(n)), `poster-${n}`, [600])
  }

  // Link preview image (JPEG for Facebook)
  await sharp(asset(2))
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
