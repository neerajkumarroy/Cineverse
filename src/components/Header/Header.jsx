import { useState } from "react";
import { navigation } from "../../data/navigation";

import "./Header.css";

import logo from "../../assets/logo/cineverse-logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <a href="#home" className="header-logo">
          <img src={logo} alt="Cineverse" className="cineverse-logo" />
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-navigation">
          {navigation.map((item) => (
            <a key={item.label} href={item.href} className="navigation-link">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="header-actions">
          {/* Search */}
          <button className="search-button" aria-label="Search">
            <svg viewBox="0 0 24 24" className="search-icon">
              <circle cx="11" cy="11" r="6.5" />

              <path d="M16 16L21 21" />
            </svg>
          </button>

          {/* Watch Button */}
          <a href="#trending" className="watch-button">
            Watch Now
          </a>

          {/* Mobile Menu */}
          <button
            className={`menu-button ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-navigation ${menuOpen ? "open" : ""}`}>
        <nav>
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}

          <a
            href="#trending"
            className="mobile-watch-button"
            onClick={closeMenu}
          >
            Watch Now
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
