import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [show, setShow] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Slow down as it approaches 100
        const increment = prev < 60 ? 3 : prev < 80 ? 2 : prev < 95 ? 1 : 0.5;
        return Math.min(prev + increment, 100);
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsComplete(true);
        setTimeout(() => setShow(false), 500);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  if (!show) return null;

  return (
    <div className={`loading-screen ${isComplete ? 'loading-complete' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="2" y="2" width="60" height="60" rx="12" stroke="url(#loading-gradient)" strokeWidth="2" fill="none" className="loading-logo-border" />
            <text x="32" y="26" textAnchor="middle" fill="url(#loading-gradient)" fontSize="14" fontWeight="800" fontFamily="Inter">W</text>
            <text x="32" y="44" textAnchor="middle" fill="url(#loading-gradient)" fontSize="10" fontWeight="600" fontFamily="Inter">A</text>
            <defs>
              <linearGradient id="loading-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="loading-bar-container">
          <div className="loading-bar" style={{ width: `${progress}%` }} />
        </div>
        <div className="loading-text">
          <span className="loading-label">{t.loading.text}</span>
          <span className="loading-percentage">{Math.round(progress)}%</span>
        </div>
      </div>
      <style>{`
        .loading-screen {
          position: fixed;
          inset: 0;
          z-index: 10000;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: opacity 0.5s ease, transform 0.5s ease;
        }
        .loading-complete {
          opacity: 0;
          transform: scale(1.05);
          pointer-events: none;
        }
        .loading-content {
          text-align: center;
        }
        .loading-logo {
          margin-bottom: 2rem;
          animation: loadingPulse 2s ease-in-out infinite;
        }
        .loading-logo-border {
          stroke-dasharray: 240;
          stroke-dashoffset: 240;
          animation: drawBorder 1.5s ease forwards;
        }
        @keyframes drawBorder {
          to { stroke-dashoffset: 0; }
        }
        .loading-bar-container {
          width: 200px;
          height: 3px;
          background: rgba(255,255,255,0.1);
          border-radius: 4px;
          overflow: hidden;
          margin: 0 auto;
        }
        .loading-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent), var(--secondary));
          background-size: 200% 100%;
          border-radius: 4px;
          transition: width 0.1s ease;
          animation: shimmer 2s linear infinite;
        }
        .loading-text {
          display: flex;
          justify-content: space-between;
          margin-top: 1rem;
          font-size: var(--text-sm);
          color: var(--text-muted);
        }
        .loading-percentage {
          color: var(--primary-light);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}
