import type { AnchorHTMLAttributes } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

/** A link that drifts toward the mouse pointer. */
export function MagneticLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useMagnetic<HTMLAnchorElement>()
  return <a ref={ref} {...props} />
}
