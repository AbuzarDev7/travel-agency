import React, { useState } from 'react';

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: 'Home', active: true },
    { label: 'About Us' },
    { label: 'Tour Packages', hasDropdown: true },
    { label: 'Services' },
    { label: 'Gallery' },
    { label: 'Testimonials' },
    { label: 'FAQ' }
  ];

  const dropdownItems = [
    'Corporates',
    'Visa',
    'Umrah',
    'Travel Consulting'
  ];

  return (
    <header className="relative w-full max-w-[1200px] mx-auto px-4 sm:px-6 h-24 flex items-center justify-between z-50 bg-white/90">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <img 
          src="/src/assets/logo.png" 
          alt="TripGuide Logo" 
          className="h-11 w-auto object-contain"
          onError={(e) => {
            // Fallback if logo.png fails
            e.target.style.display = 'none';
          }}
        />
        {/* SVG Fallback text markup if image fails */}
        <div className="flex items-baseline">
          <span className="text-[22px] font-extrabold text-[#1e3a8a] tracking-tight">TripGuide</span>
          <span className="text-[22px] font-extrabold text-[#f97316]">.X</span>
        </div>
      </div>

      {/* Center: Desktop Nav Pill */}
      <nav className="hidden md:block bg-white/70 border border-slate-100 backdrop-blur-md rounded-full p-1 shadow-sm">
        <ul className="flex items-center gap-1">
          {menuItems.map((item, idx) => (
            <li
              key={idx}
              className="relative group"
              onMouseEnter={() => item.hasDropdown && setActiveDropdown(true)}
              onMouseLeave={() => item.hasDropdown && setActiveDropdown(false)}
            >
              <a
                href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                className={`flex items-center gap-1 text-[13.5px] font-bold px-4 py-2 transition-all duration-200 rounded-full ${
                  item.active
                    ? 'bg-[#1e293b] text-white hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
                {item.hasDropdown && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                )}
              </a>

              {/* Dropdown Menu */}
              {item.hasDropdown && activeDropdown && (
                <div 
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white border border-slate-100 rounded-b-2xl shadow-xl py-2 px-2 flex flex-col gap-1 z-50 animate-fade-in"
                  role="menu"
                >
                  <div className="absolute top-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-l border-t border-slate-100 rotate-45"></div>
                  {dropdownItems.map((dropItem, dropIdx) => (
                    <a
                      key={dropIdx}
                      href={`#${dropItem.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-slate-600 hover:text-[#1e3a8a] hover:bg-slate-50 text-[13px] font-bold py-2.5 px-3.5 rounded-xl transition-all duration-200 whitespace-nowrap"
                      role="menuitem"
                    >
                      {dropItem}
                    </a>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Right: Contact Us Button */}
      <div className="hidden md:block">
        <a
          href="#contact"
          className="bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-bold px-7 py-3 rounded-full shadow-lg shadow-orange-500/20 transition-all duration-200 inline-block whitespace-nowrap"
        >
          Contact Us
        </a>
      </div>

      {/* Mobile Hamburger toggle */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {mobileMenuOpen ? (
            <line x1="18" y1="6" x2="6" y2="18"></line>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </>
          )}
        </svg>
      </button>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl p-6 flex flex-col gap-4 z-40 md:hidden animate-fade-in">
          <ul className="flex flex-col gap-2">
            {menuItems.map((item, idx) => (
              <li key={idx} className="flex flex-col">
                <a
                  href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`text-[15px] font-bold py-2 px-3 rounded-lg ${
                    item.active ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
                  }`}
                  onClick={() => !item.hasDropdown && setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
                {item.hasDropdown && (
                  <ul className="pl-6 mt-1 flex flex-col gap-1 border-l-2 border-slate-100">
                    {dropdownItems.map((dropItem, dropIdx) => (
                      <li key={dropIdx}>
                        <a
                          href={`#${dropItem.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block text-slate-500 hover:text-slate-900 text-sm font-semibold py-2"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {dropItem}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="bg-[#f97316] hover:bg-[#ea580c] text-white text-center font-bold py-3 rounded-xl transition-all duration-200"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}
