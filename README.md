# NTHFOLD — Vision Beyond Reality

Bauhaus-inspired website for NTHFOLD, built with React, TypeScript, Vite, Tailwind CSS v4,
GSAP + ScrollTrigger, Framer Motion, Lenis and Lucide.

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Configuration

Copy `.env.example` to `.env` and fill in what you have. Anything left empty is not shown.

| Variable | Used for |
| --- | --- |
| `VITE_CONTACT_ENDPOINT` | Contact form POSTs JSON here (Formspree, Getform, your own API…) |
| `VITE_CONTACT_EMAIL` | Shown in the contact section; `mailto:` fallback when there is no endpoint |
| `VITE_CONTACT_LOCATION` | Optional location line in the contact section |
| `VITE_PITCHGAMI_URL`, `VITE_FOLDEDWICKET_URL` | The "Explore …" buttons only render when set |
| `VITE_SOCIAL_*` | Footer social links (LinkedIn, X, Instagram, GitHub) |

The form sends `{ name, email, company, category, message, _subject }`.

## Brand assets

`src/assets/logo/` holds the supplied logo files, untouched. `symbol-mark-*.png` and the favicons in
`public/` are square crops of the supplied symbol files (no redrawing or recolouring). The intro and
other symbol animations reveal clipped copies of the original image rather than recreating the mark.

## Structure

```
src/
  assets/logo/          official logo files
  components/           Navbar, Hero, About, Ventures, Capabilities, Roadmap, Ecosystem,
                        Contact, Footer, Preloader, SmoothScroll, GeometricShapes, …
  components/art/       venture artworks and capability icons (SVG)
  components/motion/    RevealLines, BlurIn, SplitChars
  hooks/                media queries, active section, intro state
  lib/                  config, GSAP setup, contact submission
  styles/index.css      design tokens + base styles
```

Motion respects `prefers-reduced-motion`: smooth scrolling, pinning, horizontal scroll and the
intro are disabled, and sections fall back to static, stacked layouts.
