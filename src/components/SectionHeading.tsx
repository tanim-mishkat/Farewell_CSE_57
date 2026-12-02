import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import { cx } from '../lib/cx'

interface Props {
  id: string
  children: ReactNode
  className?: string
}

export function SectionHeading({ id, children, className }: Props) {
  const [ref, inView] = useInView<HTMLHeadingElement>()
  return (
    <h2 id={id} ref={ref} data-inview={inView} className={cx('reveal section-title', className)}>
      {children}
    </h2>
  )
}
