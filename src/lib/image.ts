import type { Image } from '../data/types'

/** The srcset for an image's WebP copies, e.g. "/images/x-800.webp 800w, ...". */
export const srcSetOf = (image: Image) => image.widths.map((w) => `${image.src}-${w}.webp ${w}w`).join(', ')
