import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <NavLink to="/" className="navbar__brand" onClick={closeMenu}>
          <svg className="navbar__mark" width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="3.5" cy="18.5" r="2.5" fill="var(--accent-teal)" />
            <circle cx="18.5" cy="3.5" r="2.5" fill="var(--accent-gold)" />
            <path
              d="M4.5 17C4.5 17 6 9.5 11 9.5C16 9.5 17.5 5 17.5 5"
              stroke="var(--text-muted)"
              strokeWidth="1.6"
              strokeDasharray="2.6 3.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          SkillPath
        </NavLink>

        <nav className={`navbar__links ${isOpen ? 'is-open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'is-active' : ''}`
              }
              onClick={closeMenu}
              end={link.to === '/'}
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="btn btn-primary navbar__cta" onClick={closeMenu}>
            Start your path
          </NavLink>
        </nav>

        <button
          className={`navbar__toggle ${isOpen ? 'is-open' : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
