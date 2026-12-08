import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import { MenuIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { MobileMenu } from './MobileMenu'
import { Picture } from './Picture'

const LINKS = [
  { id: 'included', label: 'Included' },
  { id: 'card', label: 'Your card' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'posters', label: 'Posters' },
  { id: 'venue', label: 'Venue' },
  { id: 'faq', label: 'FAQ' },
] as const

// Every section, so the indicator clears when none of the linked ones is in view.
const WATCHED = ['top', 'about', 'numbers', 'included', 'register', 'card', 'schedule', 'gallery', 'posters', 'venue', 'committee', 'faq', 'footer']

export function Header({ open }: { open: boolean }) {
  const active = useActiveSection(WATCHED)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  useEffect(() => {
    if (headerRef.current) headerRef.current.dataset.scrolled = String(window.scrollY > 24)
  }, [])

  // Solid after the first scroll; hides while scrolling down, returns when scrolling up.
  // refresh() measures at scroll 0, so onRefresh sets the bar again once the scroll is restored.
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const header = headerRef.current
        if (!header) return
        const y = self.scroll()
        header.dataset.scrolled = String(y > 24)
        header.dataset.hidden = String(self.direction === 1 && y > 480)
      },
      onRefresh: (self) => {
        if (headerRef.current) headerRef.current.dataset.scrolled = String(self.scroll() > 24)
      },
    })
  })

  const closeMenu = (restore = false) => {
    restoreFocus.current = restore
    setMenuOpen(false)
  }

  // The header is inert while the menu is open. The menu's cleanup lifts that before this effect runs.
  useEffect(() => {
    if (menuOpen || !restoreFocus.current) return
    restoreFocus.current = false
    toggleRef.current?.focus()
  }, [menuOpen])

  return (
    <>
      <header ref={headerRef} data-hidden="false" className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent">
        <div className="shell grid h-18 grid-cols-[1fr_auto_1fr] items-center gap-6 lg:flex lg:justify-between">
          <span aria-hidden="true" className="lg:hidden" />
          <a href="#top" className="flex-none">
            <Picture image={site.images.logo} sizes="140px" eager priority={false} className="h-7 w-auto md:h-8" />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={active === link.id ? 'location' : undefined}
                    className="nav-link inline-block rounded-full px-3.5 py-1.5 font-display font-medium transition-colors duration-200 hover:bg-yellow hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            {open && (
              <MagneticLink href="#register" className="btn btn-primary hidden min-h-11 px-5 text-[0.95rem] lg:inline-flex">
                Register
              </MagneticLink>
            )}
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="inline-flex size-11 items-center justify-center rounded-full lg:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} links={LINKS} active={active} registerOpen={open} onClose={closeMenu} />
    </>
  )
}
