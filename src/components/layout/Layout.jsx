import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Icon } from '../ui/Icon.jsx';

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/roadmaps', label: 'Roadmaps' },
  { to: '/careers', label: 'Careers' },
  { to: '/find-my-path', label: 'Find My Path' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/news', label: 'News' },
  { to: '/about', label: 'About' },
];

function navClassName({ isActive }) {
  return `nav-link${isActive ? ' is-active' : ''}`;
}

function getInitialTheme() {
  if (typeof window !== 'undefined' && window.localStorage) {
    const stored = window.localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  }
  return 'dark';
}

export default function Layout() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const [theme, setTheme] = useState(getInitialTheme);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore local storage errors
    }
  }, [theme]);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 760) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-nav-shell">
        <div className={`site-nav${isMenuOpen ? ' site-nav--menu-open' : ''}`}>
          <NavLink className="brand-mark" to="/">
            TechRoadMap
          </NavLink>

          <div className="site-nav__controls">
            <button
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              type="button"
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <button
              aria-controls="primary-navigation"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="menu-toggle"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              type="button"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <div className={`nav-panel${isMenuOpen ? ' is-open' : ''}`}>
            <nav aria-label="Primary" className="nav-links" id="primary-navigation">
              {navigation.map((item) => (
                <NavLink
                  key={item.to}
                  className={navClassName}
                  end={item.end}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="container page-stack" id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <Link className="site-footer__logo" to="/">
              TechRoadMap
            </Link>
            <p>Practical guidance for exploring technology careers and learning paths.</p>
          </div>

          <nav aria-label="Footer" className="site-footer__links">
            <div className="site-footer__group">
              <h2>Explore</h2>
              <Link to="/roadmaps">Roadmaps</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/certifications">Certifications</Link>
              <Link to="/find-my-path">Find My Path</Link>
              <Link to="/news">Technology News</Link>
            </div>
            <div className="site-footer__group">
              <h2>About</h2>
              <Link to="/how-it-works">How TechRoadMap works</Link>
              <Link to="/about">About &amp; contact</Link>
            </div>
            <div className="site-footer__group">
              <h2>Policies</h2>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-of-use">Terms of Use</Link>
              <Link to="/copyright">Copyright &amp; Content</Link>
            </div>
          </nav>

          <div className="site-footer__bottom">
            <p>&copy; {year} TechRoadMap. All rights reserved.</p>
            <Link to="/about">Contact us</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
