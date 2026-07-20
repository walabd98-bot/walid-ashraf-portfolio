import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { NAV_ITEMS } from '../utils/constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" aria-label="Home">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect x="1" y="1" width="38" height="38" rx="8" stroke="var(--primary)" strokeWidth="1.5" />
            <text x="20" y="18" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="800" fontFamily="Inter">W</text>
            <text x="20" y="30" textAnchor="middle" fill="var(--accent)" fontSize="8" fontWeight="600" fontFamily="Inter">A</text>
          </svg>
          <span className="navbar-brand-text">
            <span className="brand-name">Walid</span>
            <span className="brand-title">Frontend Developer</span>
          </span>
        </Link>

        <div className={`navbar-links ${isMobileOpen ? 'navbar-links-open' : ''}`}>
          {NAV_ITEMS.map(item => (
            <Link
              key={item.key}
              to={item.path}
              className={`nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
            >
              {t.nav[item.key]}
              <span className="nav-link-indicator" />
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button
            onClick={toggleTheme}
            className="nav-icon-btn"
            aria-label={t.theme[theme]}
            title={t.theme[theme]}
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            )}
          </button>

          <button
            onClick={toggleLanguage}
            className="nav-icon-btn lang-btn"
            aria-label={t.language[language]}
            title={t.language[language]}
          >
            {language === 'en' ? 'AR' : 'EN'}
          </button>

          <button
            className={`mobile-menu-btn ${isMobileOpen ? 'mobile-menu-open' : ''}`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1rem 0;
          transition: background 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      padding 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.4s ease;
        }
        .navbar-scrolled {
          background: var(--bg-glass);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-light);
          padding: 0.5rem 0;
        }
        .navbar-container {
          max-width: var(--container-2xl);
          margin: 0 auto;
          padding: 0 var(--space-xl);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: var(--text-primary);
          z-index: 1001;
        }
        .navbar-brand-text {
          display: flex;
          flex-direction: column;
        }
        .brand-name {
          font-weight: 700;
          font-size: var(--text-base);
          line-height: 1.2;
        }
        .brand-title {
          font-size: var(--text-xs);
          color: var(--text-muted);
          font-weight: 400;
        }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .nav-link {
          position: relative;
          padding: 0.5rem 1rem;
          font-size: var(--text-sm);
          font-weight: 500;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.3s ease;
          border-radius: var(--radius-md);
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-link-active {
          color: var(--text-primary);
        }
        .nav-link-indicator {
          position: absolute;
          bottom: 2px;
          left: 50%;
          width: 0;
          height: 2px;
          background: var(--gradient-primary);
          border-radius: 2px;
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }
        .nav-link-active .nav-link-indicator,
        .nav-link:hover .nav-link-indicator {
          width: 20px;
        }
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          z-index: 1001;
        }
        .nav-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .nav-icon-btn:hover {
          border-color: var(--primary);
          color: var(--primary);
          background: var(--bg-glass-light);
        }
        .lang-btn {
          font-size: var(--text-xs);
          font-weight: 700;
          letter-spacing: 0.05em;
          width: auto;
          padding: 0 0.75rem;
        }
        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 5px;
          width: 36px;
          height: 36px;
          background: transparent;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          cursor: pointer;
          padding: 8px;
        }
        .mobile-menu-btn span {
          display: block;
          width: 18px;
          height: 2px;
          background: var(--text-primary);
          border-radius: 2px;
          transition: all 0.3s ease;
        }
        .mobile-menu-open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }
        .mobile-menu-open span:nth-child(2) {
          opacity: 0;
        }
        .mobile-menu-open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        @media (max-width: 768px) {
          .navbar-links {
            position: fixed;
            top: 0;
            right: -100%;
            bottom: 0;
            width: 280px;
            flex-direction: column;
            background: var(--bg-secondary);
            border-left: 1px solid var(--border-light);
            padding: 5rem 2rem 2rem;
            gap: 0.5rem;
            transition: right 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: 1000;
            backdrop-filter: blur(20px);
          }
          [dir="rtl"] .navbar-links {
            right: auto;
            left: -100%;
            border-left: none;
            border-right: 1px solid var(--border-light);
          }
          [dir="rtl"] .navbar-links-open {
            left: 0;
          }
          .navbar-links-open {
            right: 0;
          }
          .nav-link {
            width: 100%;
            font-size: var(--text-lg);
            padding: 0.75rem 1rem;
          }
          .mobile-menu-btn {
            display: flex;
          }
        }
      `}</style>
    </nav>
  );
}
