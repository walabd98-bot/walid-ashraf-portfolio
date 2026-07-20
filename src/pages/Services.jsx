import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import services from '../data/services';
import { SITE_CONFIG } from '../utils/constants';

export default function Services() {
  const { t } = useLanguage();

  const getServiceTitle = (key) => t.services[key]?.title || key;
  const getServiceDesc = (key) => t.services[key]?.desc || '';

  const icons = ['🌐', '🎯', '⚛️', '📊', '⚙️', '💻', '🔄', '🔧'];

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">{t.services.subtitle}</span>
            <h1 className="section-title">{t.services.title}</h1>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section services-grid-section">
        <div className="container">
          <div className="services-list">
            {services.map((service, index) => (
              <div key={service.id} className="service-detail-card">
                <div className="service-detail-header">
                  <span className="service-detail-icon">{icons[index]}</span>
                  <div className="service-detail-info">
                    <h2 className="service-detail-title">{getServiceTitle(service.key)}</h2>
                    <p className="service-detail-desc">{getServiceDesc(service.key)}</p>
                  </div>
                </div>

                <div className="service-detail-body">
                  <div className="service-detail-column">
                    <h3 className="service-detail-heading">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {t.services.features}
                    </h3>
                    <ul className="service-detail-list">
                      {service.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-detail-column">
                    <h3 className="service-detail-heading">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {t.services.process}
                    </h3>
                    <ul className="service-detail-list">
                      {service.process.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="service-detail-column">
                    <h3 className="service-detail-heading">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      {t.services.benefits}
                    </h3>
                    <ul className="service-detail-list">
                      {service.benefits.map((benefit, i) => (
                        <li key={i}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section services-cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-glow" />
            <h2 className="cta-title">{t.services.cta}</h2>
            <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              {t.services.ctaBtn}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-icon">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .services-hero {
          padding: 10rem var(--space-xl) 4rem;
        }
        .services-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-2xl);
        }
        .service-detail-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          padding: var(--space-2xl);
          transition: all 0.4s ease;
        }
        .service-detail-card:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-lg);
        }
        .service-detail-header {
          display: flex;
          gap: var(--space-lg);
          align-items: flex-start;
          margin-bottom: var(--space-xl);
          padding-bottom: var(--space-xl);
          border-bottom: 1px solid var(--border-light);
        }
        .service-detail-icon {
          font-size: 3rem;
          flex-shrink: 0;
        }
        .service-detail-title {
          font-size: var(--text-2xl);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .service-detail-desc {
          font-size: var(--text-base);
          color: var(--text-muted);
          margin: 0;
          line-height: 1.6;
        }
        .service-detail-body {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-xl);
        }
        .service-detail-heading {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: var(--text-sm);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--primary-light);
          margin-bottom: var(--space-md);
        }
        .service-detail-heading svg {
          flex-shrink: 0;
        }
        .service-detail-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .service-detail-list li {
          font-size: var(--text-sm);
          color: var(--text-muted);
          padding-left: var(--space-lg);
          position: relative;
          line-height: 1.5;
        }
        .service-detail-list li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--primary);
          opacity: 0.5;
        }
        [dir="rtl"] .service-detail-list li {
          padding-left: 0;
          padding-right: var(--space-lg);
        }
        [dir="rtl"] .service-detail-list li::before {
          left: auto;
          right: 0;
        }

        /* Buttons */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          border: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: inherit;
        }
        .btn-primary {
          background: linear-gradient(135deg, var(--primary), var(--accent));
          color: white;
          border-radius: var(--radius-full);
          box-shadow: 0 4px 20px var(--primary-glow);
        }
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px var(--primary-glow-strong);
        }
        .btn-lg {
          padding: 0.875rem 2rem;
          font-size: var(--text-sm);
        }

        .services-cta-section .cta-card {
          position: relative;
          text-align: center;
          padding: var(--space-5xl) var(--space-3xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-3xl);
          overflow: hidden;
        }
        .services-cta-section .cta-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at center, var(--primary-glow), transparent 60%);
          opacity: 0.5;
          animation: bgFloat 10s ease-in-out infinite;
        }
        .services-cta-section .cta-title {
          position: relative;
          z-index: 1;
          font-size: var(--text-3xl);
          font-weight: 800;
          margin-bottom: var(--space-xl);
        }
        .services-cta-section .btn {
          position: relative;
          z-index: 1;
        }

        @keyframes bgFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(30px, -30px) scale(1.05); }
          50% { transform: translate(-20px, 20px) scale(0.95); }
          75% { transform: translate(20px, 30px) scale(1.02); }
        }

        @media (max-width: 1024px) {
          .service-detail-body {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 768px) {
          .service-detail-body {
            grid-template-columns: 1fr;
          }
          .service-detail-header {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
}
