import './style.css';


// Theme management
class ThemeManager {
  private currentTheme: 'light' | 'dark';

  constructor() {
    this.currentTheme = this.getInitialTheme();
    this.applyTheme(this.currentTheme);
    this.setupThemeToggle();
  }

  private getInitialTheme(): 'light' | 'dark' {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
    
    // Default to dark theme (matching VS Code)
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  private applyTheme(theme: 'light' | 'dark'): void {
    document.documentElement.setAttribute('data-theme', theme);
    this.updateThemeToggleIcon(theme);
    localStorage.setItem('theme', theme);
  }

  private updateThemeToggleIcon(theme: 'light' | 'dark'): void {
    const themeToggle = document.querySelector('#theme-toggle');
    if (!themeToggle) return;

    const icon = themeToggle.querySelector('.theme-icon');
    if (!icon) return;

    if (theme === 'light') {
      // Moon icon for light theme (click to go to dark)
      icon.innerHTML = `<path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 13V2a6 6 0 0 1 0 12z"/>`;
    } else {
      // Sun icon for dark theme (click to go to light)
      icon.innerHTML = `<path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/>`;
    }
  }

  private setupThemeToggle(): void {
    const themeToggle = document.querySelector('#theme-toggle');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
      this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
      this.applyTheme(this.currentTheme);
    });
  }

  public toggleTheme(): void {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(this.currentTheme);
  }
}

// Smooth scrolling for anchor links
function setupSmoothScrolling(): void {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (this: Element, e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      if (href) {
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}



// Keyboard shortcuts
function setupKeyboardShortcuts(): void {
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      themeManager.toggleTheme();
    }
  });
}

// Binary Parallax Effect Class
class BinaryParallaxEffect {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private dpr: number;
  private width = 0;
  private height = 0;
  private running = true;
  
  // Cursor state normalized to [-1, 1]
  private nx = 0;
  private ny = 0;
  private targetNX = 0;
  private targetNY = 0;
  
  // Grid of binary glyphs
  private glyphs: Array<{
    x: number;
    y: number;
    char: string;
    originalChar: string;
    jitter: number;
    lastHoverTime: number;
    rotationOffset: number;
  }> = [];
  
  // Configuration constants
  private readonly GRID = 18;            // px spacing (much denser like VS Code)
  private readonly PARALLAX = 14;        // max px offset at edges
  private readonly HOVER_R = 110;        // px hover radius
  private readonly HOVER_MAX = 1.5;      // max brightness boost near cursor (increased)
  private readonly FADE_BASE = 0.25;     // baseline alpha for distant glyphs
  private readonly CHAOS_R = 80;         // chaos effect radius
  private readonly SCALE_MAX = 1.8;      // max scale factor near cursor
  
  private readonly prefersReduced: boolean;
  
  constructor(canvasId: string) {
    this.canvas = document.getElementById(canvasId) as HTMLCanvasElement;
    if (!this.canvas) {
      throw new Error(`Canvas with id '${canvasId}' not found`);
    }
    
    const context = this.canvas.getContext('2d', { alpha: true });
    if (!context) {
      throw new Error('Could not get 2D context from canvas');
    }
    this.ctx = context;
    
    this.dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    this.prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    this.init();
  }
  
  private init(): void {
    this.resize();
    this.setupEventListeners();
    this.centerTarget();
    
    if (!this.prefersReduced) {
      requestAnimationFrame(() => this.draw());
    }
  }
  
  private resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    this.width = Math.floor(rect.width * this.dpr);
    this.height = Math.floor(rect.height * this.dpr);
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(this.dpr, this.dpr);
    
    // Rebuild glyph grid at CSS pixel spacing
    this.glyphs.length = 0;
    const spacing = this.GRID;
    const chars = ['0', '1', '{', '}', '(', ')', '[', ']', ';', ':', '=', '+', '-', '*', '/', '<', '>', '?', '!', '#', '%', '&', '@', '|', '¦'];
    
