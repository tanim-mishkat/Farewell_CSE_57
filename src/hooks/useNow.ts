import { useEffect, useState } from 'react'

/** Current time in ms, refreshed on each whole interval (e.g. every second). Stops refreshing while not enabled. */
export function useNow(intervalMs: number, enabled = true) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!enabled) return
    // The first tick is right away, so the time is fresh as soon as the hook is enabled.
    let id: ReturnType<typeof setTimeout>
    const tick = () => {
      setNow(Date.now())
      id = setTimeout(tick, intervalMs - (Date.now() % intervalMs))
    }
    id = setTimeout(tick, 0)
    return () => clearTimeout(id)
  }, [intervalMs, enabled])

  return now
}
