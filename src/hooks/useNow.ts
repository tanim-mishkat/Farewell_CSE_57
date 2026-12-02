import { useEffect, useState } from 'react'

/** Current time in ms, refreshed on each whole interval (e.g. every second). */
export function useNow(intervalMs: number) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>
    const schedule = () => {
      id = setTimeout(() => {
        setNow(Date.now())
        schedule()
      }, intervalMs - (Date.now() % intervalMs))
    }
    schedule()
    return () => clearTimeout(id)
  }, [intervalMs])

  return now
}
