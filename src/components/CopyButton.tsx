import { useEffect, useState } from 'react'
import { copyText } from '../lib/clipboard'
import { isPlaceholder } from '../lib/placeholder'
import { cx } from '../lib/cx'
import { CheckIcon, CopyIcon } from './icons'

type Status = 'idle' | 'copied' | 'failed'

const TEXT: Record<Status, string> = { idle: 'Copy', copied: 'Copied', failed: 'Copy failed' }

interface Props {
  value: string
  /** What is copied, for screen readers, e.g. "bKash number". */
  label: string
  className?: string
}

export function CopyButton({ value, label, className }: Props) {
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const id = setTimeout(() => setStatus('idle'), 1800)
    return () => clearTimeout(id)
  }, [status])

  if (isPlaceholder(value)) return null

  const copy = async () => setStatus((await copyText(value)) ? 'copied' : 'failed')

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className={cx(
          'inline-flex min-h-10 flex-none items-center gap-1.5 rounded-md border border-current/25 px-3 text-sm font-semibold transition-colors hover:border-current active:translate-y-px',
          status === 'copied' && 'border-current',
          className,
        )}
      >
        {status === 'copied' ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
        <span aria-hidden="true">{TEXT[status]}</span>
      </button>
      <span role="status" className="sr-only">
        {status === 'copied' ? `${label} copied` : status === 'failed' ? 'Copy failed' : ''}
      </span>
    </>
  )
}
