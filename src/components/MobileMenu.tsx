import { useEffect, useRef } from 'react'
import { site } from '../data/site'
import { cx } from '../lib/cx'
import { CloseIcon } from './icons'
import { Picture } from './Picture'

interface Props {
  open: boolean
  links: readonly { id: string; label: string }[]
  active: string | null
  registerOpen: boolean
  /** restoreFocus: move focus back to the menu button (not wanted when the page is jumping to a section). */
  onClose: (restoreFocus?: boolean) => void
}

const html = () => document.documentElement
const FOCUSABLE = 'a[href], button:not([disabled])'

/** Full-screen menu for phones and tablets. */
export function MobileMenu({ open, links, active, registerOpen, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  })

  useEffect(() => {
    if (!open) return
    html().classList.add('menu-open')
    // Hide everything behind from screen readers too (aria-modal alone is not honoured everywhere).
    // Skip anything already inert, so closing leaves it as it was.
    const behind = [...(panel.current?.parentElement?.children ?? [])].filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== panel.current && !el.inert,
    )
    behind.forEach((el) => (el.inert = true))
    closeButton.current?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current(true)
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const items = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      const first = items[0]
      const last = items.at(-1)
      const inside = panel.current.contains(document.activeElement)
      if (e.shiftKey && (!inside || document.activeElement === first)) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && (!inside || document.activeElement === last)) {
        e.preventDefault()
        first?.focus()
      }
    }
    // The menu is for small screens: close it if the window grows to the desktop layout.
    const wide = window.matchMedia('(min-width: 64rem)')
    const onWide = () => {
      if (wide.matches) onCloseRef.current()
    }

    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      html().classList.remove('menu-open')
      behind.forEach((el) => (el.inert = false))
    }
  }, [open])

  // Unlock the page before the click's default jump, so the scroll to the section is not blocked.
  const choose = () => {
    html().classList.remove('menu-open')
    onClose()
  }

  const rise = (i: number) => ({ transitionDelay: open ? `${150 + i * 60}ms` : '0ms' })
  const riseClass = cx(
    'transition-[opacity,translate] duration-500 ease-out-expo motion-reduce:transition-none',
    open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
  )

  return (
    <div
      ref={panel}
      id="mobile-nav"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      data-lenis-prevent
      inert={!open}
      className={cx(
        'on-dark fixed inset-0 z-60 overflow-y-auto overscroll-contain bg-night text-white lg:hidden',
        'duration-500 ease-out-expo motion-reduce:transition-none',
        // Visible at once on open (so the close button can take focus), hidden only after the slide out.
        open ? 'visible translate-x-0 transition-[translate]' : 'invisible translate-x-full transition-[translate,visibility]',
      )}
    >
      <div className="flex min-h-full flex-col">
        <div className="shell grid h-18 flex-none grid-cols-[1fr_auto_1fr] items-center gap-6">
          <span aria-hidden="true" />
          <a href="#top" onClick={choose} className="flex-none">
            <Picture image={site.images.logoWhite} sizes="140px" className="h-7 w-auto md:h-8" />
          </a>
          <button
            ref={closeButton}
            type="button"
            aria-label="Close menu"
            onClick={() => onClose(true)}
            className="inline-flex size-11 items-center justify-center justify-self-end rounded-full"
          >
            <CloseIcon />
          </button>
        </div>

        <nav aria-label="Main" className="shell flex flex-1 flex-col pt-6 pb-8">
          <ul className="space-y-1">
            {links.map((link, i) => (
              <li key={link.id} style={rise(i)} className={riseClass}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                  onClick={choose}
                  className="flex min-h-14 items-center gap-4 rounded-full px-5 py-2 font-display text-4xl leading-none font-semibold tracking-[-0.03em] transition-colors duration-200 hover:bg-yellow hover:text-ink aria-[current=location]:bg-yellow aria-[current=location]:text-ink sm:text-5xl"
                >
                  <span aria-hidden="true" className="w-7 flex-none font-mono text-sm font-normal tracking-normal opacity-60">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div style={rise(links.length)} className={cx('mt-auto flex flex-col gap-3 pt-10', riseClass)}>
            {registerOpen && (
              <a href="#register" onClick={choose} className="btn btn-yellow min-h-14 w-full text-lg">
                Register
              </a>
            )}
            <a href="/card/" className="btn btn-outline min-h-14 w-full text-lg">
              Make your photo card
            </a>
          </div>
        </nav>
      </div>
    </div>
  )
}
