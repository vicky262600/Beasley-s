'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = () => setMenuOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''} ${menuOpen ? 'nav--open' : ''}`}>
      <Link href="/" className="nav__logo">
        Beasley&apos;s <span>Lounge &amp; Grill</span>
      </Link>
      <button
        type="button"
        className="nav__toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <ul className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`}>
        <li><Link href="#about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link href="#menu" onClick={() => setMenuOpen(false)}>Menu</Link></li>
        <li><Link href="#atmosphere" onClick={() => setMenuOpen(false)}>Atmosphere</Link></li>
        <li><Link href="#contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        <li><Link href="tel:+12506350083" className="nav__cta" onClick={() => setMenuOpen(false)}>Reserve</Link></li>
      </ul>
    </nav>
  )
}
