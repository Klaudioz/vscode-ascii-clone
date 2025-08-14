# VS Code ASCII Clone

A recreation of the Visual Studio Code homepage featuring an advanced Matrix-style binary parallax effect with dynamic character chaos, glitch animations, and interactive mouse tracking. Built with Vite and TypeScript for deployment on Cloudflare Pages.

## Features

- **Matrix-Style Binary Parallax**: Advanced canvas-based effect with 18px character density
- **Interactive Chaos Effects**: Characters dynamically swap, scale, rotate, and glow around cursor
- **Japanese Matrix Characters**: Authentic katakana symbols (ア, カ, サ, etc.) mixed with programming symbols
- **Green Glitch Animations**: Matrix-inspired color transitions from cyan to bright green
- **Enhanced Mouse Tracking**: Smooth parallax movement with dramatic offset scaling
- **Theme Switching**: Light/dark mode toggle with system preference detection
- **Accessibility Support**: Respects `prefers-reduced-motion` for inclusive design
- **High Performance**: 60fps canvas rendering with GPU acceleration and visibility optimization
- **Modern Stack**: Built with Vite, TypeScript, and vanilla CSS
- **Cloudflare Pages**: Optimized for edge deployment

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type check
npm run type-check

# Build for production
npm run build
```

## Deployment to Cloudflare Pages

```bash
# Login to Cloudflare (first time only)
npm run cf:login

# Build and deploy
npm run deploy

# Or deploy manually
npm run build
wrangler pages deploy dist
```

## Keyboard Shortcuts

- `Ctrl/Cmd + K`: Toggle theme

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance Features

- **Canvas Optimization**: Device pixel ratio handling and context reuse
- **Animation Control**: Pauses when tab is hidden or `prefers-reduced-motion` is enabled  
- **GPU Acceleration**: Hardware-accelerated transforms for smooth 60fps rendering
- **Memory Efficient**: Character grid rebuilds only on resize, with automatic cleanup
- **Event Optimization**: Pointer events with passive listeners
- **CSS Custom Properties**: Theme-aware colors for canvas rendering
- **Minimal Bundle Size**: Optimized TypeScript compilation with Vite

## License

MIT License - feel free to use this code for your own projects.