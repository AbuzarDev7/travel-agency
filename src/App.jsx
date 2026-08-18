import React, { useState, useEffect } from 'react';
import './index.css';

// SVG Icons helper component to keep code clean and self-contained
const Icons = {
  ChevronDown: () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="chevron-icon">
      <polyline points="6 9 12 15 18 9"></polyline>
    </svg>
  ),
  Whatsapp: () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.335 4.975L2 22l5.197-1.362a9.936 9.936 0 0 0 4.814 1.248h.005c5.507 0 9.99-4.478 9.99-9.984 0-2.667-1.037-5.176-2.924-7.062C17.199 2.955 14.69 2.001 12.012 2zM7.366 18.068l-.303-.18a8.217 8.217 0 0 1-3.775-6.914 8.272 8.272 0 0 1 14.116-5.845 8.214 8.214 0 0 1 2.42 5.85 8.267 8.267 0 0 1-8.257 8.254h-.005a8.196 8.196 0 0 1-4.205-1.168l-.302-.18-3.128.82 1.242-3.017zM15.97 12.78c-.276-.138-1.632-.806-1.884-.897-.253-.093-.437-.138-.622.138-.184.277-.714.898-.875 1.082-.162.184-.323.208-.6.069-.276-.138-1.166-.43-2.222-1.372-.821-.733-1.376-1.639-1.537-1.916-.162-.277-.017-.426.12-.563.125-.123.276-.323.415-.485.138-.162.184-.277.276-.461.093-.185.046-.347-.023-.485-.069-.138-.622-1.5-.853-2.053-.225-.54-.472-.466-.647-.475-.168-.009-.362-.01-.556-.01-.194 0-.507.073-.772.361-.266.287-1.015.992-1.015 2.42s1.042 2.802 1.185 2.994c.143.194 2.052 3.133 4.97 4.39.694.298 1.236.477 1.658.611.698.222 1.332.191 1.833.116.559-.083 1.632-.667 1.862-1.314.23-.647.23-1.202.161-1.314-.069-.113-.253-.186-.53-.324z"/>
    </svg>
  ),
  LogoMark: () => (
    <svg width="44" height="44" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="logo-svg">
      {/* Outer Circle */}
      <circle cx="100" cy="100" r="85" fill="#1e3a8a" stroke="#ffffff" strokeWidth="6"/>
      {/* "t" letter */}
      <path d="M70 45V135C70 148 80 155 95 155H105V138H96C90 138 88 135 88 128V80H115V62H88V45H70Z" fill="#ffffff" />
      {/* "g" letter */}
      <path d="M100 80H132V145C132 165 115 178 90 178C72 178 58 168 56 152H76C78 158 84 162 92 162C106 162 114 153 114 140V126C108 132 98 135 88 135C66 135 52 116 52 98C52 79 66 60 88 60C98 60 108 63 114 70V80H100ZM94 76C80 76 72 86 72 98C72 109 80 119 94 119C108 119 116 109 116 98C116 86 108 76 94 76Z" fill="#f97316" />
      {/* Jet silhouette crossing */}
      <path d="M50 110 L80 100 L120 102 L160 90 L175 88 L155 105 L125 112 L128 130 L138 138 L122 135 L112 128 L95 125 Z" fill="#ffffff" stroke="#1e3a8a" strokeWidth="2" />
    </svg>
  )
};

// 1. DROPDOWN COMPONENT
function Dropdown({ items, isVisible }) {
  if (!isVisible) return null;
  return (
    <div className="nav-dropdown" role="menu">
      {items.map((item, idx) => (
        <a key={idx} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="nav-dropdown-item" role="menuitem">
          {item}
        </a>
      ))}
    </div>
  );
}

