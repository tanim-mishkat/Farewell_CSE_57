import { useEffect, useState } from 'react'

/** Current time in ms, refreshed on each whole interval (e.g. every second). Stops refreshing while not enabled. */
export function useNow(intervalMs: number, enabled = true) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!enabled) return
    let id: ReturnType<typeof setTimeout>
    const schedule = () => {
      id = setTimeout(() => {
        setNow(Date.now())
        schedule()
      }, intervalMs - (Date.now() % intervalMs))
    }
    schedule()
    return () => clearTimeout(id)
  }, [intervalMs, enabled])

  return now
}
