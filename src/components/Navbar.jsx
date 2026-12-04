import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SettingsControls } from './SettingsControls';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

/**
 * Global persistent navigation bar linking across all routes via React Router
 * without triggering full-page browser reloads.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-shell">
      <div className="container navbar">
        <Link to="/" className="navbar__brand" onClick={closeMenu}>
          <span className="navbar__logo" aria-hidden="true">
            <svg viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="6" fill="currentColor" />
              <path
                d="M14 2v3M14 23v3M2 14h3M23 14h3M5.5 5.5l2.1 2.1M20.4 20.4l2.1 2.1M22.5 5.5l-2.1 2.1M7.6 20.4l-2.1 2.1"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="navbar__title">Atmos Almanac</span>
        </Link>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar__menu-bar" />
          <span className="navbar__menu-bar" />
          <span className="navbar__menu-bar" />
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary"
          className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}
        >
          <ul className="navbar__links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <SettingsControls compact />
          </div>
        </nav>
      </div>
    </header>
  );
}
