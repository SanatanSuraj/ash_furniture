# Ashish Furniture

> Crafted for elegant living.

A cinematic, scroll-driven luxury furniture website. Real interior photography layered over hand-built SVG scenes, with mouse-parallax depth, drifting dust, animated silk curtains, a drag-to-tilt product showcase, and a vertical mosaic gallery you can drop your own photos onto.

Built from a Claude Design handoff, ported to Next.js 15 (App Router) + React 19 + TypeScript.

## Stack

- **Next.js** 15.5 — App Router, static prerender
- **React** 19
- **TypeScript** 5
- **next/font/google** — Cormorant Garamond (display) + Inter (sans)
- **Plain CSS** — no Tailwind; design tokens via CSS variables
- **HTML Custom Element** (`<image-slot>`) for user-fillable gallery tiles
- **Unsplash** for interior photography

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (static prerender) |
| `npm start` | Serve the production build |
| `npm run lint` | Next.js linter |

## Sections

1. **Hero** — luxury villa interior. Mouse-parallax SVG depth, sun shafts, drifting dust, animated curtains, cinematic intro curtain wipe on first paint.
2. **Living** — daylight walkthrough. Lateral camera shift tied to scroll, floating product chips for the sofa and coffee table.
3. **Dining** — candlelit evening. Forward dolly, pendant glow cones, pendant + table chips.
4. **Bedroom** — quiet morning. Pan camera, sunlight shaft over the bed, raw-silk headboard.
5. **Showcase** — drag a piece to tilt it (rotateY + skewX + moving highlight). Four pieces in the side rail; full spec sheet on the right.
6. **Gallery** — 12-column vertical mosaic of `<image-slot>` tiles. Drop a PNG/JPEG/WebP onto any card to replace it.
7. **Showroom** — closing scene with booking form and footer.

## Project structure

```
app/
  layout.tsx        Root layout — fonts, metadata, image-slot script
  page.tsx          Mounts every section + intro + warm grading overlay
  globals.css       Luxury palette, keyframes, .copy-scrim, .showcase-grid

components/
  PhotoBackdrop.tsx Real photo backdrop with onError -> SVG fallback; PHOTOS map
  SceneFx.tsx       DustField (canvas), Curtain (SVG), ParallaxScene (mouse depth)
  Shared.tsx        FloatingChip, SectionCopy (with scrim variant)
  hooks.ts          useReveal (IntersectionObserver), useSectionProgress
  Intro.tsx         Black curtain wipe
  Navbar.tsx        Floating glass nav that condenses on scroll
  Hero.tsx          Villa hero scene
  SectionLiving.tsx
  SectionDining.tsx
  SectionBedroom.tsx
  SectionShowcase.tsx  Drag-to-tilt product viewer
  SectionGallery.tsx   12-col vertical mosaic
  SectionShowroom.tsx  Booking form + footer

public/
  image-slot.js     <image-slot> custom element (user-fillable photos)

global.d.ts         TypeScript JSX declaration for <image-slot>
next.config.mjs     remotePatterns for images.unsplash.com
```

## Design tokens

All tokens live in [`app/globals.css`](app/globals.css):

```css
/* palette */
--ivory:#f6f1e8       --walnut:#3d2918      --sun:#e8b865
--ivory-2:#ece5d6     --walnut-2:#5a3e23    --sun-soft:#f3d699
--beige:#d9c8a8       --walnut-soft:#8a6a47 --marble:#efe9dd
--beige-warm:#c4a878  --matte:#161311
                      --matte-2:#0a0907

/* easing */
--ease-cine: cubic-bezier(.16,.84,.3,1);
--ease-out:  cubic-bezier(.25,.46,.45,.94);

/* radii */
--r-card: 22px;
--r-pill: 999px;
```

Fonts load via `next/font/google` and are exposed as `--font-display` (Cormorant Garamond) and `--font-sans` (Inter).

## Gallery: user-fillable photos

The gallery cards are `<image-slot>` custom elements. Each one:

- Loads its default Unsplash photo from `PHOTOS.gallery[]` in [`components/PhotoBackdrop.tsx`](components/PhotoBackdrop.tsx).
- Accepts drag-and-drop of PNG, JPEG, WebP, or AVIF — replaces the default in-browser.
- Persists user drops to `.image-slots.state.json` when running inside the Claude Design / Omelette host.

To bake in your own defaults, edit the `gallery` array in `PhotoBackdrop.tsx`.

## Customizing scenes

- **Palette:** edit the CSS variables at the top of `app/globals.css`.
- **Photo backdrops:** swap entries in `PHOTOS` (`components/PhotoBackdrop.tsx`).
- **SVG furniture:** each section file owns its own SVG composition. Coordinates use a 1600×900 `viewBox` and are tuned so the foreground furniture sits opposite the copy scrim — keep that balance when moving things.
- **Scroll motion:** each section uses `useSectionProgress()` (0 → 0.5 → 1 as the section's center crosses the viewport). Scale, pan, and dolly are driven from that one variable.
- **Dust density:** the `<DustField density={...} color="..." />` prop on each scene; defaults are 40–80.

## Deploying

Vanilla Next.js App Router — no special build steps.

```bash
# Vercel (recommended)
vercel

# or any Node host
npm run build && npm start
```

Output: ~14 KB for the main route, ~117 KB First Load JS, four statically prerendered routes.

## Credits

- Original design via a Claude Design handoff bundle.
- Interior and product photography from [Unsplash](https://unsplash.com/).
- Brand name, furniture names, prices, and copy are placeholders — swap them for your own before shipping.

## License

Prototype. Do what you like with the code; respect the photographers' licenses on the Unsplash photos if you ship them.
# ash_furniture
