import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X, Sun, Moon, Sparkles } from 'lucide-react';

const Navbar = ({ theme, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section highlight tracking
      const sections = ['home', 'about', 'experience', 'projects', 'skills', 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec && sec.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Certifications', href: '#certifications', id: 'certifications' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`unique-floating-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-island">
        {/* Brand Logo Badge */}
        <a
          href="#home"
          className="brand-logo-pill"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="logo-text">Drishti</span>
          <span className="logo-sparkle-dot" />
        </a>

        {/* Center Dynamic Nav Links */}
        <nav className="unique-nav-center">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`unique-nav-link ${activeSection === link.id ? 'active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="nav-right-actions">
          {/* Theme Toggle */}
          <button
            className="theme-island-btn"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>

          {/* Book Call CTA */}
          <a
            href="mailto:drishtikakkar15@gmail.com?subject=Book%20a%20Call%20/%20Interview%20with%20Drishti%20Kakkar"
            className="book-call-island-btn"
            title="Book an Introductory Call"
          >
            <Calendar size={15} />
            <span>Book Call</span>
          </a>

          {/* Mobile Toggle Button */}
          <button
            className="unique-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Menu Drawer */}
      <div className={`unique-mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`mobile-drawer-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mobile-drawer-cta-group">
            <button
              className="btn btn-outline"
              onClick={() => {
                onToggleTheme();
                setMobileOpen(false);
              }}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
              <span>{theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Pristine White'}</span>
            </button>

            <a
              href="mailto:drishtikakkar15@gmail.com?subject=Book%20a%20Call%20/%20Interview%20with%20Drishti%20Kakkar"
              className="btn btn-filled"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Calendar size={16} /> Book a Call
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
