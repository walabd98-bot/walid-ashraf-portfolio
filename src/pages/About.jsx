import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const timeline = [
    { year: '2021', title: 'Started Journey', desc: 'Began web development journey with HTML, CSS, and JavaScript.' },
    { year: '2022', title: 'React Mastery', desc: 'Deep-dived into React, building complex applications and mastering hooks.' },
    { year: '2023', title: 'Professional Growth', desc: 'Started taking on professional projects, building business systems and dashboards.' },
    { year: '2024', title: 'Full Curriculum', desc: 'Expanded expertise to include Electron apps, complex SaaS platforms, and enterprise solutions.' },
    { year: '2025', title: '15+ Projects', desc: 'Delivered 15+ successful projects across diverse industries and domains.' },
    { year: '2026', title: 'Continued Excellence', desc: 'Pushing boundaries with modern web technologies and premium digital experiences.' },
  ];

  const values = ['quality', 'innovation', 'reliability', 'detail'];
  const processSteps = ['step1', 'step2', 'step3', 'step4', 'step5', 'step6'];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">{t.about.subtitle}</span>
            <h1 className="section-title">{t.about.title}</h1>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <div className="about-profile-wrapper">
                <img
                  src="/profile.png"
                  alt="Walid Ashraf - Frontend Developer"
                  className="about-profile-img"
                  loading="lazy"
                  width="300"
                  height="300"
                />
              </div>
              <h2 className="story-heading">{t.about.story.heading}</h2>
              <p className="story-text">{t.about.story.p1}</p>
              <p className="story-text">{t.about.story.p2}</p>
            </div>
            <div className="story-visual">
              <div className="story-card">
                <div className="story-card-icon">💡</div>
                <h3>{t.about.mission.heading}</h3>
                <p>{t.about.mission.text}</p>
              </div>
              <div className="story-card">
                <div className="story-card-icon">🎯</div>
                <h3>{t.about.vision.heading}</h3>
                <p>{t.about.vision.text}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="section journey-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.about.journey.heading}</h2>
          </div>
          <div className="timeline">
            {timeline.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker">
                  <div className="timeline-dot" />
                  <div className="timeline-line" />
                </div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.about.values.heading}</h2>
          </div>
          <div className="values-grid">
            {values.map((key, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {index === 0 && '✨'}
                  {index === 1 && '💡'}
                  {index === 2 && '🤝'}
                  {index === 3 && '🎯'}
                </div>
                <h3 className="value-title">{t.about.values[key].title}</h3>
                <p className="value-desc">{t.about.values[key].desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">{t.about.process.heading}</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div key={index} className="process-step">
                <div className="process-number">0{index + 1}</div>
                <h3 className="process-title">{t.about.process[step].title}</h3>
                <p className="process-desc">{t.about.process[step].desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .about-hero {
          padding: 10rem var(--space-xl) 4rem;
        }
        .story-section {
          background: var(--bg-secondary);
        }
        .story-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-4xl);
          align-items: center;
        }
        .about-profile-wrapper {
          width: 240px;
          height: 240px;
          border-radius: 50%;
          overflow: hidden;
          margin-bottom: var(--space-xl);
          border: 3px solid var(--border-color);
          box-shadow: var(--shadow-lg), 0 0 40px var(--primary-glow);
          transition: all 0.4s ease;
        }
        .about-profile-wrapper:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-xl), 0 0 60px var(--primary-glow-strong);
          transform: translateY(-4px);
        }
        .about-profile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s ease;
        }
        .about-profile-wrapper:hover .about-profile-img {
          transform: scale(1.08);
        }
        .story-heading {
          font-size: var(--text-3xl);
          font-weight: 800;
          margin-bottom: var(--space-lg);
        }
        .story-text {
          font-size: var(--text-lg);
          color: var(--text-muted);
          line-height: 1.8;
          margin-bottom: var(--space-md);
        }
        .story-visual {
          display: flex;
          flex-direction: column;
          gap: var(--space-lg);
        }
        .story-card {
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          transition: all 0.3s ease;
        }
        .story-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .story-card-icon {
          font-size: 2rem;
          margin-bottom: var(--space-md);
        }
        .story-card h3 {
          font-size: var(--text-xl);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .story-card p {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.7;
          margin: 0;
        }

        /* Timeline */
        .journey-section {
          background: var(--bg-primary);
        }
        .timeline {
          max-width: 700px;
          margin: 0 auto;
          position: relative;
        }
        .timeline-item {
          display: flex;
          gap: var(--space-xl);
          position: relative;
        }
        .timeline-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .timeline-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--gradient-primary);
          border: 3px solid var(--bg-primary);
          box-shadow: 0 0 20px var(--primary-glow);
          z-index: 1;
          flex-shrink: 0;
        }
        .timeline-line {
          width: 2px;
          flex: 1;
          background: linear-gradient(to bottom, var(--primary), var(--accent));
          opacity: 0.3;
          margin: 4px 0;
        }
        .timeline-item:last-child .timeline-line {
          display: none;
        }
        .timeline-content {
          padding-bottom: var(--space-2xl);
        }
        .timeline-year {
          display: inline-block;
          font-size: var(--text-xs);
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          background: var(--primary);
          color: white;
          border-radius: var(--radius-full);
          margin-bottom: var(--space-sm);
        }
        .timeline-title {
          font-size: var(--text-xl);
          font-weight: 700;
          margin-bottom: var(--space-xs);
        }
        .timeline-desc {
          font-size: var(--text-sm);
          color: var(--text-muted);
          margin: 0;
          line-height: 1.6;
        }

        /* Values */
        .values-section {
          background: var(--bg-secondary);
        }
        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--space-lg);
        }
        .value-card {
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          text-align: center;
          transition: all 0.3s ease;
        }
        .value-card:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .value-icon {
          font-size: 2.5rem;
          margin-bottom: var(--space-md);
        }
        .value-title {
          font-size: var(--text-lg);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .value-desc {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        /* Process */
        .process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }
        .process-step {
          padding: var(--space-2xl);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-2xl);
          position: relative;
          transition: all 0.3s ease;
        }
        .process-step:hover {
          border-color: var(--primary);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }
        .process-number {
          font-size: var(--text-4xl);
          font-weight: 900;
          background: var(--gradient-text);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: var(--space-md);
          line-height: 1;
        }
        .process-title {
          font-size: var(--text-lg);
          font-weight: 700;
          margin-bottom: var(--space-sm);
        }
        .process-desc {
          font-size: var(--text-sm);
          color: var(--text-muted);
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .story-grid {
            grid-template-columns: 1fr;
          }
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .process-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .values-grid,
          .process-grid {
            grid-template-columns: 1fr;
          }
          .process-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
