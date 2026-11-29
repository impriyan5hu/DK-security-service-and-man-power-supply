const NAV_LINKS = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
];

function ShieldMark() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

export default function Footer({ onLegalNav }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a className="footer-logo" href="#home" aria-label="D.K. Security Service, home">
              <span style={{
                width: 38, height: 38, borderRadius: 9, background: 'var(--gold)',
                color: 'var(--navy)', display: 'grid', placeItems: 'center', flex: 'none',
              }}>
                <ShieldMark />
              </span>
              <span>
                <strong style={{ display: 'block', fontSize: '0.95rem', fontWeight: 800, letterSpacing: '-0.01em' }}>D.K. Security Service</strong>
                <small style={{ fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 500 }}>&amp; Manpower Supply</small>
              </span>
            </a>
            <p>
              53, Near Adarsh Enclave, Semra, Ayodhya Road,<br />
              Chinhat, Lucknow, Uttar Pradesh 226028
            </p>
            <p style={{ marginTop: 4, opacity: 0.45 }}>GSTIN: [add before launch]</p>
          </div>

          {/* Navigate */}
          <div className="footer-col">
            <h4>Navigate</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919695836820">+91 96958 36820</a></li>
              <li><a href="tel:+917355223142">+91 73552 23142</a></li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); onLegalNav('privacy'); }}>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); onLegalNav('terms'); }}>
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-copy">
          <span>© {year} D.K. Security Service &amp; Manpower Supply. All rights reserved.</span>
          <span>Chinhat, Lucknow, UP</span>
        </div>
      </div>
    </footer>
  );
}
