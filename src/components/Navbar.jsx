import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: '~',        href: '#hero'    },
  { label: 'about',    href: '#about'   },
  { label: 'skills',   href: '#skills'  },
  { label: 'projects', href: '#projects'},
  { label: 'dsa',      href: '#dsa'     },
  { label: 'contact',  href: '#contact' },
]

export default function Navbar() {
  const [open,     setOpen]     = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-bg/90 backdrop-blur border-b border-border' : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-5xl mx-auto px-4 md:px-6 h-12 flex items-center justify-between"
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <a href="#hero" className="text-green font-semibold text-sm hover:opacity-80 transition-opacity">
          krishna<span className="text-blue">@</span>portfolio
          <span className="text-muted">:~$</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                className="px-3 py-1 text-xs text-muted hover:text-green transition-colors rounded"
              >
                ./{label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-muted hover:text-green transition-colors p-1"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden bg-panel border-b border-border px-4 py-3">
          <ul className="flex flex-col gap-2" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={handleLink}
                  className="block text-sm text-muted hover:text-green transition-colors py-1"
                >
                  <span className="text-blue">$</span> cd ./{label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
