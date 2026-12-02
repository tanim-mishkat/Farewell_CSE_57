import type { Image } from '../data/types'

interface Props {
  image: Image
  sizes: string
  className?: string
  /** Load right away (above the fold). Everything else lazy loads. */
  eager?: boolean
}

export function Picture({ image, sizes, className, eager = false }: Props) {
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
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  )
}
