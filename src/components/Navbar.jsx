import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Menu', 'Story', 'Roastery', 'Locations', 'Journal']

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream-50/95 backdrop-blur-sm shadow-sm border-b border-cream-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex flex-col leading-none">
          <span className="font-display text-2xl font-semibold text-espresso-600 tracking-tight">
            Grounded
          </span>
          <span className="font-sans text-[10px] tracking-[0.25em] text-espresso-400 uppercase">
            Specialty Coffee
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="nav-link font-sans text-sm tracking-widest uppercase text-espresso-500 hover:text-espresso-700 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="#menu"
            className="font-sans text-xs tracking-widest uppercase bg-espresso-600 text-cream-50 px-5 py-2.5 hover:bg-espresso-700 transition-colors"
          >
            Order Now
          </a>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-px bg-espresso-600 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span
            className={`block w-6 h-px bg-espresso-600 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block w-6 h-px bg-espresso-600 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-cream-50 border-t border-cream-200`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="font-sans text-sm tracking-widest uppercase text-espresso-500 hover:text-espresso-700 transition-colors py-1"
            >
              {link}
            </a>
          ))}
          <a
            href="#menu"
            onClick={() => setMenuOpen(false)}
            className="font-sans text-xs tracking-widest uppercase bg-espresso-600 text-cream-50 px-5 py-3 text-center mt-2"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  )
}
