# White-Label Scrollytelling Template (Next.js + GitHub Pages)

A reusable, brand-agnostic Next.js 15 static-export boilerplate featuring a high-performance 60fps HTML5 Canvas scroll engine, modular editorial sections, centralized brand configuration, and zero-config GitHub Pages deployment.

## Features
- **60fps Scroll-Linked Canvas Engine** (`components/ScrollCanvas.tsx`): priority-queued frame preloader, off-main-thread `img.decode()`, Retina DPR scaling (up to 2x), responsive `object-contain` (desktop) / `object-cover` (mobile), chapter jump dots, and optional debug HUD.
- **Single Source of Truth** (`config/site.ts`): brand identity, SEO metadata, navigation, feature flags, scroll chapters, highlights, showcase cards, and contact info in one typed file.
- **Tokenized Design System** (`app/globals.css` + `tailwind.config.ts`): edit a few RGB CSS variables to re-theme the entire site.
- **GitHub Pages Ready**: static export (`output: "export"`) with dynamic `NEXT_PUBLIC_BASE_PATH` resolution in `.github/workflows/nextjs.yml`.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Customization Checklist

1. **Brand, Copy & Feature Flags**: edit `config/site.ts`.
   - Toggle optional features in `siteConfig.features`:
     - `showStandaloneHero`: show/hide the standalone `Hero` section above `ScrollCanvas`.
     - `enableAmbientAudio`: show/hide the Web Audio API ambient sound toggle in `Navbar`.
     - `enableDebugHud`: show/hide the frame/scroll debug overlay and narrative cards (or set `NEXT_PUBLIC_DEBUG_SCROLL=true`).
     - `enableNewsletter`: show/hide the newsletter form in `Footer`.
2. **Colors & Fonts**:
   - Update the RGB palette variables in `app/globals.css` (`:root`).
   - Update `siteConfig.theme.canvasBackground`, `themeColor`, and `googleFontsUrl` in `config/site.ts`.
3. **Replace Scroll Frames**:
   - Place your WebP sequence in `public/frames/` named `frame_0001.webp`, `frame_0002.webp`, ...
   - Update `siteConfig.scrollCanvas.totalFrames` (and `readyThreshold` / `scrollHeightVh`) in `config/site.ts`.

### Generating WebP Frames from Video (`ffmpeg`)

```bash
ffmpeg -i input.mp4 -vf "fps=24,scale=1920:-1" -c:v libwebp -quality 80 public/frames/frame_%04d.webp
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow `.github/workflows/nextjs.yml` automatically sets `NEXT_PUBLIC_BASE_PATH=/<repo-name>` for project sites.
   - If you use a **custom domain**, add a Repository Variable `USE_CUSTOM_DOMAIN=true` (Settings → Secrets and variables → Actions → Variables) so `basePath` resolves to `""`.
   - To force a custom subpath, set the Repository Variable `BASE_PATH=/custom-path`.

## Scripts

```bash
npm run dev        # Start local dev server
npm run typecheck  # Run TypeScript check
npm run build      # Export static site to ./out
```
