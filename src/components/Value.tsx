import { isPlaceholder } from '../lib/placeholder'
import { cx } from '../lib/cx'
import { Rich } from './Rich'

/** Shows a value, styled as "to fill" when it is still a {placeholder}. Otherwise **marks** show as key details. */
export function Value({ text, className }: { text: string; className?: string }) {
  const todo = isPlaceholder(text)
  return <span className={cx(todo && 'todo', className)}>{todo ? text : <Rich text={text} />}</span>
}
