import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Collections', href: '/collections', num: '01' },
    { name: 'Craftsmanship', href: '/craftsmanship', num: '02' },
    { name: 'Our Story', href: '/story', num: '03' },
    { name: 'Journal', href: '/journal', num: '04' },
    { name: 'Contact', href: '/contact', num: '05' },
    { name: 'Design System', href: '/design-system', num: 'DS' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy/95 backdrop-blur-md border-b border-silver/20 py-4'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <a href="/" className="flex flex-col">
          <span className="font-serif text-2xl tracking-wide text-bone">VÉRAN</span>
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-silver -mt-1">
            Horology Geneva
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-xs uppercase tracking-[0.12em] text-silver hover:text-bone transition-colors"
            >
              <span className="text-copper mr-1.5">{link.num}</span>
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA / Sound state */}
        <div className="hidden lg:flex items-center space-x-6">
          <a
            href="/contact"
            className="px-6 py-2.5 border border-copper text-bone font-mono text-xs uppercase tracking-[0.12em] hover:bg-copper hover:text-navy transition-all duration-300"
          >
            Acquisition
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-bone font-mono text-xs uppercase tracking-[0.12em] p-2 focus:outline-none"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? '[ CLOSE ]' : '[ MENU ]'}
        </button>
      </div>

      {/* Mobile Fullscreen Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 h-dvh bg-navy z-50 flex flex-col overflow-y-auto px-6 py-8 lg:hidden animate-fade-in">
          <div className="flex justify-between items-center border-b border-silver/20 pb-4 shrink-0">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-silver">NAVIGATION</span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.12em] text-copper p-2"
            >
              [ CLOSE ]
            </button>
          </div>

          <nav className="flex flex-col space-y-4 my-auto py-6 shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-bone hover:text-copper transition-colors flex items-baseline justify-between"
                style={{ fontSize: 'clamp(2rem, 5.5vh, 3.2rem)' }}
              >
                <span>{link.name}</span>
                <span className="font-mono text-xs text-silver">{link.num}</span>
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-silver/20 flex justify-between items-center font-mono text-xs text-silver shrink-0">
            <span>GENEVA / LE LOCLE</span>
            <span>© 2026</span>
          </div>
        </div>
      )}
    </header>
  )
}
