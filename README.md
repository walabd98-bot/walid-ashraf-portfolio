# Walid Ashraf - Portfolio

> A world-class, premium portfolio website built for a professional frontend developer.

## Overview

This is a production-ready personal portfolio website for Walid Ashraf, a professional Frontend Developer. The design follows premium SaaS aesthetics with glassmorphism, animated gradients, and micro-interactions throughout.

## Tech Stack

- **React 19** - UI Library
- **Vite 8** - Build Tool
- **React Router 7** - Client-side routing
- **Context API** - State management (theme, language)
- **Pure CSS** - No frameworks, no external UI libraries

## Features

### Core Features
- 🌗 Dark/Light mode with system preference detection
- 🌐 Full RTL support (Arabic/English)
- 📜 Scroll progress indicator
- 🚀 Premium loading screen
- 🎨 Animated background with floating orbs
- 💬 Floating WhatsApp button
- ⬆️ Back to top button

### Design System
- Glassmorphism cards and surfaces
- Animated gradient effects
- Premium typography (Inter + Cairo)
- Smooth page transitions
- Scroll reveal animations
- Micro-interactions on all interactive elements
- Responsive design (mobile to ultrawide)

### Pages
1. **Home** - Hero with animated code window, statistics, featured projects, services preview, why choose me, tech cloud, CTA
2. **About** - Professional story, mission & vision cards, career timeline, values, working process
3. **Services** - 8 detailed service offerings with features, process, and benefits
4. **Portfolio** - Filterable/searchable/sortable project grid with pagination
5. **Project Details** - Full project breakdown with hero, overview, features, gallery with fullscreen preview, navigation
6. **Skills** - Animated skill bars
7. **Contact** - Functional contact form with validation, contact cards, WhatsApp/Email integration
8. **404** - Custom error page with animated elements

### Project Management
The portfolio includes 15 placeholder projects with detailed information. Replace the placeholder GitHub and demo URLs with real ones before deploying.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── assets/           # Static assets
├── components/       # Reusable components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── LoadingScreen.jsx
│   ├── ScrollProgress.jsx
│   ├── ScrollReveal.jsx
│   ├── BackToTop.jsx
│   ├── FloatingWhatsApp.jsx
│   ├── AnimatedBackground.jsx
│   ├── ProjectCard.jsx
│   ├── Gallery.jsx
├── pages/            # Page components
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   ├── Portfolio.jsx
│   ├── ProjectDetails.jsx
│   ├── Skills.jsx
│   ├── Contact.jsx
│   ├── NotFound.jsx
├── layouts/          # Layout components
│   ├── MainLayout.jsx
│   ├── PageTransition.jsx
├── hooks/            # Custom hooks
│   ├── useScrollReveal.js
│   ├── useMousePosition.js
│   ├── useScrollProgress.js
│   ├── useLocalStorage.js
├── context/          # React contexts
│   ├── ThemeContext.jsx
│   ├── LanguageContext.jsx
├── data/             # Data files
│   ├── projects.js
│   ├── services.js
│   ├── skills.js
├── translations/     # Translation files
│   ├── en.js
│   ├── ar.js
├── utils/            # Utility functions
│   ├── helpers.js
│   ├── constants.js
├── styles/           # Global styles
│   ├── variables.css
│   ├── typography.css
│   ├── animations.css
│   ├── rtl.css
└── App.jsx           # Main app with routing
```

## Configuration

### Personal Info
Update `src/utils/constants.js` with your real information:
- Email
- WhatsApp number and link
- GitHub URL
- LinkedIn URL
- Location

### Projects
Edit `src/data/projects.js` to:
- Add real screenshots and cover images
- Update GitHub and live demo URLs
- Modify project descriptions as needed

### Services
Edit `src/data/services.js` to customize service offerings.

### Skills
Edit `src/data/skills.js` to update skill levels and categories.

### Translations
Edit `src/translations/en.js` and `src/translations/ar.js` to modify text content.

## Deployment

Build the project:
```bash
npm run build
```

Deploy the `dist/` folder to any static hosting:
- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages
- Any web server

## Performance

The project is optimized for performance:
- Lazy loading for images
- CSS animations with `will-change` hints
- Passive scroll listeners
- Debounced/throttled event handlers
- Reduced motion support
- Small bundle size (no external UI libraries)

## Accessibility

- Semantic HTML throughout
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Screen reader friendly
- Reduced motion support

## License

MIT - Free to use and modify for personal or commercial projects.
