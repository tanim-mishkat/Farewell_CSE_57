import { useEffect, useState } from 'react'
import { site } from '../data/site'
import { copyText } from '../lib/clipboard'
import { ShareIcon } from './icons'

type Status = 'idle' | 'copied' | 'failed'

const TEXT: Record<Status, string> = { idle: 'Share the site', copied: 'Link copied', failed: 'Copy failed' }

/** Opens the phone's share sheet. Where there is none (most desktops), copies the site link. */
export function ShareButton() {
  const [status, setStatus] = useState<Status>('idle')
  const url = `${site.meta.url}/`

  useEffect(() => {
    if (status === 'idle') return
    const id = setTimeout(() => setStatus('idle'), 1800)
    return () => clearTimeout(id)
  }, [status])

  const share = async () => {
    const data = { title: site.meta.title, text: site.share, url }
    if (navigator.share && navigator.canShare?.(data) !== false) {
      try {
        await navigator.share(data)
        return
      } catch (error) {
        // Closing the share sheet is not an error.
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    setStatus((await copyText(url)) ? 'copied' : 'failed')
  }

  return (
    <>
      <button type="button" onClick={share} className="link inline-flex items-center gap-2.5">
        <ShareIcon />
        {TEXT[status]}
      </button>
      <span role="status" className="sr-only">
        {status === 'copied' ? 'Site link copied' : status === 'failed' ? 'Copy failed' : ''}
      </span>
    </>
  )
}
