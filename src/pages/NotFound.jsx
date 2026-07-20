import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <div className="not-found-number">
          <span className="not-found-digit" data-text="4">4</span>
          <span className="not-found-digit" data-text="0">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="not-found-circle">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </span>
          <span className="not-found-digit" data-text="4">4</span>
        </div>
        <h1 className="not-found-title">{t.notFound.subtitle}</h1>
        <p className="not-found-desc">{t.notFound.desc}</p>
        <Link to="/" className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          {t.notFound.btn}
        </Link>
      </div>
      <style>{`
        .not-found-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--space-xl);
        }
        .not-found-content {
          text-align: center;
          max-width: 500px;
          animation: fadeInUp 0.6s ease;
        }
        .not-found-number {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
        }
        .not-found-digit {
          font-size: 8rem;
          font-weight: 900;
          line-height: 1;
          background: var(--gradient-text);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: inline-block;
        }
        .not-found-circle {
          width: 120px;
          height: 120px;
          animation: spin 4s linear infinite;
          opacity: 0.8;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .not-found-title {
          font-size: var(--text-3xl);
          font-weight: 800;
          margin-bottom: var(--space-md);
        }
        .not-found-desc {
          font-size: var(--text-lg);
          color: var(--text-muted);
          margin-bottom: var(--space-2xl);
          line-height: 1.6;
        }
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.875rem 2rem;
          font-weight: 600;
          font-size: var(--text-sm);
          font-family: inherit;
          text-decoration: none;
          cursor: pointer;
          border: none;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          color: white;
          border-radius: var(--radius-full);
          box-shadow: 0 4px 20px var(--primary-glow);
          transition: all 0.3s ease;
        }
        .btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 30px var(--primary-glow-strong);
        }

        @media (max-width: 640px) {
          .not-found-digit {
            font-size: 4rem;
          }
          .not-found-circle {
            width: 64px;
            height: 64px;
          }
        }
      `}</style>
    </div>
  );
}
