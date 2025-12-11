# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the OrangeLift landing page - a React + Vite single-page application showcasing transpallet and material handling equipment. The site is built for the Italian market and features product catalogs, FAQs, contact forms, and Google Tag Manager integration for analytics.

## Common Commands

```bash
# Development
npm run dev          # Start dev server at http://localhost:5173

# Build & Deploy
npm run build        # Production build → dist/
npm run preview      # Preview production build locally

# Code Quality
npm run lint         # Run ESLint on all files
```

## Architecture

### Component Structure

The app follows a simple single-page layout pattern with sections rendered in sequence:

- **App.jsx**: Main container that orchestrates all sections and handles global analytics event listeners (catalog clicks, WhatsApp clicks, FAQ interactions)
- **Sections** (rendered in order): Header → Hero → GammaSection → ActionStrip → ValueSection → ContactSection → FaqSection → Footer
- **Reusable UI Components**:
  - `SpotlightCard`: Interactive card with mouse-tracking spotlight effect
  - `ShinyText`: Text with animated gradient shine effect
  - `TextPressure`: Dynamic text that responds to user interaction (pressure-sensitive typography)
  - `PillNav`: Pill-shaped navigation component
  - `ValueIcons`: Icon components for value propositions

### Styling System

- **Tailwind CSS 4.x** for utility-first styling
- **Custom CSS** in `src/index.css` for:
  - CSS variables (color palette, spacing, shadows)
  - Section-specific styles (hero, gamma, values, contact, FAQ)
  - Button variants (primary, secondary, tertiary)
  - Responsive layouts and media queries
- **Color Palette**:
  - Brand: `#E47914` (orange)
  - Ink: `#1c1c1c` (primary text)
  - Background: `#ffffff`
  - Accent colors defined in CSS variables

### Analytics Integration

- **Google Tag Manager** (GTM-XXXXXXX placeholder) initialized in index.html
- **Event Tracking** via `src/utils/analytics.js`:
  - `pushEvent(name, params)`: Pushes custom events to dataLayer
  - `initScrollDepthTracking()`: Tracks scroll depth at 50% and 90%
  - Tracked interactions: catalog clicks, WhatsApp clicks, FAQ opens
- Event listeners are attached in App.jsx's useEffect with proper cleanup

### Key Dependencies

- **React 19.x**: Latest React with StrictMode enabled
- **GSAP 3.13**: Animation library (used in TextPressure component)
- **Vite 7.x**: Build tool with HMR and Fast Refresh via @vitejs/plugin-react
- **Tailwind CSS 4.x**: PostCSS-based styling

## Important Patterns

### Analytics Event Attribution

Use `data-evt` and `data-position` attributes on interactive elements for tracking:
```jsx
<a data-evt="catalog" data-position="hero" href="...">
```

### External Links

Catalog and external links should:
- Include UTM parameters for tracking
- Use `target="_blank"` and `rel="noopener"` for security
- Have descriptive aria-labels for accessibility

### Placeholder Content

The codebase uses `[CATALOGO_OL_BASE]` as a placeholder for catalog URLs and `GTM-XXXXXXX` for the Google Tag Manager ID. These should be replaced with actual values during deployment.

### Accessibility

- Skip link for keyboard navigation (`.skip-link`)
- Semantic HTML with proper ARIA labels
- Focus-visible states on interactive elements
- Proper heading hierarchy

## SEO & Meta

The site includes comprehensive meta tags in index.html:
- Open Graph tags for social sharing
- Structured data (JSON-LD) for Organization, WebSite, and BreadcrumbList
- Italian locale (`it_IT`)
- Canonical URL and robots directives
