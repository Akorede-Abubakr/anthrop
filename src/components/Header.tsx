import { useEffect, useState } from 'react'
import { List, X } from '@phosphor-icons/react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  { to: '/our-services', label: 'Services' },
  { to: '/trainings', label: 'Trainings' },
  { to: '/jobs', label: 'Jobs' },
  { to: '/digital-products', label: 'Digital products' },
  { to: '/blog', label: 'Blog' },
  { to: '/about-us', label: 'About' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="logo" aria-label="Anthrop Management Limited, home">
          <img src="/images/logo.jpg" alt="" width={234} height={90} />
        </Link>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden /> : <List size={22} aria-hidden />}
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to}>{l.label}</NavLink>
          ))}
          <Link to="/contact-us" className="button button-small">Contact us</Link>
        </nav>
      </div>
    </header>
  )
}