// 2. NAVBAR COMPONENT
function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const menuItems = [
    { label: 'Home', active: true },
    { label: 'About Us' },
    { label: 'Tour Packages', dropdown: ['Corporates', 'Visa', 'Umrah', 'Travel Consulting'] },
    { label: 'Services', dropdown: ['Flight Booking', 'Hotel Booking', 'Car Rental', 'Custom Tours'] },
    { label: 'Gallery' },
    { label: 'Testimonials' },
    { label: 'FAQ' }
  ];

  return (
    <nav className="navbar-pill">
      <ul className="navbar-list">
        {menuItems.map((item, idx) => (
          <li
            key={idx}
            className={`navbar-item ${item.active ? 'active-pill' : ''} ${item.dropdown ? 'has-dropdown' : ''}`}
            onMouseEnter={() => item.dropdown && setActiveDropdown(idx)}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <a href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`} className="navbar-link">
              {item.label}
              {item.dropdown && <Icons.ChevronDown />}
            </a>
            {item.dropdown && (
              <Dropdown items={item.dropdown} isVisible={activeDropdown === idx} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

// 3. HEADER COMPONENT
function Header() {
  return (
    <header className="site-header">
      {/* Logo */}
      <div className="logo-container">
        <Icons.LogoMark />
        <div className="logo-brand-info">
          <span className="logo-brand-main">TripGuide</span>
          <span className="logo-brand-sub">.X</span>
        </div>
      </div>

      {/* Navbar Menu */}
      <Navbar />

      {/* Contact Us Button */}
      <a href="#contact" className="contact-btn">
        Contact Us
      </a>
    </header>
  );
}

// 4. HEROSLIDER COMPONENT
function HeroSlider({ activeSlide }) {
  const slides = [
    '/src/assets/hero-1.jpg',
    '/src/assets/hero-2.jpg',
    '/src/assets/hero-3.jpg'
  ];

  return (
    <div className="hero-slider-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide})` }}
        />
      ))}
      {/* Decorative dark vignette overlay */}
      <div className="hero-slider-overlay" />
    </div>
  );
}

// 5. HERO COMPONENT
function Hero({ activeSlide, setActiveSlide }) {
  return (
    <section className="hero-section">
      {/* Background Images Slider */}
      <HeroSlider activeSlide={activeSlide} />

      {/* Hero content overlays */}
      <div className="hero-content">
        <div className="hero-text-group">
          {/* Subtitle */}
          <h2 className="hero-subtitle">Your Trusted Air</h2>

          {/* Large orange banner */}
          <div className="hero-orange-banner-wrap">
            {/* Orange banner background decoration line */}
            <div className="orange-banner-lines"></div>
            <div className="hero-orange-banner">
              <h1>TICKETING PARNTER</h1>
            </div>
          </div>

          {/* Yellow tag underneath */}
          <div className="yellow-tag-container">
            <div className="yellow-tag">
              <span className="yellow-tag-hole"></span>
              <span className="yellow-tag-text">SEAMLESS BUSINESS TRAVEL SOLUTION</span>
            </div>
          </div>
        </div>

        {/* Decorative Wave Line SVG */}
        <div className="hero-wave-container">
          <svg viewBox="0 0 400 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="wave-svg">
            <path d="M 0 50 C 80 80, 120 20, 200 50 C 280 80, 320 20, 400 50" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="6, 6" fill="none" />
          </svg>
        </div>

        {/* Slider dots indicators (bottom center of hero) */}
        <div className="slider-controls">
          <button
            className={`slider-dot ${activeSlide === 0 ? 'active' : ''}`}
            onClick={() => setActiveSlide(0)}
            aria-label="Slide 1"
          />
          <button
            className={`slider-dot ${activeSlide === 1 ? 'active' : ''}`}
            onClick={() => setActiveSlide(1)}
            aria-label="Slide 2"
          />
          <button
            className={`slider-pill ${activeSlide === 2 ? 'active' : ''}`}
            onClick={() => setActiveSlide(2)}
            aria-label="Slide 3"
          />
        </div>
      </div>
    </section>
  );
}

// 6. FLOATING WHATSAPP COMPONENT
function FloatingWhatsapp() {
  return (
    <a
      href="https://wa.me/923000000000"
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
    >
      <Icons.Whatsapp />
    </a>
  );
}

// MAIN APP COMPONENT
export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);

  // Auto-play slider every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="window-backdrop">
      <div className="main-frame">
        {/* Header navigation bar */}
        <Header />

        {/* Main Hero Slider and interactive text overlay */}
        <Hero activeSlide={activeSlide} setActiveSlide={setActiveSlide} />

        {/* Floating social helpers */}
        <FloatingWhatsapp />
      </div>
    </div>
  );
}
