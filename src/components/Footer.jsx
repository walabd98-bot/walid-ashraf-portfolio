import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SITE_CONFIG, NAV_ITEMS } from '../utils/constants';

const serviceLinks = [
  { path: '/services', label: 'services.businessWebsites.title' },
  { path: '/services', label: 'services.landingPages.title' },
  { path: '/services', label: 'services.reactApps.title' },
  { path: '/services', label: 'services.dashboards.title' },
];

export default function Footer() {
  const { t, language } = useLanguage();

  const getServiceLabel = (key) => {
    const keys = key.split('.');
    let current = t;
    for (const k of keys) {
      if (current[k]) current = current[k];
    }
    return typeof current === 'string' ? current : key;
  };

  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect x="1.5" y="1.5" width="45" height="45" rx="10" stroke="url(#footer-gradient)" strokeWidth="1.5" />
              <text x="24" y="22" textAnchor="middle" fill="url(#footer-gradient)" fontSize="14" fontWeight="800" fontFamily="Inter">W</text>
              <text x="24" y="36" textAnchor="middle" fill="url(#footer-gradient)" fontSize="10" fontWeight="600" fontFamily="Inter">A</text>
              <defs>
                <linearGradient id="footer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>
              </defs>
            </svg>
          </Link>
          <p className="footer-description">
            {t.hero.title}
          </p>
          <div className="footer-social">
            <a href={`mailto:${SITE_CONFIG.email}`} className="social-link" aria-label="Email" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <a href={SITE_CONFIG.whatsappLink} className="social-link" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a href={SITE_CONFIG.github} className="social-link" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a href={SITE_CONFIG.linkedin} className="social-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">{t.footer.quickLinks}</h4>
          <ul className="footer-links">
            {NAV_ITEMS.map(item => (
              <li key={item.key}>
                <Link to={item.path} className="footer-link">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">{t.footer.services}</h4>
          <ul className="footer-links">
            {serviceLinks.map((service, index) => (
              <li key={index}>
                <Link to={service.path} className="footer-link">
                  {getServiceLabel(service.label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-heading">{t.footer.contact}</h4>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${SITE_CONFIG.email}`} className="footer-link footer-contact-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                {SITE_CONFIG.email}
              </a>
            </li>
            <li>
              <a href={SITE_CONFIG.whatsappLink} className="footer-link footer-contact-link" target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
                {SITE_CONFIG.whatsapp}
              </a>
            </li>
            <li className="footer-location">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {t.contact.locationValue}
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. {t.footer.copyright}</p>
        <p className="footer-made-with">
          {t.footer.madeWith} 
          <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--primary)" style={{ margin: '0 4px' }}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {t.footer.by} {language === 'ar' ? 'وليد أشرف' : 'Walid Ashraf'}
        </p>
      </div>

      <style>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-light);
          padding: var(--space-5xl) var(--space-xl) var(--space-xl);
        }
        .footer-grid {
          max-width: var(--container-2xl);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: var(--space-3xl);
        }
        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }
        .footer-logo {
          display: inline-block;
        }
        .footer-description {
          font-size: var(--text-sm);
          color: var(--text-muted);
          max-width: 300px;
          line-height: 1.7;
        }
        .footer-social {
          display: flex;
          gap: var(--space-sm);
        }
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          transition: all 0.3s ease;
        }
        .social-link:hover {
          border-color: var(--primary);
          color: var(--primary);
          background: var(--bg-glass-light);
          transform: translateY(-3px);
          box-shadow: 0 4px 12px var(--primary-glow);
        }
        .footer-heading {
          font-size: var(--text-sm);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: var(--space-lg);
        }
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
        }
        .footer-link {
          font-size: var(--text-sm);
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .footer-link:hover {
          color: var(--text-primary);
        }
        .footer-contact-link svg {
          flex-shrink: 0;
        }
        .footer-location {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: var(--text-sm);
          color: var(--text-muted);
        }
        .footer-bottom {
          max-width: var(--container-2xl);
          margin: var(--space-3xl) auto 0;
          padding-top: var(--space-xl);
          border-top: 1px solid var(--border-light);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: var(--text-sm);
          color: var(--text-dim);
        }
        .footer-made-with {
          display: flex;
          align-items: center;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--space-2xl);
          }
          .footer-bottom {
            flex-direction: column;
            gap: var(--space-sm);
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}
