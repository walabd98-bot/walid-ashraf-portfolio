/* ============================================
   CONSTANTS
   ============================================ */

export const SITE_CONFIG = {
  name: 'Walid Ashraf',
  title: 'Frontend Developer',
  email: 'walid.ashraf.se@gmail.com',
  whatsapp: '+20 1014519540',
  whatsappLink: 'https://wa.me/201014519540',
  github: 'https://github.com/walabd98-bot',
  linkedin: 'https://www.linkedin.com/in/walid-ashraf-39072b336',
  location: 'Egypt',
};

export const STATS = {
  projects: 13,
  experience: 5,
  clients: 20,
  technologies: 9,
};

export const NAV_ITEMS = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'services', path: '/services' },
  { key: 'portfolio', path: '/portfolio' },
  { key: 'skills', path: '/skills' },
  { key: 'contact', path: '/contact' },
];

export const FILTER_CATEGORIES = [
  'All',
  'Business Websites',
  'Dashboards',
  'SaaS',
  'Desktop Apps',
  'Management Systems',
  'Marketplace',
];

export const SORT_OPTIONS = ['newest', 'oldest', 'alphabetical'];

export const PROJECTS_PER_PAGE = 6;

/* ============================================
   EMAILJS CONFIGURATION
   To set up:
   1. Sign up at https://www.emailjs.com (free: 200 emails/month)
   2. Connect an email service (Gmail, Outlook, etc.)
   3. Create an email template with variables: user_name, user_email, subject, message
   4. Copy your Public Key, Service ID, and Template ID below
   ============================================ */

export const EMAILJS_CONFIG = {
  publicKey: 'YOUR_PUBLIC_KEY',
  serviceId: 'YOUR_SERVICE_ID',
  templateId: 'YOUR_TEMPLATE_ID',
};
