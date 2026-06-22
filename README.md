# Studio Dialect

An immersive creative agency landing page built around a scroll-driven 3D spiral gallery. The centrepiece is a helical arrangement of 75 curved image tiles rendered in WebGL, each responding to hover, scroll momentum, and mouse parallax in real time.

---

## Features

- **3D Spiral Gallery** — 75 custom `BufferGeometry` mesh tiles arranged in 5 helical revolutions, textured with 21 WebP images and rendered via a custom GLSL shader pair
- **Custom GLSL Shaders** — Fragment shader applies a camera-facing/rim falloff so tiles facing away from the viewer fade naturally, adding cinematic depth
- **Scroll-driven camera** — Camera Y position tracks scroll progress via Lenis; scroll velocity also spins the spiral with momentum decay
- **Mouse parallax** — The spiral subtly tilts on X/Z axes following the cursor on desktop (disabled on mobile)
- **Hover tooltips** — Hovering a tile reveals a yellow label that tracks the tile's 3D world position projected to screen coordinates every frame, with a clip-path sweep-in animation
- **Adaptive navbar** — Transitions from transparent → dark glassmorphism on hero scroll → light frosted-glass when the About section comes into view
- **Pill menu** — Hamburger button expands an animated white panel (Works / About / Contact) using a GSAP timeline + Radix UI Collapsible; plays a click sound effect and collapses on outside click
- **Ambient audio** — Looping ambient track with browser autoplay error handling; fixed bottom-right toggle button with ARIA support and a pulsing purple glow indicator
- **Responsive** — Mobile layout adjustments for hero height, navbar, and touch interaction

---

## Tech Stack

| Category | Library |
|---|---|
| Framework | React 19 + Vite 8 |
| 3D / WebGL | Three.js 0.168, @react-three/fiber 9, @react-three/drei 10 |
| Animation | GSAP 3.15, Framer Motion 12 |
| Smooth scroll | Lenis 1.3 |
| UI primitives | Radix UI (Collapsible) |
| Routing | React Router DOM 7 |
| Styling | SCSS (nested architecture) + Tailwind CSS 4 |
| Icons | Lucide React |
| GLSL | vite-plugin-glsl |

---

## Project Structure

```
src/
├── App.jsx                  # Route definitions (/ and /second)
├── config.js                # Central config — all spiral/camera constants & tile titles
├── main.jsx                 # App entry point with BrowserRouter
├── pages/
│   ├── First.jsx            # Main page — owns all shared state (lenis, hover, audio)
│   └── Second.jsx           # Stub (work in progress)
├── components/
│   ├── Scene.jsx            # React Three Fiber Canvas + CameraController
│   ├── Spiral.jsx           # 75 SpiralTile meshes arranged helically
│   ├── TooltipManager.jsx   # Projects hovered mesh world position → screen coords
│   ├── HeroUI.jsx           # UI overlay (title, coordinates display, tooltip element)
│   ├── Navbar.jsx           # Adaptive fixed navbar with scroll-based theme switching
│   └── MenuBtn.jsx          # Radix Collapsible pill menu with GSAP animation
├── shaders/
│   ├── vertexShader.glsl    # Passes world normals/positions to fragment shader
│   └── fragmentShader.glsl  # Rim/facing falloff + texture sampling
└── css/
    ├── style.scss           # Main SCSS file — imports all partials
    ├── _variables.scss      # SCSS variables (design tokens & colors)
    ├── _base.scss           # Reset and base styles
    ├── _hero.scss           # Hero section with nested UI layer, title, and utils bar
    ├── _navbar.scss         # Navbar with nested container, logo, and status sections
    ├── _component.scss      # Reusable components (tooltip, menu, audio button, crosshair)
    ├── _about.scss          # About section styles
    ├── _responsive.scss     # Mobile/tablet breakpoints
    ├── main.css             # Compiled CSS output
    └── variables.css        # Legacy CSS custom properties (deprecated)
```

---

## Configuration

All spiral geometry, camera, and scroll parameters live in `src/config.js`:

