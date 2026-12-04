import { useEffect, useState } from 'react'

// Browsers fire a setTimeout longer than about 24.8 days at once, so long waits are split into daily checks.
const MAX_WAIT = 86_400_000

/** True until the given moment has passed. Flips once, on time, without re-rendering in between. */
export function useBefore(iso: string) {
  const at = Date.parse(iso)
  const [before, setBefore] = useState(() => Date.now() <= at)

  useEffect(() => {
    if (!before) return
    let id = 0
    const check = () => {
      window.clearTimeout(id)
      const left = at - Date.now()
      if (left < 0) setBefore(false)
      else id = window.setTimeout(check, Math.min(left + 1, MAX_WAIT))
    }
    // A sleeping phone delays timers, so check again when the page comes back.
    const onShow = () => {
      if (document.visibilityState === 'visible') check()
    }
    id = window.setTimeout(check, Math.min(at - Date.now() + 1, MAX_WAIT))
    document.addEventListener('visibilitychange', onShow)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener('visibilitychange', onShow)
    }
  }, [at, before])

  return before
}
