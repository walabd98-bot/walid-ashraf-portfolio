import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import skillsData from '../data/skills';

function SkillCard({ skill, index }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="skill-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="skill-card-inner">
        <div className="skill-icon-wrapper">
          <span className="skill-icon">{skill.icon}</span>
        </div>
        <div className="skill-info">
          <h3 className="skill-name">{skill.name}</h3>
          <div className="skill-bar-wrapper">
            <div className="skill-bar">
              <div
                className="skill-bar-fill"
                style={{
                  width: isHovered ? `${skill.level}%` : '0%',
                }}
              />
            </div>
            <span className="skill-level">{skill.level}%</span>
          </div>
        </div>
      </div>
      <style>{`
        .skill-card {
          padding: var(--space-lg);
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          cursor: pointer;
          opacity: 0;
          animation: fadeInUp 0.5s ease forwards;
          transition: all 0.3s ease;
        }
        .skill-card:hover {
          border-color: var(--primary);
          box-shadow: var(--shadow-glow);
          transform: translateY(-2px);
        }
        .skill-card-inner {
          display: flex;
          align-items: center;
          gap: var(--space-md);
        }
        .skill-icon-wrapper {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-glass-light);
          border-radius: var(--radius-lg);
          flex-shrink: 0;
        }
        .skill-icon {
          font-size: 1.5rem;
        }
        .skill-info {
          flex: 1;
        }
        .skill-name {
          font-size: var(--text-sm);
          font-weight: 600;
          margin-bottom: 0.5rem;
        }
        .skill-bar-wrapper {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }
        .skill-bar {
          flex: 1;
          height: 6px;
          background: var(--bg-tertiary);
          border-radius: 3px;
          overflow: hidden;
        }
        .skill-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--accent));
          border-radius: 3px;
          transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .skill-level {
          font-size: var(--text-xs);
          font-weight: 700;
          color: var(--primary-light);
          min-width: 36px;
          text-align: right;
        }
        [dir="rtl"] .skill-level {
          text-align: left;
        }
      `}</style>
    </div>
  );
}

export default function Skills() {
  const { t } = useLanguage();

  return (
    <div className="skills-page">
      {/* Hero */}
      <section className="skills-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">{t.skills.subtitle}</span>
            <h1 className="section-title">{t.skills.title}</h1>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="section skills-section">
        <div className="container">
          {skillsData.map((category, catIndex) => (
            <div key={catIndex} className="skill-category">
              <h2 className="skill-category-title">
                {t.skills[category.category] || category.category}
              </h2>
              <div className="skills-grid">
                {category.items.map((skill, index) => (
                  <SkillCard key={skill.name} skill={skill} index={index} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .skills-hero {
          padding: 10rem var(--space-xl) 2rem;
        }
        .skills-section {
          padding-top: var(--space-2xl);
        }
        .skill-category {
          margin-bottom: var(--space-3xl);
        }
        .skill-category:last-child {
          margin-bottom: 0;
        }
        .skill-category-title {
          font-size: var(--text-2xl);
          font-weight: 700;
          margin-bottom: var(--space-xl);
          text-transform: capitalize;
        }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-md);
        }

        @media (max-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
