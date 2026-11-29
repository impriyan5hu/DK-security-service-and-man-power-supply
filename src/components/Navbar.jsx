import { useState } from 'react';
import Icon from './Icon';

const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
];

function ShieldCheck() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

export default function Navbar({ solidBg }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handlePanelClick(e) {
    if (e.target.closest('a')) setMenuOpen(false);
  }

  return (
    <header className={`header${solidBg ? ' solid' : ''}`} id="hd">
      <div className="wrap">
        <div className="nav-bar">
          {/* Logo */}
          <a className="logo" href="#home" aria-label="D.K. Security Service, home">
            <span className="logo-mark">
              <ShieldCheck />
            </span>
            <span className="logo-text">
              <b>D.K. Security Service</b>
              <small>&amp; Manpower Supply</small>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main" className="nav-right">
            <ul className="nav-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>

            <a className="nav-phone" href="tel:+919695836820">
              <Icon name="phone" size={16} />
              +91 96958 36820
            </a>

            <a className="btn btn-gold nav-cta" href="#contact" style={{ minHeight: 42, padding: '0 20px', fontSize: '0.88rem' }}>
              Get a Quote
            </a>

            {/* Hamburger */}
            <button
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-panel"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen
                ? <Icon name="x" size={20} />
                : <Icon name="menu" size={20} />
              }
            </button>
          </nav>
        </div>
      </div>

      {/* Mobile slide-down panel */}
      <div
        className={`mobile-panel${menuOpen ? ' open' : ''}`}
        id="mobile-panel"
        onClick={handlePanelClick}
      >
        <div className="mobile-panel-inner">
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="nav-link-mobile" href={l.href}>
              {l.label}
            </a>
          ))}
          <div className="mobile-panel-cta">
            <a className="btn btn-gold" href="#contact">Get a Quote</a>
            <a className="btn btn-outline-white" href="tel:+919695836820">
              <Icon name="phone" size={16} />
              Call +91 96958 36820
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