    for (let y = spacing * 0.5; y < rect.height; y += spacing) {
      for (let x = spacing * 0.5; x < rect.width; x += spacing) {
        let char;
        const rand = Math.random();
        if (rand < 0.6) {
          // 60% chance for binary digits
          char = Math.random() < 0.5 ? '0' : '1';
        } else {
          // 40% chance for other programming characters
          char = chars[Math.floor(Math.random() * chars.length)];
        }
        
        this.glyphs.push({
          x, y,
          char,
          originalChar: char,
          jitter: (Math.random() * 2 - 1) * 0.35,  // tiny per-glyph wobble
          lastHoverTime: 0,
          rotationOffset: Math.random() * Math.PI * 2
        });
      }
    }
  }
  
  private lerp(a: number, b: number, t: number): number {
    return a + (b - a) * t;
  }
  
  private draw(): void {
    if (!this.running) return;
    
    // Ease cursor to smooth movement
    this.nx = this.lerp(this.nx, this.targetNX, 0.08);
    this.ny = this.lerp(this.ny, this.targetNY, 0.08);
    
    const rect = this.canvas.getBoundingClientRect();
    const ctxW = rect.width;
    const ctxH = rect.height;
    this.ctx.clearRect(0, 0, ctxW, ctxH);
    
    // Enhanced parallax with more dramatic movement
    const offX = this.nx * this.PARALLAX * (1 + Math.abs(this.nx) * 0.5);
    const offY = this.ny * this.PARALLAX * (1 + Math.abs(this.ny) * 0.5);
    
    // Optional subtle float when idle
    const t = performance.now() * 0.001;
    const floatX = Math.sin(t * 0.6) * 1.2;
    const floatY = Math.cos(t * 0.5) * 1.2;
    
    // Cursor in canvas coords
    const cx = (this.nx * 0.5 + 0.5) * ctxW;
    const cy = (this.ny * 0.5 + 0.5) * ctxH;
    
    // Get current theme colors
    const style = getComputedStyle(document.documentElement);
    const alphaBase = parseFloat(style.getPropertyValue('--binary-alpha-base').trim()) || this.FADE_BASE;
    
    this.ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    
    const currentTime = performance.now();
    const matrixChars = ['0', '1', '{', '}', '(', ')', '[', ']', ';', ':', '=', '+', '-', '*', '/', '<', '>', '?', '!', '#', '%', '&', '@', 'ア', 'カ', 'サ', 'タ', 'ナ', 'ハ', 'マ', 'ヤ', 'ラ', 'ワ', '｜', '¦', '‖', '░', '▒', '▓', '█'];
    
    for (const g of this.glyphs) {
      const gx = g.x + offX + floatX * (1 + g.jitter);
      const gy = g.y + offY + floatY * (1 + g.jitter);
      
      // Distance to cursor for hover effects
      const dx = gx - cx;
      const dy = gy - cy;
      const dist = Math.hypot(dx, dy);
      const hover = Math.max(0, 1 - dist / this.HOVER_R);
      const chaos = Math.max(0, 1 - dist / this.CHAOS_R);
      
      // Dynamic character swapping in hover zone (Matrix-style glitch)
      if (chaos > 0.3 && Math.random() < 0.03) {
        g.char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        g.lastHoverTime = currentTime;
      } else if (currentTime - g.lastHoverTime > 800) {
        // Restore original character after 800ms for more dynamic feel
        g.char = g.originalChar;
      }
      
      // Enhanced visual effects
      const boost = hover * this.HOVER_MAX;
      const scale = 1 + chaos * (this.SCALE_MAX - 1);
      const rotation = chaos * Math.sin(currentTime * 0.01 + g.rotationOffset) * 0.3;
      const chaosJitter = chaos * (Math.random() - 0.5) * 6;
      
      // Final position with chaos offset
      const finalX = gx + chaosJitter * Math.sin(currentTime * 0.008 + g.x * 0.01);
      const finalY = gy + chaosJitter * Math.cos(currentTime * 0.006 + g.y * 0.01);
      
      // Alpha and color calculation
      const alpha = Math.min(1, alphaBase + boost * (1 - alphaBase));
      
      // Matrix-style green color shifts based on hover intensity
      let color;
      if (boost > 0.6) {
        // Bright green glitch for intense hover
        color = `rgba(0, 255, 65, ${alpha.toFixed(3)})`;
      } else if (boost > 0.3) {
        // Medium green for hover zone
        color = `rgba(0, 200, 80, ${alpha.toFixed(3)})`;
      } else if (boost > 0.1) {
        // Light green transition
        color = `rgba(100, 255, 150, ${alpha.toFixed(3)})`;
      } else {
        // Normal cyan-blue color
        color = `rgba(135, 206, 250, ${alpha.toFixed(3)})`;
      }
      
      this.ctx.save();
      
      // Apply transformations
      this.ctx.translate(finalX, finalY);
      this.ctx.rotate(rotation);
      this.ctx.scale(scale, scale);
      
      this.ctx.fillStyle = color;
      
      // Matrix-style green glow effect
      if (boost > 0.05) {
        if (boost > 0.6) {
          this.ctx.shadowColor = 'rgba(0,255,65,0.8)';
        } else if (boost > 0.3) {
          this.ctx.shadowColor = 'rgba(0,200,80,0.6)';
        } else {
          this.ctx.shadowColor = 'rgba(100,255,150,0.4)';
        }
        this.ctx.shadowBlur = Math.min(25, 10 * boost + 3);
      } else {
        this.ctx.shadowBlur = 0;
      }
      
      this.ctx.fillText(g.char, 0, 0);
      this.ctx.restore();
    }
    
    requestAnimationFrame(() => this.draw());
  }
  
  private setTargetFromPointer(e: PointerEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Normalize to [-1, 1], clamp to avoid overshoot at edges
    this.targetNX = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
    this.targetNY = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));
  }
  
  private centerTarget(): void {
    this.targetNX = 0;
    this.targetNY = 0;
  }
  
  private setupEventListeners(): void {
    // Resize handling
    window.addEventListener('resize', () => this.resize(), { passive: true });
    
    // Visibility change handling
    window.addEventListener('visibilitychange', () => {
      this.running = !document.hidden && !this.prefersReduced;
      if (this.running) {
        requestAnimationFrame(() => this.draw());
      }
    });
    
    // Mouse/pointer events
    this.canvas.addEventListener('pointermove', (e) => this.setTargetFromPointer(e));
    this.canvas.addEventListener('pointerenter', (e) => this.setTargetFromPointer(e));
    this.canvas.addEventListener('pointerleave', () => this.centerTarget());
  }
  
  public destroy(): void {
    this.running = false;
    // Event listeners will be cleaned up when the canvas is removed from DOM
  }
}

// Initialize binary parallax effect
function initializeBinaryParallax(): void {
  try {
    new BinaryParallaxEffect('binaryCanvas');
  } catch (error) {
    console.warn('Binary parallax effect could not be initialized:', error);
  }
}

// Initialize everything
const themeManager = new ThemeManager();

document.addEventListener('DOMContentLoaded', () => {
  setupSmoothScrolling();
  setupKeyboardShortcuts();
  initializeBinaryParallax();
});

// Export for potential external use
export { ThemeManager, BinaryParallaxEffect };
