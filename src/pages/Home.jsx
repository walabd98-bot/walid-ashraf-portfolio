import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { STATS, SITE_CONFIG } from '../utils/constants';

export default function Home() {
  const { t } = useLanguage();

  const featuredProjects = [
    { title: 'AI SaaS Platform', slug: 'ai-saas-platform', category: 'SaaS' },
    { title: 'CRM Dashboard', slug: 'crm-dashboard', category: 'Dashboards' },
    { title: 'Multi-Vendor Marketplace', slug: 'multi-vendor-marketplace', category: 'Marketplace' },
  ];

  const servicesPreview = [
    { key: 'businessWebsites', icon: '🌐' },
    { key: 'reactApps', icon: '⚛️' },
    { key: 'dashboards', icon: '📊' },
    { key: 'businessSystems', icon: '⚙️' },
  ];

  const reasons = [
    { key: 'reason1', icon: '✨' },
    { key: 'reason2', icon: '🎯' },
    { key: 'reason3', icon: '⚡' },
    { key: 'reason4', icon: '🛠️' },
    { key: 'reason5', icon: '💬' },
    { key: 'reason6', icon: '🤝' },
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="home-page">
      {/* === Hero Section === */}
      <section className="hero-section">
        <div className="hero-particles" aria-hidden="true">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
              }}
            />
          ))}
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              {t.hero.greeting}
            </div>
            <h1 className="hero-title">
              {t.hero.name}
              <span className="hero-title-gradient">.</span>
            </h1>
            <h2 className="hero-subtitle">{t.hero.title}</h2>
            <p className="hero-description">{t.hero.subtitle}</p>
            <div className="hero-buttons">
              <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                {t.hero.cta.hire}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-icon">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <Link to="/portfolio" className="btn btn-outline btn-lg">
                {t.hero.cta.projects}
              </Link>
              <button className="btn btn-ghost btn-lg" onClick={() => scrollToSection('contact-section')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                {t.nav.contact}
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-profile-wrapper">
              <div className="hero-profile-ring" />
              <div className="hero-profile-frame">
                <img
                  src="/profile.png"
                  alt="Walid Ashraf - Frontend Developer"
                  className="hero-profile-img"
                  loading="lazy"
                  width="400"
                  height="400"
                />
              </div>
              <div className="hero-profile-glow" />
              {/* Floating tech badges */}
              <div className="profile-badge profile-badge-1">
                <span className="profile-badge-icon">⚛️</span>
                <span className="profile-badge-text">React</span>
              </div>
              <div className="profile-badge profile-badge-2">
                <span className="profile-badge-icon">⚡</span>
                <span className="profile-badge-text">Vite</span>
              </div>
              <div className="profile-badge profile-badge-3">
                <span className="profile-badge-icon">🎨</span>
                <span className="profile-badge-text">CSS3</span>
              </div>
            </div>
            <div className="hero-shape hero-shape-1" />
            <div className="hero-shape hero-shape-2" />
            <div className="hero-shape hero-shape-3" />
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">{STATS.projects}+</span>
            <span className="stat-label">{t.hero.stats.projects}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{STATS.experience}+</span>
            <span className="stat-label">{t.hero.stats.experience}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{STATS.clients}+</span>
            <span className="stat-label">{t.hero.stats.clients}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-number">{STATS.technologies}+</span>
            <span className="stat-label">{t.hero.stats.technologies}</span>
          </div>
        </div>
      </section>

      {/* === Featured Projects Preview === */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">{t.portfolio.subtitle}</span>
            <h2 className="section-title">{t.portfolio.title}</h2>
          </div>
          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <Link key={index} to={`/project/${project.slug}`} className="featured-card reveal" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="featured-card-bg">
                  <div className="featured-gradient" />
                </div>
                <div className="featured-card-content">
                  <span className="featured-category">{project.category}</span>
                  <h3 className="featured-title">{project.title}</h3>
                  <span className="featured-link">
                    {t.portfolio.details}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-cta reveal">
            <Link to="/portfolio" className="btn btn-outline">
              {t.hero.cta.projects}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* === Services Preview === */}
      <section className="section services-preview-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">{t.services.subtitle}</span>
            <h2 className="section-title">{t.services.title}</h2>
          </div>
          <div className="services-preview-grid">
            {servicesPreview.map((service, index) => (
              <div key={index} className="service-preview-card reveal" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="service-preview-icon">{service.icon}</span>
                <h3 className="service-preview-title">
                  {t.services[service.key]?.title || service.key}
                </h3>
                <p className="service-preview-desc">
                  {t.services[service.key]?.desc || ''}
                </p>
              </div>
            ))}
          </div>
          <div className="section-cta reveal">
            <Link to="/services" className="btn btn-outline">
              {t.nav.services}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* === Why Choose Me === */}
      <section className="section why-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">{t.whyMe.subtitle}</span>
            <h2 className="section-title">{t.whyMe.title}</h2>
          </div>
          <div className="why-grid">
            {reasons.map((reason, index) => (
              <div key={index} className="why-card reveal" style={{ animationDelay: `${index * 0.1}s` }}>
                <span className="why-icon">{reason.icon}</span>
                <h3 className="why-title">{t.whyMe[reason.key]?.title}</h3>
                <p className="why-desc">{t.whyMe[reason.key]?.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === Technology Stack === */}
      <section className="section tech-section">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">{t.skills.subtitle}</span>
            <h2 className="section-title">{t.skills.title}</h2>
          </div>
          <div className="tech-cloud reveal">
            {['React', 'JavaScript', 'HTML5', 'CSS3', 'Vite', 'Git', 'GitHub', 'Electron', 'Responsive Design'].map((tech, index) => (
              <span key={index} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* === CTA Section === */}
      <section id="contact-section" className="section cta-section">
        <div className="container">
          <div className="cta-card reveal">
            <div className="cta-glow" />
            <h2 className="cta-title">{t.cta.title}</h2>
            <p className="cta-desc">{t.cta.desc}</p>
            <a href={SITE_CONFIG.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
              {t.cta.btn}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="btn-icon">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        /* === Hero Section === */
        .hero-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 8rem var(--space-xl) 4rem;
          overflow: hidden;
        }
        .hero-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .particle {
          position: absolute;
          background: var(--primary);
          border-radius: 50%;
          opacity: 0.3;
          animation: float 4s ease-in-out infinite;
        }
        .hero-container {
          max-width: var(--container-2xl);
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4xl);
          align-items: center;
        }
        .hero-content {
          max-width: 600px;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: var(--bg-glass-light);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          color: var(--text-muted);
          margin-bottom: var(--space-lg);
          animation: fadeInDown 0.6s ease;
        }
        .hero-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10B981;
          animation: pulse 2s ease-in-out infinite;
        }
        .hero-title {
          font-size: var(--text-6xl);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--space-sm);
          animation: fadeInUp 0.6s ease;
        }
        .hero-title-gradient {
          background: var(--gradient-primary);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-subtitle {
          font-size: var(--text-2xl);
          font-weight: 600;
          color: var(--primary-light);
          margin-bottom: var(--space-lg);
          animation: fadeInUp 0.6s ease;
          animation-delay: 0.1s;
        }
        .hero-description {
          font-size: var(--text-lg);
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: var(--space-2xl);
          animation: fadeInUp 0.6s ease;
          animation-delay: 0.2s;
        }
        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: var(--space-md);
          animation: fadeInUp 0.6s ease;
          animation-delay: 0.3s;
        }
        .hero-buttons .btn-icon {
          margin-left: 0.5rem;
        }
        [dir="rtl"] .hero-buttons .btn-icon {
          margin-left: 0;
          margin-right: 0.5rem;
        }

        /* === Hero Visual === */
        .hero-visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-profile-wrapper {
          position: relative;
          width: 380px;
          height: 380px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeInUp 0.8s ease;
          animation-delay: 0.2s;
        }
        .hero-profile-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          background: conic-gradient(from 0deg, var(--primary), var(--accent), var(--secondary), var(--primary));
          animation: gradientRotation 6s linear infinite;
          mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
          -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
        }
        .hero-profile-frame {
          position: relative;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          overflow: hidden;
          background: var(--bg-tertiary);
          box-shadow: var(--shadow-xl), 0 0 60px var(--primary-glow);
          border: 3px solid var(--border-color);
        }
        .hero-profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hero-profile-frame:hover .hero-profile-img {
          transform: scale(1.05);
        }
        .hero-profile-glow {
          position: absolute;
          inset: -40px;
          border-radius: 50%;
          background: radial-gradient(circle at center, var(--primary-glow), transparent 70%);
          opacity: 0.4;
          animation: pulse 3s ease-in-out infinite;
          pointer-events: none;
        }
        .profile-badge {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 0.9rem;
          background: var(--bg-glass);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          animation: float 4s ease-in-out infinite;
          white-space: nowrap;
          z-index: 2;
        }
        .profile-badge-icon {
          font-size: 0.9rem;
        }
        .profile-badge-text {
          font-size: var(--text-xs);
          font-weight: 600;
          color: var(--text-primary);
        }
        .profile-badge-1 {
          top: 10%;
          right: -5%;
          animation-delay: 0s;
        }
        .profile-badge-2 {
          bottom: 15%;
          left: -8%;
          animation-delay: -1.5s;
        }
        .profile-badge-3 {
          bottom: -5%;
          right: 5%;
          animation-delay: -3s;
        }
        .hero-shape {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.15;
          animation: float 6s ease-in-out infinite;
        }
        .hero-shape-1 {
          width: 300px;
          height: 300px;
          background: var(--primary);
          top: -20%;
          right: -10%;
          animation-delay: 0s;
        }
        .hero-shape-2 {
          width: 200px;
          height: 200px;
          background: var(--accent);
          bottom: -10%;
          left: -10%;
          animation-delay: -2s;
        }
        .hero-shape-3 {
          width: 150px;
          height: 150px;
          background: var(--secondary);
          top: 30%;
          right: 20%;
          animation-delay: -4s;
        }

        /* === Hero Stats === */
        .hero-stats {
          max-width: var(--container-2xl);
          margin: var(--space-4xl) auto 0;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--space-2xl);
          padding: var(--space-xl);
          background: var(--bg-glass);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          animation: fadeInUp 0.6s ease;
          animation-delay: 0.4s;
        }
        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }
        .stat-number {
          font-size: var(--text-3xl);
          font-weight: 800;
          background: var(--gradient-text);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .stat-label {
          font-size: var(--text-xs);
          color: var(--text-muted);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border-light);
        }

        /* === Sections === */
        .section {
          padding: var(--space-6xl) var(--space-xl);
        }
        .container {
          max-width: var(--container-2xl);
          margin: 0 auto;
        }
        .section-cta {
          text-align: center;
          margin-top: var(--space-3xl);
        }

        /* === Featured Projects === */
        .featured-section {
          background: var(--bg-secondary);
        }
        .featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .featured-card {
          position: relative;
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          overflow: hidden;
          text-decoration: none;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          min-height: 280px;
          display: flex;
          align-items: flex-end;
        }
        .featured-card:hover {
          border-color: var(--primary);
          transform: translateY(-8px);
          box-shadow: var(--shadow-xl), var(--shadow-glow);
        }
        .featured-card-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }
        .featured-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.04));
          transition: opacity 0.4s ease;
        }
        .featured-card:hover .featured-gradient {
          opacity: 0.8;
        }
        .featured-card-content {
          position: relative;
          z-index: 1;
        }
        .featured-category {
          display: inline-block;
          font-size: var(--text-xs);
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          background: var(--bg-glass-light);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          margin-bottom: var(--space-md);
        }
        .featured-title {
          font-size: var(--text-2xl);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-md);
        }
        .featured-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--primary-light);
          transition: gap 0.3s ease;
        }
        .featured-card:hover .featured-link {
          gap: 0.75rem;
        }

        /* === Services Preview === */
        .services-preview-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        .service-preview-card {
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          text-align: center;
          transition: all 0.4s ease;
        }
        .service-preview-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .service-preview-icon {
          font-size: 2.5rem;
          display: block;
          margin-bottom: var(--space-lg);
        }
        .service-preview-title {
          font-size: var(--text-lg);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .service-preview-desc {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        /* === Why Choose Me === */
        .why-section {
          background: var(--bg-secondary);
        }
        .why-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .why-card {
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          transition: all 0.4s ease;
        }
        .why-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .why-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: var(--space-md);
        }
        .why-title {
          font-size: var(--text-lg);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .why-desc {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        /* === Tech Stack === */
        .tech-cloud {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: var(--space-md);
        }
        .tech-badge {
          padding: 0.75rem 1.5rem;
          background: var(--bg-glass);
          backdrop-filter: blur(8px);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--text-secondary);
          transition: all 0.3s ease;
        }
        .tech-badge:hover {
          border-color: var(--primary);
          color: var(--primary-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-glow);
        }

        /* === CTA Section === */
        .cta-section {
          padding-bottom: var(--space-6xl);
        }
        .cta-card {
          position: relative;
          text-align: center;
          padding: var(--space-5xl) var(--space-3xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-3xl);
          overflow: hidden;
        }
        .cta-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at center, var(--primary-glow), transparent 60%);
          opacity: 0.5;
          animation: bgFloat 10s ease-in-out infinite;
        }
        .cta-title {
          position: relative;
          z-index: 1;
          font-size: var(--text-4xl);
          font-weight: 800;
          margin-bottom: var(--space-md);
        }
        .cta-desc {
          position: relative;
          z-index: 1;
          font-size: var(--text-lg);
          color: var(--text-muted);
          max-width: 500px;
          margin: 0 auto var(--space-2xl);
        }
        .cta-card .btn {
          position: relative;
          z-index: 1;
        }

        /* === Buttons === */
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
        .btn-outline {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
        }
        .btn-outline:hover {
          border-color: var(--primary);
          color: var(--primary-light);
          box-shadow: var(--shadow-glow);
        }
        .btn-ghost {
          background: transparent;
          color: var(--text-muted);
          border-radius: var(--radius-full);
        }
        .btn-ghost:hover {
          color: var(--text-primary);
          background: var(--bg-glass-light);
        }
        .btn-lg {
          padding: 0.875rem 2rem;
          font-size: var(--text-sm);
        }
        .btn-sm {
          padding: 0.5rem 1.25rem;
          font-size: var(--text-sm);
        }

        /* === Reveal Animation === */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* === Responsive === */
        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-content {
            max-width: 100%;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-visual {
            display: none;
          }
          .featured-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .services-preview-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .why-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .hero-profile-wrapper {
            width: 260px;
            height: 260px;
          }
          .hero-profile-frame {
            width: 220px;
            height: 220px;
          }
          .profile-badge {
            display: none;
          }
        }
        @media (max-width: 768px) and (min-width: 481px) {
          .hero-visual {
            display: flex;
            margin-top: var(--space-2xl);
          }
          .hero-profile-wrapper {
            width: 200px;
            height: 200px;
          }
          .hero-profile-frame {
            width: 170px;
            height: 170px;
          }
          .hero-profile-ring {
            display: none;
          }
        }
        @media (max-width: 768px) {
          .hero-title {
            font-size: var(--text-4xl);
          }
          .hero-stats {
            flex-wrap: wrap;
            gap: var(--space-lg);
          }
          .stat-divider {
            display: none;
          }
          .featured-grid {
            grid-template-columns: 1fr;
          }
          .services-preview-grid {
            grid-template-columns: 1fr;
          }
          .why-grid {
            grid-template-columns: 1fr;
          }
          .cta-title {
            font-size: var(--text-2xl);
          }
        }
      `}</style>
    </div>
  );
}
