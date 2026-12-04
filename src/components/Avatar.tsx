import type { Image } from '../data/types'
import { cx } from '../lib/cx'
import { Picture } from './Picture'

/** "Md. Tanimur Rahman Mishkat" -> "TM". Titles such as "Md." are skipped. */
function initials(name: string) {
  const words = name.split(/\s+/).filter((w) => w && !w.endsWith('.'))
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? words.at(-1)![0] : ''
  return (first + last).toUpperCase()
}

/** A round photo of a person, or their initials until the photo arrives. */
export function Avatar({ name, photo, className }: { name: string; photo?: Image; className?: string }) {
  if (photo) return <Picture image={{ ...photo, alt: '' }} sizes="96px" className={cx('flex-none rounded-full object-cover', className)} />
  return (
    <span aria-hidden="true" className={cx('grid flex-none place-items-center rounded-full font-display font-bold tracking-[-0.02em]', className)}>
      {initials(name)}
    </span>
  )
}
