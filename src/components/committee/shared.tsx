import { cx } from '../../lib/cx'

export function SectionPill({ children, className }: { children: string; className?: string }) {
  return <span className={cx('flex-none rounded-full bg-sky px-2.5 py-0.5 font-mono text-xs', className)}>{children}</span>
}