```js
export const CONFIG = {
  totalImages: 21,           // Number of images in the pool
  tilesPerRevolution: 15,    // Tiles per full rotation
  revolutions: 5,            // Number of spiral revolutions (75 tiles total)
  startRadius: 5,            // Outer radius at top
  endRadius: 3.5,            // Inner radius at bottom
  tileHeightRatio: 1.1,      // Tile height relative to arc width
  cameraZ: 12,               // Camera distance
  baseRotationSpeed: 0.001,  // Idle rotation speed
  scrollRotationMultiplier: 0.0035, // Extra spin per scroll velocity unit
  rotationDecay: 0.9,        // Spin momentum decay per frame
  parallaxStrength: 0.1,     // Mouse tilt intensity
  // ...and more
};
```

Adjusting these values is the primary way to change the look and feel of the spiral without touching component code.

---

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

> Node 18+ recommended.

---

## Design Tokens & SCSS Variables

All design tokens are now defined as SCSS variables in `src/css/_variables.scss` for better type safety and maintainability:

| Variable | Value | Usage |
|---|---|---|
| `$hero-bg-color` | `#171717` | Hero/dark section background |
| `$about-bg-color` | `#dcdcdc` | About section background |
| `$text-color` | `#d2d2d2` | Primary text on dark backgrounds |
| `$studio-yellow` | `#ddff00` | Accent — tooltips, menu highlights |
| `$charcoal` | `#171717` | Dark text on light backgrounds |
| `$light-grey` | `#e2e2e2` | UI element backgrounds |
| `$medium-grey` | `#777777` | Secondary UI elements |
| `$deep-grey` | `#212121` | Dark accents |
| `$white` | `#ffffff` | Pure white |
| `$dim-white` | `rgba(255, 255, 255, 0.4)` | Transparent white overlays |
| `$overlay-black` | `rgba(0, 0, 0, 0.4)` | Black overlays |
| `$grid-color` | `rgba(255, 255, 255, 0.1)` | Grid line color |

### SCSS Architecture

The stylesheets use **nested SCSS syntax** for better organization and readability:

- `.navbar` — Contains all navbar-related rules (`.navbar-left`, `.navbar-right`, `.navbar-logo-wrapper`, etc.)
- `.hero` — Contains all hero section rules including `.ui-layer`, `.title`, `.hero-ui-bar`, `.hero-background-content`
- `.menu-panel` — Uses SCSS parent selector `&` for `.menu-panel-header`, `.menu-panel-link`, `.menu-panel-email`, etc.
- `.about` — Contains all about section styles with nested child selectors
- `.spiral-tooltip`, `.menu-btn`, `.ambient-audio-btn` — Component-level nesting for related states and pseudo-elements

Each partial is imported at the top using `@use '_variables.scss' as *;` to ensure all SCSS variables are available throughout the stylesheet.

---

## Styling Guidelines

### Adding New Styles

1. **Use SCSS variables** — Always reference `$color-name` instead of hardcoding hex values
2. **Nest related selectors** — Keep parent and child rules together using the `&` operator
3. **Keep partials focused** — Component styles go in `_component.scss`, layout in `_hero.scss`, etc.
4. **Maintain consistency** — Follow the existing indentation (2 spaces) and naming conventions (BEM-like, e.g., `.menu-panel-link`)

### Class Naming Convention

Classes follow a **BEM-inspired** pattern:
- Block: `.navbar`, `.menu-btn`, `.spiral-tooltip`
- Element: `.navbar-left`, `.menu-panel-header`, `.tooltip-text`
- Modifier: `.navbar.scrolled`, `.navbar.light-theme`, `.menu-btn:hover`

### Responsive Design

All media queries are consolidated in `_responsive.scss` and also nested within component partials where applicable for maintainability.

---

## Browser Notes

- Ambient audio autoplay is blocked by most browsers until a user interaction occurs. The audio button handles this gracefully and prompts the user to start playback manually if needed.
- The WebGL canvas requires a browser with WebGL 2 support (all modern browsers qualify).
- Mouse parallax is disabled on viewports ≤ 768px to keep the mobile experience clean.
