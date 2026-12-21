# Aidul Akbari — Portfolio

Personal portfolio for Aidul Akbari, software engineer and founder. Swiss-editorial "index / dossier" layout with warm paper tones, vermilion accent, bilingual copy (EN/ID), and light/dark themes.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3.4** (bundled via PostCSS, config in `tailwind.config.js`)
- **GSAP + ScrollTrigger** — hero line reveal and portrait parallax
- **Lenis** — smooth scrolling, synced with the GSAP ticker
- **Framer Motion** — preloader wipe, header progress, reveal-on-scroll, work grid transitions, project modal, mobile menu
- **Lucide React** — icons

## Development

```bash
npm install
npm run dev      # start dev server
npm run build    # production build to dist/
npm run preview  # preview production build
npm run lint     # eslint
```

Node `>=20.19.0` (see `.nvmrc`).

## Structure

```
index.html               # meta tags, fonts, pre-paint theme script
src/
  App.jsx                # providers, Lenis + ScrollTrigger sync, section order
  data/content.js        # shared links/photos, bilingual UI and section copy, projects, archive, experience
  context/SiteContext.jsx # language and theme state with localStorage persistence
  context/site.js        # context object + useSite hook
  utils/scroll.js        # Lenis instance, scroll helpers, scroll lock
  components/
    Preloader.jsx        # intro counter and wipe, skipped under reduced motion
    Header.jsx           # fixed header, scroll progress, active section, EN/ID + theme toggles, mobile menu
    Hero.jsx             # headline reveal, portrait, overlapping Shift photo, stats
    Ticker.jsx           # accent marquee
    About.jsx            # bio, facts, education, certifications
    Experience.jsx       # roles with EV/Shift photos, recognition cards
    Work.jsx             # category filter grid, typographic covers, archive table
    ProjectCover.jsx     # screenshot or typographic fallback cover
    ProjectModal.jsx     # case-study dialog (Esc / backdrop close)
    Stack.jsx            # toolkit groups
    Contact.jsx          # WhatsApp form, copy email, local WITA clock
    Footer.jsx           # large wordmark and meta row
    Reveal.jsx           # shared Framer Motion reveal
    SectionHeading.jsx   # indexed section header
```

All copy lives in `src/data/content.js`. Update it there, not in components.

## Language and Theme

- Language defaults to English (`en`) and can switch to Indonesian (`id`). Choice persists in `localStorage["aidul-lang"]` and updates `<html lang>`.
- Theme defaults to the system preference and toggles between light and dark. Choice persists in `localStorage["aidul-theme"]`. An inline script in `index.html` applies the theme before first paint.
- Theme tokens are CSS variables in `src/index.css` under `:root` and `.dark`.

## Sections

1. **Hero** — name, current roles, portrait, Shift photo card, stats (80+ projects)
2. **Ticker** — roles and focus areas
3. **About** — bio, facts, education, certifications
4. **Experience** — roles with photos, recognition cards
5. **Work** — filterable featured projects, typographic covers, archive table, case-study modal
6. **Stack** — frontend, backend, product tools
7. **Contact** — WhatsApp message form, email copy, local WITA clock

## Design System

- Light theme: paper `#F3F0E8`, panel `#E9E5DB`, ink `#141311`, muted `#706B62`, rule `#CBC6B9`, accent `#E23C16`
- Dark theme: base `#0F0F0E`, panel `#181816`, ink `#F0EDE4`, muted `#928E83`, rule `#302F2A`, accent `#FF5C2E`
- Fonts: Archivo variable (wide display via `font-stretch`), JetBrains Mono (labels and metadata)
- Sharp corners, hairline rules, grid lines, and no decorative gradients or glass effects
- Reduced motion respected: preloader, Lenis, GSAP, marquee, and reveals turn off

## Assets

- `public/images/aidul-portrait.jpg` — hero portrait (from `aidulPict.png`)
- `public/images/aidul-shift.jpg` — hero card and Shift Digital experience row (from `aidul-pdh.png`)
- `public/images/aidul-ev.webp` — EV Lentera experience row (from EV Lentera team photo)
- `public/og-image.png` — 1200×630 social preview rendered from the current hero
- `public/aidul-akbari-cv.pdf` — downloadable CV

## Deployment

Netlify config in `netlify.toml` (build `npm run build`, publish `dist`). SPA redirects in `public/_redirects`.

## License

© 2026 Aidul Akbari. All rights reserved.
