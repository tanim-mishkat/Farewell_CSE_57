import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'

const hold = (held: boolean) => (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.dataset.held = String(held)
}

const press = (e: PointerEvent<HTMLElement>) => {
  e.currentTarget.dataset.pointer = e.pointerType
  hold(true)(e)
}

/**
 * Spread on a looping row: pressing (or hovering with a mouse) sets data-held="true",
 * which pauses the CSS loop through a group-data-[held=true] variant.
 */
export const holdToPause = {
  onPointerDown: press,
  onPointerEnter: (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse') hold(true)(e)
  },
  onPointerUp: (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') hold(false)(e)
  },
  onPointerCancel: hold(false),
  onPointerLeave: hold(false),
  // A long press on a photo would open the phone's image menu and end the hold. Right-click still works.
  onContextMenu: (e: MouseEvent<HTMLElement>) => {
    const pointer = e.currentTarget.dataset.pointer
    if (pointer === 'touch' || pointer === 'pen') e.preventDefault()
  },
}

const KEYS: Record<string, (i: number, n: number) => number> = {
  ArrowRight: (i, n) => (i + 1) % n,
  ArrowLeft: (i, n) => (i - 1 + n) % n,
  Home: () => 0,
  End: (_, n) => n - 1,
}

/** Arrow, Home and End keys inside a role="tablist": selects and focuses the new tab. */
export function onTabKey(e: KeyboardEvent<HTMLElement>, index: number, count: number, select: (i: number) => void) {
  const move = KEYS[e.key]
  if (!move || e.altKey || e.ctrlKey || e.metaKey) return
  e.preventDefault()
  const next = move(index, count)
  select(next)
  e.currentTarget.closest('[role="tablist"]')?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus()
}
