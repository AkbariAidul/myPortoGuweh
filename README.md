# Aidul Akbari — Portfolio

Personal portfolio for Aidul Akbari, software engineer and founder. Bold editorial layout with warm cream, vivid red and charcoal, oversized Anton display type, cutout portrait, bilingual copy (EN/ID), and light/dark themes.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3.4** (bundled via PostCSS, config in `tailwind.config.js`)
- **GSAP + ScrollTrigger** — pinned, scroll-stepped Work showcase on desktop
- **Lenis** — smooth scrolling, synced with the GSAP ticker
- **Framer Motion** — preloader wipe, hero entrance, reveal-on-scroll, slide transitions, project modal, mobile menu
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
index.html                # meta tags, fonts, pre-paint theme script
src/
  App.jsx                 # providers, Lenis + ScrollTrigger sync, section order
  data/content.js         # shared links/photos, projects, archive, experience
  data/copy.js            # merges EN/ID copy
  data/copy.en.js         # English UI and section copy
  data/copy.id.js         # Indonesian UI and section copy
  context/SiteContext.jsx # language and theme state with localStorage persistence
  context/site.js         # context object + useSite hook
  utils/scroll.js         # Lenis instance, scroll helpers, scroll lock
  components/
    Preloader.jsx         # red intro counter and wipe, skipped under reduced motion
    Header.jsx            # pill nav, scroll progress, active section, EN/ID + theme toggles, mobile menu, inverted on Contact
    Hero.jsx              # oversized red surname behind cutout portrait, headline, CTAs
    About.jsx             # glowing portrait card, highlighted bio, stat cards
    Work.jsx              # pinned scroll-stepped project showcase; stacked fallback on mobile/reduced motion
    ProjectVisual.jsx     # red-framed screenshots or CSS mockups for Criscap / CareerBridge
    ProjectModal.jsx      # rounded case-study dialog (Esc / backdrop close)
    Journey.jsx           # outlined year, timeline of experience, EV/Shift photos, education
    Toolkit.jsx           # orbiting red chips around portrait + marquee strip
    Proof.jsx             # alternating stat cards + tilted credential cards carousel
    Contact.jsx           # full-red section, giant email, WhatsApp, socials, footer
    CursorDot.jsx         # red dot cursor on fine desktop pointers
```

All copy lives in `src/data/content.js` and `src/data/copy.*.js`. Update it there, not in components.

## Language and Theme

- Language defaults to English (`en`) and can switch to Indonesian (`id`). Choice persists in `localStorage["aidul-lang"]` and updates `<html lang>`.
- Theme defaults to the system preference and toggles between light and dark. Choice persists in `localStorage["aidul-theme"]`. An inline script in `index.html` applies the theme before first paint.
- Theme tokens are CSS variables in `src/index.css` under `:root` and `.dark`.

## Sections

1. **Hero** — giant red surname behind cutout portrait, condensed role headline, intro, pill CTAs
2. **About** — warm glow, portrait card, highlighted bio, role badges, four stat cards
3. **Work** — pinned scroll-stepped showcase of six featured projects with red-framed visuals; stacked cards on mobile/reduced motion
4. **Journey** — outlined 2026 behind portrait, red timeline of four roles with photos, education entry
5. **Toolkit** — floating red chips around portrait, red marquee strip
6. **Proof** — four alternating red/black stat cards, horizontal carousel of certifications and awards, portrait
7. **Contact** — full-red section with outlined "LET'S", portrait, giant email, WhatsApp CTA, socials, footer

## Design System

- Light theme: cream `#F4F0E8`, panel `#EBE5DA`, ink `#141413`, muted `#6E6A61`, rule `#D8D1C3`, accent `#E5251C`, accent ink `#FFF7F0`
- Dark theme: base `#111110`, panel `#1B1A18`, ink `#F4F0E8`, muted `#9C968B`, rule `#302E2A`, accent `#FF3B30`
- Fonts: Anton (display), Inter (body), JetBrains Mono (labels and metadata)
- Rounded cards and pills, soft shadows, red glow accents, warm radial gradients, marquee strip
- Reduced motion respected: preloader, Lenis, pinned Work (falls back to stacked cards), marquee, floating chips, reveals, and cursor dot turn off

## Assets

- `public/images/aidul-cutout.webp` — transparent cutout portrait used across sections (from `aidulPict.png`)
- `public/images/aidul-shift.jpg` — Shift Digital timeline photo (from `aidul-pdh.png`)
- `public/images/aidul-ev.webp` — EV Lentera timeline photo
- `public/images/projects/*.webp` — project screenshots for Work and modal
- `public/og-image.png` — 1200×630 social preview rendered from the current hero
- `public/aidul-akbari-cv.pdf` — downloadable CV

## Deployment

Netlify config in `netlify.toml` (build `npm run build`, publish `dist`). SPA redirects in `public/_redirects`.

## License

© 2026 Aidul Akbari. All rights reserved.
