import { useEffect, useState, type RefObject } from 'react'

/** True once the element comes within about one and a half screens of view. Used to set up animations lazily. */
export function useNearView(ref: RefObject<Element | null>) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || near) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '150% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, near])

  return near
}
