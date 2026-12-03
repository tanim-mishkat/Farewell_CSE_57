import type { Image } from '../data/types'

interface Props {
  image: Image
  sizes: string
  className?: string
  /** Load right away (above the fold). Everything else lazy loads. */
  eager?: boolean
  /** Fetch ahead of other requests. Defaults to on for eager images. */
  priority?: boolean
}

export function Picture({ image, sizes, className, eager = false, priority = eager }: Props) {
  const srcSet = image.widths.map((w) => `${image.src}-${w}.webp ${w}w`).join(', ')
  return (
    <img
      src={`${image.src}-${image.widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  )
}
