import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { ScrollTrigger, useGSAP } from '../lib/gsap'
import { cx } from '../lib/cx'
import { CloseIcon, MenuIcon } from './icons'
import { MagneticLink } from './MagneticLink'
import { Picture } from './Picture'

const LINKS = [
  { id: 'included', label: 'Included' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'batch', label: 'Batch' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venue', label: 'Venue' },
  { id: 'faq', label: 'FAQ' },
] as const

// Every section, so the indicator clears when none of the linked ones is in view.
const WATCHED = ['top', 'about', 'numbers', 'included', 'register', 'schedule', 'batch', 'gallery', 'venue', 'committee', 'faq', 'footer']

export function Header({ open }: { open: boolean }) {
  const active = useActiveSection(WATCHED)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuOpenRef = useRef(menuOpen)

  useEffect(() => {
    menuOpenRef.current = menuOpen
    if (headerRef.current) headerRef.current.dataset.scrolled = String(window.scrollY > 24 || menuOpen)
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Solid after the first scroll; hides while scrolling down, returns when scrolling up.
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const header = headerRef.current
        if (!header) return
        const y = self.scroll()
        header.dataset.scrolled = String(y > 24 || menuOpenRef.current)
        header.dataset.hidden = String(self.direction === 1 && y > 480 && !menuOpenRef.current)
      },
    })
  })

  const links = LINKS.map((link) => (
    <li key={link.id}>
      <a
        href={`#${link.id}`}
        aria-current={active === link.id ? 'location' : undefined}
        onClick={() => setMenuOpen(false)}
        className="nav-link font-display font-medium transition-colors hover:text-blue"
      >
        {link.label}
      </a>
    </li>
  ))

  return (
    <header
      ref={headerRef}
      data-hidden="false"
      className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent"
    >
      <div className="shell flex h-18 items-center justify-between gap-6">
        <a href="#top" className="flex-none">
          <Picture image={site.images.logo} sizes="140px" eager priority={false} className="logo-dark h-7 w-auto mix-blend-multiply md:h-8" />
          <Picture image={site.images.logoLight} sizes="140px" eager className="logo-light h-7 w-auto md:h-8" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">{links}</ul>
        </nav>

        <div className="flex items-center gap-2">
          {open && (
            <MagneticLink href="#register" className="btn btn-primary min-h-11 px-5 text-[0.95rem]">
              Register
            </MagneticLink>
          )}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex size-11 items-center justify-center rounded-full lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      <nav id="mobile-nav" aria-label="Main" hidden={!menuOpen} className={cx('lg:hidden', !menuOpen && 'hidden')}>
        <ul className="shell grid gap-5 pt-2 pb-8 text-2xl">{links}</ul>
      </nav>
    </header>
  )
}
