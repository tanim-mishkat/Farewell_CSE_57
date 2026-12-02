import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { cx } from '../lib/cx'
import { CloseIcon, MenuIcon } from './icons'
import { Picture } from './Picture'

const LINKS = [
  { id: 'included', label: 'Included' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venue', label: 'Venue' },
  { id: 'faq', label: 'FAQ' },
] as const

// Every section, so the indicator clears when none of the linked ones is in view.
const WATCHED = ['top', 'about', 'included', 'register', 'schedule', 'gallery', 'venue', 'committee', 'faq', 'footer']

export function Header({ open }: { open: boolean }) {
  const active = useActiveSection(WATCHED)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      toggleRef.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const links = LINKS.map((link) => (
    <li key={link.id}>
      <a
        href={`#${link.id}`}
        aria-current={active === link.id ? 'location' : undefined}
        onClick={() => setMenuOpen(false)}
        className="nav-link font-display font-semibold transition-colors hover:text-blue"
      >
        {link.label}
      </a>
    </li>
  ))

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex-none">
          <Picture image={site.images.logo} sizes="128px" eager className="h-7 w-auto md:h-8" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">{links}</ul>
        </nav>

        <div className="flex items-center gap-2">
          {open && (
            <a href="#register" className="btn btn-primary min-h-10 px-4 text-[0.95rem]">
              Register
            </a>
          )}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-md lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Main"
        hidden={!menuOpen}
        className={cx('border-t border-ink/10 lg:hidden', !menuOpen && 'hidden')}
      >
        <ul className="shell grid gap-4 py-5 text-lg">{links}</ul>
      </nav>
    </header>
  )
}
