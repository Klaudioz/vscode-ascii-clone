# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a VS Code homepage clone featuring an advanced Matrix-style binary parallax effect with dynamic character chaos and glitch animations, built with Vite, TypeScript, and vanilla CSS for deployment on Cloudflare Pages. The project enhances the visual aesthetic of code.visualstudio.com with interactive canvas-based effects and modern web technologies.

## Essential Commands

```bash
# Development
npm run dev              # Start Vite dev server (http://localhost:5173)
npm run type-check       # Run TypeScript type checking without build
npm run build            # Build for production (tsc + vite build)
npm run preview          # Preview production build locally

# Cloudflare Pages Deployment
npm run cf:login         # Authenticate with Cloudflare (first time)
npm run deploy           # Build and deploy to Cloudflare Pages
npm run cf:dev           # Run Cloudflare Pages dev environment locally
```

## Architecture & Key Systems

### Theme System
The application uses a CSS custom property-based theming system centered around the `ThemeManager` class:

- **CSS Variables**: All colors and sizing defined in `:root` and `[data-theme="light"]` selectors
- **ThemeManager Class**: Handles theme detection, persistence (localStorage), and toggle functionality
- **System Integration**: Respects `prefers-color-scheme` media query for initial theme
- **Icon Updates**: Dynamically swaps sun/moon icons based on current theme

### Binary Parallax Effect Implementation
The signature background effect is implemented as an advanced canvas-based system with Matrix-style glitch animations:

- **Canvas Rendering**: High-performance HTML5 Canvas with 2D context and device pixel ratio optimization
- **Dense Character Grid**: 18px spacing with mixed programming characters (60% binary digits, 40% symbols)
- **Matrix Character Set**: Includes Japanese katakana (ア, カ, サ, etc.), block characters (░▒▓█), and programming symbols
- **Dynamic Parallax**: Enhanced mouse tracking with dramatic offset scaling and smooth 0.08 easing
- **Chaos Effects**: Characters randomly swap, scale (up to 1.8x), rotate, and jitter in 80px radius around cursor
- **Matrix-Style Colors**: Green glitch effects with bright green (`rgba(0,255,65)`) for intense hover, medium green for active areas
- **Performance Optimized**: Uses `requestAnimationFrame`, visibility change detection, and GPU-friendly transforms

### Performance Optimizations
- **Canvas Optimization**: Device pixel ratio handling (max 2x) and context reuse for optimal rendering
- **Efficient Animation Loop**: Single `requestAnimationFrame` loop with visibility change pausing
- **GPU-Accelerated Effects**: Canvas transforms (translate, rotate, scale) leverage hardware acceleration
- **Memory Management**: Glyph grid rebuilds only on resize, characters restore after timeout
- **Accessibility Support**: Respects `prefers-reduced-motion` media query by disabling animations
- **Event Optimization**: Pointer events with passive listeners for smooth interaction
- **Vite Optimization**: Modern bundling with tree-shaking and code splitting

## File Structure & Responsibilities

- **`src/main.ts`**: Application entry point containing BinaryParallaxEffect class, mouse interaction system, ThemeManager, and canvas rendering logic
- **`src/style.css`**: Complete styling with CSS custom properties and responsive design
- **`index.html`**: Static HTML structure with VS Code-inspired layout and demo code window
- **`wrangler.toml`**: Cloudflare Pages deployment configuration
- **`tsconfig.json`**: Strict TypeScript configuration with bundler mode for Vite

## CSS Architecture

The CSS is organized around CSS custom properties for maximum flexibility:

1. **Theme Variables**: Color system that switches based on `data-theme` attribute
2. **Component Styles**: Modular CSS with clear component boundaries (header, hero, demo-window)
3. **Canvas Styling**: Binary background handled via HTML5 Canvas with CSS positioning and theme-aware colors
4. **Responsive Design**: Mobile-first approach with adaptive layouts

## Development Notes

- **TypeScript**: Strict mode enabled with comprehensive linting rules
- **Theme Toggle**: Keyboard shortcut `Ctrl/Cmd + K` implemented alongside click handler
- **Browser Support**: Targets modern browsers (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- **Deployment**: Configured for Cloudflare Pages with automatic builds from `npm run build`

The codebase prioritizes performance, maintainability, and immersive Matrix-style glitch effects that enhance VS Code's visual design with interactive chaos and dynamic character animations.