import { isPlaceholder } from '../lib/placeholder'
import { cx } from '../lib/cx'

/** Shows a value, styled as "to fill" when it is still a {placeholder}. */
export function Value({ text, className }: { text: string; className?: string }) {
  return <span className={cx(isPlaceholder(text) && 'todo', className)}>{text}</span>
}
