import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Store', href: '/store' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__inner container">
        <Link to="/" className="navbar__brand">
          <img src="/MX.png" alt="Matrix Studios" className="navbar__logo" />
          <span className="navbar__name">
            MATRIX<span className="navbar__name-accent"> STUDIOS</span>
          </span>
        </Link>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                to={link.href}
                className="navbar__link"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="navbar__links-cta">
            <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
              Join Discord
            </a>
          </li>
        </ul>

        <div className="navbar__actions">
          <a
            href="https://discord.gg/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm navbar__cta-desktop"
          >
            Join Discord
          </a>
          <button
            className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
