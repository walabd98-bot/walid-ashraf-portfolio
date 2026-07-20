import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [tiltStyle, setTiltStyle] = useState({});
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef(null);

  const handleImageError = () => setImageError(true);
  const { t } = useLanguage();

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Business Websites': 'var(--primary)',
      'Dashboards': 'var(--accent)',
      'SaaS': '#10B981',
      'Desktop Apps': '#F59E0B',
      'Management Systems': '#EF4444',
      'Marketplace': '#EC4899',
    };
    return colors[category] || 'var(--primary)';
  };

  return (
    <div
      ref={cardRef}
      className={`project-card ${isHovered ? 'project-card-hovered' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ animationDelay: `${(index % 6) * 0.1}s` }}
    >
      <div className="project-card-inner" style={tiltStyle}>
        {/* Cover Image */}
        <div className="project-card-image">
          {project.coverImage && !imageError ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="project-card-cover"
              loading="lazy"
              onError={handleImageError}
            />
          ) : null}
          <div className="project-card-placeholder" style={{ display: (project.coverImage && !imageError) ? 'none' : 'flex' }}>
            <div className="placeholder-gradient" />
            <div className="placeholder-content">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="placeholder-icon">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
              <span className="placeholder-title">{project.title}</span>
            </div>
          </div>
          <div className={`project-card-overlay ${isHovered ? 'overlay-visible' : ''}`}>
            <span className="overlay-hint">View Project</span>
          </div>
        </div>

        {/* Content */}
        <div className="project-card-content">
          <div className="project-card-header">
            <span className="project-category-badge" style={{ backgroundColor: getCategoryColor(project.category), color: '#fff' }}>
              {project.category}
            </span>
            <span className="project-year">{project.completionYear}</span>
          </div>

          <h3 className="project-card-title">{project.title}</h3>
          <p className="project-card-description">{project.shortDescription}</p>

          {/* Technologies */}
          <div className="project-card-tags">
            {project.technologies.slice(0, 4).map((tech, i) => (
              <span key={i} className="project-tag">{tech}</span>
            ))}
            {project.technologies.length > 4 && (
              <span className="project-tag project-tag-more">+{project.technologies.length - 4}</span>
            )}
          </div>

          {/* Actions */}
          <div className="project-card-actions">
            <Link to={`/project/${project.slug}`} className="btn btn-primary btn-sm">
              {t.portfolio.details}
            </Link>
            <div className="project-card-links">
              {project.liveDemoUrl && (
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn-icon-sm" title={t.portfolio.liveDemo}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-icon-sm" title={t.portfolio.github}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Glow effect */}
        <div className={`project-card-glow ${isHovered ? 'glow-visible' : ''}`} />
      </div>

      <style>{`
        .project-card {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }
        .project-card-inner {
          position: relative;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          overflow: hidden;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          height: 100%;
          display: flex;
          flex-direction: column;
          will-change: transform;
        }
        .project-card-hovered .project-card-inner {
          border-color: var(--border-hover);
          box-shadow: var(--shadow-xl), var(--shadow-glow);
        }
        .project-card-image {
          position: relative;
          width: 100%;
          aspect-ratio: 16/10;
          overflow: hidden;
          background: var(--bg-tertiary);
        }
        .project-card-cover {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .project-card-hovered .project-card-cover {
          transform: scale(1.08);
        }
        .project-card-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .placeholder-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, 
            rgba(99, 102, 241, 0.1), 
            rgba(139, 92, 246, 0.05),
            rgba(6, 182, 212, 0.1)
          );
          animation: gradientMove 6s ease infinite;
          background-size: 200% 200%;
        }
        .placeholder-content {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-muted);
        }
        .placeholder-icon {
          opacity: 0.5;
        }
        .placeholder-title {
          font-size: var(--text-sm);
          font-weight: 600;
          opacity: 0.6;
        }
        .project-card-overlay {
          position: absolute;
          inset: 0;
          background: rgba(5, 8, 22, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .overlay-visible {
          opacity: 1;
        }
        .overlay-hint {
          font-size: var(--text-sm);
          font-weight: 600;
          color: white;
          padding: 0.75rem 1.5rem;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: var(--radius-full);
          transform: translateY(10px);
          transition: transform 0.4s ease;
        }
        .overlay-visible .overlay-hint {
          transform: translateY(0);
        }
        .project-card-content {
          padding: var(--space-lg);
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .project-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-sm);
        }
        .project-category-badge {
          font-size: var(--text-xs);
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .project-year {
          font-size: var(--text-xs);
          color: var(--text-dim);
          font-weight: 500;
        }
        .project-card-title {
          font-size: var(--text-xl);
          font-weight: 700;
          line-height: 1.3;
          margin: 0;
        }
        .project-card-description {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .project-card-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.375rem;
        }
        .project-tag {
          font-size: var(--text-xs);
          padding: 0.2rem 0.6rem;
          background: var(--bg-glass-light);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-weight: 500;
        }
        .project-tag-more {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        .project-card-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-sm);
          margin-top: auto;
          padding-top: var(--space-md);
          border-top: 1px solid var(--border-light);
        }
        .project-card-links {
          display: flex;
          gap: 0.375rem;
        }
        .btn-icon-sm {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          transition: all 0.3s ease;
        }
        .btn-icon-sm:hover {
          border-color: var(--primary);
          color: var(--primary);
          background: var(--bg-glass-light);
        }
        .project-card-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at center, var(--primary-glow), transparent 60%);
          opacity: 0;
          transition: opacity 0.5s ease;
          pointer-events: none;
        }
        .glow-visible {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
