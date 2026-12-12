import { useEffect, useState } from 'react'
import LogoAW from './LogoAW.jsx'
import Icon from './Icon.jsx'
import { scrollToTarget, lockScroll, unlockScroll } from '../lib/smooth.js'
import { waLink } from '../data/site.js'

const links = [
  ['Collection', '#collection'],
  ['The Drop', '#drop'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > last && y > 400)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    lockScroll()
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const go = (e, target) => {
    e.preventDefault()
    setOpen(false)
    // Wait a frame so the menu's scroll lock is released before scrolling.
    requestAnimationFrame(() => scrollToTarget(target))
  }

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav__bar container">
        <a href="#top" className="nav__brand" onClick={(e) => go(e, 0)} aria-label="AS14 Nalbari Wear — back to top">
          <LogoAW />
          <span className="nav__word">
            AS14 <b>Nalbari Wear</b>
          </span>
        </a>

        <nav className="nav__links" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={(e) => go(e, href)}>
              {label}
            </a>
          ))}
        </nav>

        <a className="btn btn--red nav__cta" href={waLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> Order on WhatsApp
        </a>

        <button
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="nav__menu" hidden={!open}>
        {links.map(([label, href], i) => (
          <a key={href} href={href} onClick={(e) => go(e, href)} style={{ '--i': i }}>
            <small>0{i + 1}</small> {label}
          </a>
        ))}
        <a className="btn btn--red" href={waLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} /> Order on WhatsApp
        </a>
        <p className="nav__menu-script">Wear Your Attitude</p>
      </div>
    </header>
  )
}
