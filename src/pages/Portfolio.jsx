import { useState, useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ProjectCard from '../components/ProjectCard';
import projects from '../data/projects';
import { FILTER_CATEGORIES, SORT_OPTIONS, PROJECTS_PER_PAGE } from '../utils/constants';
import { filterProjectsByCategory, searchProjects, sortProjects } from '../utils/helpers';

export default function Portfolio() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    let result = filterProjectsByCategory(projects, activeFilter);
    result = searchProjects(result, searchQuery);
    result = sortProjects(result, sortBy);
    return result;
  }, [activeFilter, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredAndSorted.length / PROJECTS_PER_PAGE);
  const paginatedProjects = filteredAndSorted.slice(
    (currentPage - 1) * PROJECTS_PER_PAGE,
    currentPage * PROJECTS_PER_PAGE
  );

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    setCurrentPage(1);
  };

  const getFilterLabel = (category) => {
    const filterKeyMap = {
      'All': 'all',
      'Business Websites': 'business',
      'Dashboards': 'dashboard',
      'SaaS': 'saas',
      'Desktop Apps': 'desktop',
      'Management Systems': 'management',
      'Marketplace': 'marketplace',
    };
    const key = filterKeyMap[category] || 'all';
    return t.portfolio.filter[key] || category;
  };

  const getSortLabel = (sort) => {
    return t.portfolio.sort[sort] || sort;
  };

  return (
    <div className="portfolio-page">
      {/* Hero */}
      <section className="portfolio-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">{t.portfolio.subtitle}</span>
            <h1 className="section-title">{t.portfolio.title}</h1>
          </div>
        </div>
      </section>

      <section className="section portfolio-section">
        <div className="container">
          {/* Search & Controls */}
          <div className="portfolio-controls">
            <div className="search-wrapper">
              <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                className="search-input"
                placeholder={t.portfolio.search}
                value={searchQuery}
                onChange={handleSearchChange}
                aria-label="Search projects"
              />
            </div>
            <div className="sort-wrapper">
              <label htmlFor="sort-select" className="sort-label">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="6" y1="12" x2="21" y2="12" />
                  <line x1="9" y1="18" x2="21" y2="18" />
                </svg>
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                aria-label="Sort projects"
              >
                {SORT_OPTIONS.map(sort => (
                  <option key={sort} value={sort}>{getSortLabel(sort)}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Filters */}
          <div className="portfolio-filters">
            {FILTER_CATEGORIES.map(category => (
              <button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'filter-btn-active' : ''}`}
                onClick={() => handleFilterChange(category)}
              >
                {getFilterLabel(category)}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          {paginatedProjects.length > 0 ? (
            <div className="portfolio-grid">
              {paginatedProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="portfolio-empty">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              <p>{t.portfolio.noResults}</p>
              <button className="btn btn-outline" onClick={() => { setSearchQuery(''); setActiveFilter('All'); }}>
                Clear Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                {t.portfolio.pagination.prev}
              </button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => (
                  <button
                    key={i + 1}
                    className={`pagination-page ${currentPage === i + 1 ? 'pagination-page-active' : ''}`}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <button
                className="pagination-btn"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                {t.portfolio.pagination.next}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>

      <style>{`
        .portfolio-hero {
          padding: 10rem var(--space-xl) 2rem;
        }
        .portfolio-section {
          padding-top: var(--space-2xl);
        }

        /* Controls */
        .portfolio-controls {
          display: flex;
          gap: var(--space-md);
          margin-bottom: var(--space-xl);
          align-items: center;
        }
        .search-wrapper {
          flex: 1;
          position: relative;
          max-width: 400px;
        }
        .search-icon {
          position: absolute;
          left: var(--space-md);
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          padding: 0.75rem var(--space-md) 0.75rem 2.75rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-primary);
          font-size: var(--text-sm);
          font-family: inherit;
          transition: all 0.3s ease;
        }
        .search-input:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px var(--primary-glow);
        }
        .search-input::placeholder {
          color: var(--text-dim);
        }
        [dir="rtl"] .search-icon {
          left: auto;
          right: var(--space-md);
        }
        [dir="rtl"] .search-input {
          padding: 0.75rem 2.75rem 0.75rem var(--space-md);
        }
        .sort-wrapper {
          display: flex;
          align-items: center;
          gap: var(--space-sm);
        }
        .sort-label {
          display: flex;
          align-items: center;
          color: var(--text-muted);
        }
        .sort-select {
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-primary);
          font-size: var(--text-sm);
          font-family: inherit;
          cursor: pointer;
          transition: all 0.3s ease;
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          padding-right: 2rem;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394A3B8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.75rem center;
        }
        .sort-select:focus {
          outline: none;
          border-color: var(--primary);
        }

        /* Filters */
        .portfolio-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: var(--space-2xl);
        }
        .filter-btn {
          padding: 0.5rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-size: var(--text-sm);
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          font-family: inherit;
          white-space: nowrap;
        }
        .filter-btn:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }
        .filter-btn-active {
          background: var(--gradient-primary);
          border-color: transparent;
          color: white;
        }

        /* Grid */
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--space-lg);
        }

        /* Empty */
        .portfolio-empty {
          text-align: center;
          padding: var(--space-5xl);
          color: var(--text-muted);
        }
        .portfolio-empty svg {
          opacity: 0.3;
          margin-bottom: var(--space-md);
        }
        .portfolio-empty p {
          font-size: var(--text-lg);
          margin-bottom: var(--space-lg);
        }
        .btn-outline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          font-size: var(--text-sm);
          font-weight: 600;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .btn-outline:hover {
          border-color: var(--primary);
          color: var(--primary-light);
          box-shadow: var(--shadow-glow);
        }

        /* Pagination */
        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--space-md);
          margin-top: var(--space-3xl);
        }
        .pagination-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: var(--bg-card);
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-size: var(--text-sm);
          font-weight: 500;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .pagination-btn:hover:not(:disabled) {
          border-color: var(--primary);
          color: var(--text-primary);
        }
        .pagination-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .pagination-pages {
          display: flex;
          gap: 0.25rem;
        }
        .pagination-page {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid var(--border-light);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          font-size: var(--text-sm);
          font-weight: 500;
          font-family: inherit;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .pagination-page:hover {
          border-color: var(--primary);
          color: var(--text-primary);
        }
        .pagination-page-active {
          background: var(--gradient-primary);
          border-color: transparent;
          color: white;
        }

        @media (max-width: 1024px) {
          .portfolio-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .portfolio-grid {
            grid-template-columns: 1fr;
          }
          .portfolio-controls {
            flex-direction: column;
            align-items: stretch;
          }
          .search-wrapper {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
