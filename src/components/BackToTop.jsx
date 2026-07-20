import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <button
        className={`back-to-top ${isVisible ? 'back-to-top-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="18 15 12 9 6 15" />
        </svg>
      </button>
      <style>{`
        .back-to-top {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 900;
          width: 44px;
          height: 44px;
          border-radius: var(--radius-full);
          background: var(--bg-glass);
          backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: translateY(20px);
          pointer-events: none;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: var(--shadow-md);
        }
        .back-to-top:hover {
          background: var(--primary);
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-glow);
        }
        .back-to-top-visible {
          opacity: 1;
          transform: translateY(0);
          pointer-events: auto;
        }
        [dir="rtl"] .back-to-top {
          right: auto;
          left: 2rem;
        }
      `}</style>
    </>
  );
}
