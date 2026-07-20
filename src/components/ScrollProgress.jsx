import { useScrollProgress } from '../hooks/useScrollProgress';

export default function ScrollProgress() {
  const { progress } = useScrollProgress();

  return (
    <>
      <div className="scroll-progress-bar" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
        <div className="scroll-progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <style>{`
        .scroll-progress-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          z-index: 1001;
          background: transparent;
        }
        .scroll-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent), var(--secondary));
          background-size: 200% 100%;
          transition: width 0.1s ease;
          animation: shimmer 2s linear infinite;
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </>
  );
}
