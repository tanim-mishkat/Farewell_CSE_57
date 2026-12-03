import { formatPhone } from '../lib/format'
import { isPlaceholder } from '../lib/placeholder'
import { cx } from '../lib/cx'
import { Value } from './Value'

/** "+880 1314-728637" or "01314728637" -> "01314728637"; null if not a Bangladesh mobile number. */
const toLocal = (number: string) => {
  const local = number.replace(/\D/g, '').replace(/^880/, '0')
  return /^01\d{9}$/.test(local) ? local : null
}

/** A Bangladesh phone number that calls on tap. Placeholders show as "to fill"; anything else as plain text. */
export function Phone({ number, className }: { number: string; className?: string }) {
  const local = isPlaceholder(number) ? null : toLocal(number)
  if (!local) return <Value text={number} className={cx('tabular-nums', className)} />
  return (
    <a
      href={`tel:+88${local}`}
      className={cx('whitespace-nowrap tabular-nums underline decoration-current/30 underline-offset-4 hover:decoration-current', className)}
    >
      {formatPhone(local)}
    </a>
  )
}
