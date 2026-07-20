import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import projects from '../data/projects';
import Gallery from '../components/Gallery';
import { getRelatedProjects } from '../utils/helpers';

export default function ProjectDetails() {
  const { slug } = useParams();
  const { t } = useLanguage();

  const project = projects.find(p => p.slug === slug);
  const relatedProjects = project ? getRelatedProjects(project, projects, 3) : [];

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project Not Found</h2>
        <Link to="/portfolio" className="btn btn-outline">{t.projectDetails.backToPortfolio}</Link>
        <style>{`
          .project-not-found {
            padding: 12rem var(--space-xl);
            text-align: center;
          }
        `}</style>
      </div>
    );
  }

  const currentIndex = projects.findIndex(p => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <div className="project-details-page">
      {/* Hero Banner */}
      <section className="project-hero">
        <div className="project-hero-bg">
          <div className="project-hero-gradient" />
        </div>
        <div className="project-hero-content">
          <Link to="/portfolio" className="back-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {t.projectDetails.backToPortfolio}
          </Link>
          <div className="project-hero-badge">
            <span className="project-hero-category">{project.category}</span>
            <span className="project-hero-year">{project.completionYear}</span>
          </div>
          <h1 className="project-hero-title">{project.title}</h1>
          <p className="project-hero-desc">{project.shortDescription}</p>
          <div className="project-hero-actions">
            {project.liveDemoUrl && (
              <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                {t.projectDetails.liveDemo}
              </a>
            )}
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                {t.projectDetails.github}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section project-content">
        <div className="container">
          <div className="project-layout">
            {/* Main Content */}
            <div className="project-main">
              {/* Overview */}
              <div className="project-section">
                <h2 className="project-section-title">{t.projectDetails.overview}</h2>
                <p className="project-text">{project.fullDescription}</p>
              </div>

              {/* Business Goal */}
              {project.businessGoal && (
                <div className="project-section">
                  <h2 className="project-section-title">{t.projectDetails.businessGoal}</h2>
                  <p className="project-text">{project.businessGoal}</p>
                </div>
              )}

              {/* Problem & Solution */}
              <div className="project-grid-2">
                {project.problem && (
                  <div className="project-card-mini">
                    <div className="project-card-mini-icon">⚠️</div>
                    <h3>{t.projectDetails.problem}</h3>
                    <p>{project.problem}</p>
                  </div>
                )}
                {project.solution && (
                  <div className="project-card-mini">
                    <div className="project-card-mini-icon">✅</div>
                    <h3>{t.projectDetails.solution}</h3>
                    <p>{project.solution}</p>
                  </div>
                )}
              </div>

              {/* Features */}
              {project.features && project.features.length > 0 && (
                <div className="project-section">
                  <h2 className="project-section-title">{t.projectDetails.features}</h2>
                  <div className="project-features-grid">
                    {project.features.map((feature, index) => (
                      <div key={index} className="project-feature-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Challenges */}
              {project.challenges && (
                <div className="project-section">
                  <h2 className="project-section-title">{t.projectDetails.challenges}</h2>
                  <p className="project-text">{project.challenges}</p>
                </div>
              )}

              {/* Gallery */}
              <div className="project-section">
                <h2 className="project-section-title">{t.projectDetails.gallery}</h2>
                <Gallery images={project.gallery} projectTitle={project.title} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="project-sidebar">
              {/* Tech Stack */}
              <div className="sidebar-card">
                <h3 className="sidebar-title">{t.projectDetails.techStack}</h3>
                <div className="sidebar-tech-list">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="sidebar-tech-badge">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Project Info */}
              <div className="sidebar-card">
                <h3 className="sidebar-title">Project Info</h3>
                <div className="sidebar-info">
                  <div className="sidebar-info-item">
                    <span className="sidebar-info-label">Category</span>
                    <span className="sidebar-info-value">{project.category}</span>
                  </div>
                  <div className="sidebar-info-item">
                    <span className="sidebar-info-label">Year</span>
                    <span className="sidebar-info-value">{project.completionYear}</span>
                  </div>
                  <div className="sidebar-info-item">
                    <span className="sidebar-info-label">Status</span>
                    <span className="sidebar-info-value sidebar-info-status">{project.status}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="sidebar-actions">
                {project.liveDemoUrl && (
                  <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-block">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    {t.projectDetails.liveDemo}
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    {t.projectDetails.github}
                  </a>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="section project-navigation">
        <div className="container">
          <div className="project-nav-grid">
            {prevProject ? (
              <Link to={`/project/${prevProject.slug}`} className="project-nav-link prev">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                <div className="project-nav-info">
                  <span className="project-nav-label">{t.projectDetails.prevProject}</span>
                  <span className="project-nav-title">{prevProject.title}</span>
                </div>
              </Link>
            ) : <div />}
            {nextProject ? (
              <Link to={`/project/${nextProject.slug}`} className="project-nav-link next">
                <div className="project-nav-info">
                  <span className="project-nav-label">{t.projectDetails.nextProject}</span>
                  <span className="project-nav-title">{nextProject.title}</span>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="section related-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">{t.portfolio.related}</h2>
            </div>
            <div className="related-grid">
              {relatedProjects.map((p, index) => (
                <Link key={p.id} to={`/project/${p.slug}`} className="related-card">
                  <div className="related-card-bg" />
                  <h3 className="related-card-title">{p.title}</h3>
                  <span className="related-card-category">{p.category}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        .project-hero {
          position: relative;
          padding: 10rem var(--space-xl) 4rem;
          overflow: hidden;
        }
        .project-hero-bg {
          position: absolute;
          inset: 0;
        }
        .project-hero-gradient {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, rgba(99,102,241,0.15), transparent 70%);
        }
        .project-hero-content {
          max-width: var(--container-xl);
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: var(--text-sm);
          color: var(--text-muted);
          text-decoration: none;
          margin-bottom: var(--space-lg);
          transition: color 0.3s ease;
        }
        .back-link:hover {
          color: var(--primary-light);
        }
        .project-hero-badge {
          display: flex;
          gap: var(--space-sm);
          margin-bottom: var(--space-md);
        }
        .project-hero-category,
        .project-hero-year {
          font-size: var(--text-xs);
          font-weight: 600;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
        }
        .project-hero-category {
          background: var(--primary);
          color: white;
        }
        .project-hero-year {
          background: var(--bg-glass-light);
          color: var(--text-muted);
          border: 1px solid var(--border-light);
        }
        .project-hero-title {
          font-size: var(--text-5xl);
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: var(--space-md);
        }
        .project-hero-desc {
          font-size: var(--text-lg);
          color: var(--text-muted);
          max-width: 600px;
          line-height: 1.7;
          margin-bottom: var(--space-xl);
        }
        .project-hero-actions {
          display: flex;
          gap: var(--space-md);
        }

        /* Project Content Layout */
        .project-layout {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: var(--space-3xl);
        }
        .project-section {
          margin-bottom: var(--space-3xl);
        }
        .project-section-title {
          font-size: var(--text-2xl);
          font-weight: 700;
          margin-bottom: var(--space-lg);
        }
        .project-text {
          font-size: var(--text-base);
          color: var(--text-muted);
          line-height: 1.8;
          margin: 0;
        }
        .project-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
          margin-bottom: var(--space-3xl);
        }
        .project-card-mini {
          padding: var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          transition: all 0.3s ease;
        }
        .project-card-mini:hover {
          border-color: var(--primary);
        }
        .project-card-mini-icon {
          font-size: 1.5rem;
          margin-bottom: var(--space-md);
        }
        .project-card-mini h3 {
          font-size: var(--text-lg);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .project-card-mini p {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.7;
          margin: 0;
        }
        .project-features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: var(--space-md);
        }
        .project-feature-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: var(--text-sm);
          color: var(--text-muted);
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }
        .project-feature-item svg {
          flex-shrink: 0;
        }

        /* Sidebar */
        .project-sidebar {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }
        .sidebar-card {
          padding: var(--space-xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
        }
        .sidebar-title {
          font-size: var(--text-sm);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          margin-bottom: var(--space-lg);
        }
        .sidebar-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .sidebar-tech-badge {
          font-size: var(--text-xs);
          padding: 0.35rem 0.75rem;
          background: var(--bg-glass-light);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-weight: 500;
        }
        .sidebar-info {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
        }
        .sidebar-info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .sidebar-info-label {
          font-size: var(--text-sm);
          color: var(--text-muted);
        }
        .sidebar-info-value {
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--text-primary);
        }
        .sidebar-info-status {
          text-transform: capitalize;
          color: #10B981;
        }
        .sidebar-actions {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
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
          transition: all 0.3s ease;
          font-family: inherit;
          font-size: var(--text-sm);
        }
        .btn-primary {
          padding: 0.75rem 1.5rem;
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
          padding: 0.75rem 1.5rem;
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
        .btn-block {
          width: 100%;
        }

        /* Navigation */
        .project-navigation {
          padding-top: 0;
        }
        .project-nav-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-lg);
        }
        .project-nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-md);
          padding: var(--space-lg);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .project-nav-link:hover {
          border-color: var(--primary);
        }
        .project-nav-link.next {
          text-align: right;
          justify-content: flex-end;
        }
        [dir="rtl"] .project-nav-link.next {
          text-align: left;
          justify-content: flex-start;
        }
        .project-nav-label {
          display: block;
          font-size: var(--text-xs);
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }
        .project-nav-title {
          display: block;
          font-size: var(--text-sm);
          font-weight: 600;
          color: var(--text-primary);
        }
        .project-nav-link svg {
          color: var(--text-muted);
          flex-shrink: 0;
        }

        /* Related */
        .related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .related-card {
          position: relative;
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          text-decoration: none;
          overflow: hidden;
          transition: all 0.4s ease;
          min-height: 200px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }
        .related-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .related-card-bg {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(99,102,241,0.06), rgba(139,92,246,0.03));
        }
        .related-card-title {
          position: relative;
          z-index: 1;
          font-size: var(--text-lg);
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: var(--space-xs);
        }
        .related-card-category {
          position: relative;
          z-index: 1;
          font-size: var(--text-xs);
          color: var(--text-muted);
          font-weight: 500;
        }

        @media (max-width: 1024px) {
          .project-layout {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .project-hero-title {
            font-size: var(--text-3xl);
          }
          .project-grid-2 {
            grid-template-columns: 1fr;
          }
          .project-features-grid {
            grid-template-columns: 1fr;
          }
          .related-grid {
            grid-template-columns: 1fr;
          }
          .project-nav-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
