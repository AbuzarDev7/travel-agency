import { useState, useEffect } from 'react';
import './Navbar.css';

const PlaneIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="nav-logo-icon">
    <path d="M21 16V14L13 9V3.5C13 2.67 12.33 2 11.5 2C10.67 2 10 2.67 10 3.5V9L2 14V16L10 13.5V19L8 20.5V22L11.5 21L15 22V20.5L13 19V13.5L21 16Z" fill="currentColor"/>
  </svg>
);

const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M12 2C12 2 8 7 8 12C8 17 12 22 12 22" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M12 2C12 2 16 7 16 12C16 17 12 22 12 22" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M2 12H22" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M3.5 7H20.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M3.5 17H20.5" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.6 10.8C7.8 13.2 9.8 15.2 12.2 16.4L14.1 14.5C14.3 14.3 14.7 14.2 14.9 14.4C15.7 14.7 16.6 14.9 17.5 14.9C17.8 14.9 18 15.1 18 15.4V17.5C18 17.8 17.8 18 17.5 18C9.5 18 3 11.5 3 3.5C3 3.2 3.2 3 3.5 3H5.6C5.9 3 6.1 3.2 6.1 3.5C6.1 4.4 6.3 5.3 6.6 6.1C6.7 6.4 6.6 6.7 6.4 6.9L4.5 8.8C5.6 11.1 7.3 12.9 9.7 14.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
  </svg>
);

const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const navLinks = [
  {
    label: 'Destinations',
    icon: <MapPinIcon />,
    dropdown: ['Europe', 'Asia Pacific', 'Americas', 'Middle East & Africa', 'Caribbean'],
  },
  {
    label: 'Travel Packages',
    icon: null,
    dropdown: ['Luxury Tours', 'Adventure Travel', 'Honeymoon Specials', 'Family Holidays', 'Business Travel'],
  },
  {
    label: 'Experiences',
    icon: null,
    dropdown: ['Cruises', 'Safari & Wildlife', 'Cultural Immersion', 'Beach Retreats', 'Ski & Snow'],
  },
  { label: 'About', icon: null, dropdown: null },
  { label: 'Contact', icon: null, dropdown: null },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMobileAccordion, setActiveMobileAccordion] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileAccordion = (idx) => {
    setActiveMobileAccordion(activeMobileAccordion === idx ? null : idx);
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="nav-topbar">
        <div className="nav-topbar-inner">
          <span className="nav-topbar-text">
            ✈️ &nbsp;Free travel consultation — Call us today!
          </span>
          <div className="nav-topbar-right">
            <span className="nav-topbar-contact">
              <PhoneIcon />
              +1 (800) 555-0199
            </span>
            <span className="nav-topbar-divider">|</span>
            <span className="nav-topbar-contact">
              <GlobeIcon />
              EN / USD
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <a href="/" className="navbar-logo" id="nav-logo">
            <div className="navbar-logo-icon-wrap">
              <PlaneIcon />
            </div>
            <div className="navbar-logo-text">
              <span className="navbar-logo-primary">Wanderlux</span>
              <span className="navbar-logo-tagline">Travel &amp; Experiences</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="navbar-links" aria-label="Main navigation">
            {navLinks.map((link, idx) => (
              <div
                key={idx}
                className={`nav-item ${activeDropdown === idx ? 'nav-item--active' : ''}`}
                onMouseEnter={() => link.dropdown && setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href="#"
                  className="nav-link"
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  aria-expanded={activeDropdown === idx}
                  aria-haspopup={!!link.dropdown}
                >
                  {link.icon && <span className="nav-link-icon">{link.icon}</span>}
                  {link.label}
                  {link.dropdown && (
                    <span className={`nav-chevron ${activeDropdown === idx ? 'nav-chevron--open' : ''}`}>
                      <ChevronIcon />
                    </span>
                  )}
                </a>

                {link.dropdown && (
                  <div
                    className={`nav-dropdown ${activeDropdown === idx ? 'nav-dropdown--visible' : ''}`}
                    role="menu"
                    aria-label={`${link.label} submenu`}
                  >
                    <div className="nav-dropdown-inner">
                      {link.dropdown.map((item, i) => (
                        <a
                          key={i}
                          href="#"
                          className="nav-dropdown-item"
                          role="menuitem"
                          id={`dropdown-${link.label.toLowerCase().replace(/\s+/g, '-')}-${i}`}
                        >
                          <span className="nav-dropdown-dot" />
                          {item}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="navbar-cta">
            <a href="#" className="btn-secondary" id="nav-signin">Sign In</a>
            <a href="#" className="btn-primary" id="nav-book-now">
              Book Now
              <span className="btn-arrow">→</span>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`navbar-hamburger ${mobileOpen ? 'navbar-hamburger--open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            id="nav-mobile-toggle"
          >
            <span /><span /><span />
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`navbar-mobile ${mobileOpen ? 'navbar-mobile--open' : ''}`} id="nav-mobile-menu">
          <nav className="navbar-mobile-nav">
            {navLinks.map((link, idx) => (
              <div key={idx} className="nav-mobile-item">
                <button
                  className="nav-mobile-link"
                  onClick={() => link.dropdown ? toggleMobileAccordion(idx) : null}
                  id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.label}
                  {link.dropdown && (
                    <span className={`nav-chevron ${activeMobileAccordion === idx ? 'nav-chevron--open' : ''}`}>
                      <ChevronIcon />
                    </span>
                  )}
                </button>
                {link.dropdown && activeMobileAccordion === idx && (
                  <div className="nav-mobile-dropdown">
                    {link.dropdown.map((item, i) => (
                      <a key={i} href="#" className="nav-mobile-sub-link" id={`mobile-sub-${idx}-${i}`}>
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="navbar-mobile-cta">
              <a href="#" className="btn-secondary" id="mobile-signin">Sign In</a>
              <a href="#" className="btn-primary" id="mobile-book">Book Now →</a>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
