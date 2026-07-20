import { useRef, useCallback } from 'react';

export default function MagneticButton({ children, className = '', as = 'div', ...props }) {
  const buttonRef = useRef(null);
  const rippleRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    buttonRef.current.style.setProperty('--magnetic-x', `${x * 0.3}px`);
    buttonRef.current.style.setProperty('--magnetic-y', `${y * 0.3}px`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!buttonRef.current) return;
    buttonRef.current.style.setProperty('--magnetic-x', '0px');
    buttonRef.current.style.setProperty('--magnetic-y', '0px');
  }, []);

  const handleClick = useCallback((e) => {
    if (!rippleRef.current) return;
    const rect = rippleRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.className = 'magnetic-ripple';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    
    rippleRef.current.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, []);

  const Tag = as;

  return (
    <Tag
      ref={buttonRef}
      className={`magnetic-wrapper ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      {...props}
    >
      <span ref={rippleRef} className="magnetic-ripple-container" />
      {children}
      <style>{`
        .magnetic-wrapper {
          display: inline-flex;
          position: relative;
          transform: translate(var(--magnetic-x, 0), var(--magnetic-y, 0));
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: visible;
        }
        .magnetic-ripple-container {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
        }
        .magnetic-ripple {
          position: absolute;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.3);
          transform: translate(-50%, -50%) scale(0);
          animation: rippleEffect 0.6s ease-out forwards;
          pointer-events: none;
        }
        @keyframes rippleEffect {
          to {
            transform: translate(-50%, -50%) scale(8);
            opacity: 0;
          }
        }
        [data-theme="light"] .magnetic-ripple {
          background: rgba(99, 102, 241, 0.15);
        }
      `}</style>
    </Tag>
  );
}
