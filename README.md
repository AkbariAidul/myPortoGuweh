# Aidul Akbari — Portfolio

Personal portfolio for Aidul Akbari, Forward Deployed Engineer (FDE) and founder. Bold editorial layout with warm cream, vivid red and charcoal, expressive display type, a centered hero portrait, bilingual copy (EN/ID), and animated language swaps.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 3.4** (bundled via PostCSS, config in `tailwind.config.js`)
- **GSAP + ScrollTrigger** — pinned, scroll-stepped Work showcase on desktop
- **Lenis** — smooth scrolling, synced with the GSAP ticker
- **Framer Motion** — preloader wipe, hero entrance, reveal-on-scroll, language toggle pill, project modal, mobile menu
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
index.html                # meta tags, fonts
src/
  App.jsx                 # providers, Lenis + ScrollTrigger sync, section order
  data/content.js         # shared links/photos, projects, archive, experience, education
  data/copy.js            # merges EN/ID copy
  data/copy.en.js         # English UI and section copy
  data/copy.id.js         # Indonesian UI and section copy
  context/SiteContext.jsx # language state with localStorage persistence
  context/site.js         # context object + useSite hook
  utils/scroll.js         # Lenis instance, scroll helpers, scroll lock
  components/
    Preloader.jsx         # red intro counter and wipe, skipped under reduced motion
    Header.jsx            # pill nav, scroll progress, active section, animated EN/ID toggle, mobile menu, inverted on Contact
    LangSwap.jsx          # CSS rise-and-fade animation for translated copy
    Hero.jsx              # centered transparent portrait blending into page, outlined name, headline, CTAs, badge
    About.jsx             # editorial photo card, highlighted bio, badges, stat cards
    Work.jsx              # pinned scroll-stepped project showcase; stacked fallback on mobile/reduced motion
    ProjectVisual.jsx     # red-framed screenshots or CSS mockups for Criscap / CareerBridge
    ProjectModal.jsx      # rounded case-study dialog (Esc / backdrop close)
    Journey.jsx           # EV/Shift photo collage, experience timeline
    Education.jsx         # standalone education section: college and MAS Ulumul Qur'an
    Toolkit.jsx           # red center disk with floating tool chips + marquee strip
    Proof.jsx             # alternating stat cards + tilted credential cards carousel
    Contact.jsx           # full-red section, giant outlined title, email, WhatsApp, socials, footer
    CursorDot.jsx         # red dot cursor on fine desktop pointers
```

All copy lives in `src/data/content.js` and `src/data/copy.*.js`. Update it there, not in components.

## Language

- Language defaults to English (`en`) and can switch to Indonesian (`id`). Choice persists in `localStorage["aidul-lang"]` and updates `<html lang>`.
- The header pill slides between EN and ID using Framer Motion.
- Translated copy is wrapped in `LangSwap`, which restarts a CSS rise-and-fade swap when the language attribute changes. Under reduced motion, swaps appear instantly.
- The site is light-only; design tokens are CSS variables in `src/index.css` under `:root`.

## Sections

1. **Hero** — centered transparent portrait blended into the page with outlined "AIDUL" behind it, Forward Deployed Engineer headline, intro, CTAs, badge
2. **About (01)** — shift photo card, highlighted bio, role badges, four stat cards
3. **Work (02)** — pinned scroll-stepped showcase of six featured projects with red index rail; stacked cards on mobile/reduced motion
4. **Journey (03)** — EV/Shift photo collage and red timeline of four roles
5. **Education (04)** — standalone section with two cards: Politeknik Hasnur (D3 Informatics Engineering) and MAS Ulumul Qur'an (Keagamaan Islam)
6. **Toolkit (05)** — floating chips around a red center disk, red marquee strip
7. **Proof (06)** — four alternating red/black stat cards, horizontal carousel of certifications and awards
8. **Contact (07)** — full-red section with outlined title, giant email, WhatsApp CTA, socials, footer

## Design System

- Palette: cream `#F4F0E8`, panel `#EBE5DA`, ink `#141413`, muted `#6E6A61`, rule `#D8D1C3`, accent `#E5251C`, accent ink `#FFF7F0`
- Fonts: Bricolage Grotesque (display), Instrument Serif (serif italic accents), Plus Jakarta Sans (body), JetBrains Mono (labels and metadata)
- Rounded cards and pills, soft shadows, red glow accents, warm radial gradients, marquee strip
- Reduced motion respected: preloader, Lenis, pinned Work (falls back to stacked cards), marquee, floating chips, reveals, language swaps, and cursor dot turn off

## Assets

- `public/images/aidul-cutout.webp` — transparent portrait, blended into the Hero background and used only in Hero
- `public/images/aidul-shift.jpg` — Shift Digital photo, used in About and Journey
- `public/images/aidul-ev.webp` — EV Lentera photo, used in Journey
- `public/images/polihasnur.png` — Politeknik Hasnur logo, used in Education
- `public/images/logo-mahad.png` — MAS Ulumul Qur'an logo, used in Education
- `public/images/projects/*.webp` — project screenshots for Work and modal
- `public/og-image.png` — 1200×630 social preview rendered from the current hero
- `public/aidul-akbari-cv.pdf` — downloadable CV

## Deployment

Netlify config in `netlify.toml` (build `npm run build`, publish `dist`). SPA redirects in `public/_redirects`.

## License

© 2026 Aidul Akbari. All rights reserved.
