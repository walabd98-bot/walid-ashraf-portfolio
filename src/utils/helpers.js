/* ============================================
   UTILITY HELPERS
   ============================================ */

/**
 * Format a number with commas
 */
export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/**
 * Get initials from a name
 */
export function getInitials(name) {
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase();
}

/**
 * Truncate text to a maximum length
 */
export function truncateText(text, maxLength = 100) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

/**
 * Generate a unique ID
 */
export function generateId() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

/**
 * Smooth scroll to an element
 */
export function scrollToElement(elementId, offset = 0) {
  const element = document.getElementById(elementId);
  if (element) {
    const top = element.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top,
      behavior: 'smooth',
    });
  }
}

/**
 * Debounce a function
 */
export function debounce(fn, delay = 300) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

/**
 * Throttle a function
 */
export function throttle(fn, limit = 300) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Check if a device is mobile
 */
export function isMobile() {
  return window.innerWidth <= 768;
}

/**
 * Check if reduced motion is preferred
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Get project by slug
 */
export function getProjectBySlug(slug, projects) {
  return projects.find(project => project.slug === slug);
}

/**
 * Get related projects (same category, excluding current)
 */
export function getRelatedProjects(project, projects, count = 3) {
  return projects
    .filter(p => p.category === project.category && p.id !== project.id)
    .slice(0, count);
}

/**
 * Filter projects by category
 */
export function filterProjectsByCategory(projects, category) {
  if (!category || category === 'All') return projects;
  return projects.filter(project => project.category === category);
}

/**
 * Search projects by query
 */
export function searchProjects(projects, query) {
  if (!query) return projects;
  const searchTerm = query.toLowerCase();
  return projects.filter(
    project =>
      project.title.toLowerCase().includes(searchTerm) ||
      project.shortDescription.toLowerCase().includes(searchTerm) ||
      project.category.toLowerCase().includes(searchTerm) ||
      project.technologies.some(tech => tech.toLowerCase().includes(searchTerm))
  );
}

/**
 * Sort projects
 */
export function sortProjects(projects, sortBy = 'newest') {
  const sorted = [...projects];
  switch (sortBy) {
    case 'oldest':
      return sorted.sort((a, b) => a.completionYear - b.completionYear);
    case 'alphabetical':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'newest':
    default:
      return sorted.sort((a, b) => b.completionYear - a.completionYear);
  }
}
