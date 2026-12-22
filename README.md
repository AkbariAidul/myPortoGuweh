# Aidul Akbari — Portfolio

Personal portfolio for Aidul Akbari, Forward Deployed Engineer (FDE) and founder. Light editorial layout with soft off-white sections, vivid orange-red accents, black contrast cards and marquee strips, numbered section labels, rounded cards, expressive display type, a centered hero portrait, bilingual copy (EN/ID), and animated language swaps.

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
    Header.jsx            # floating pill nav that shrinks on scroll, scroll progress, active section, animated EN/ID toggle, mobile menu
    LangSwap.jsx          # CSS rise-and-fade animation for translated copy
    SectionHeading.jsx    # numbered section label + display/serif italic title
    Marquee.jsx           # black scrolling ticker strip
    SocialIcon.jsx        # brand SVG logos for GitHub, LinkedIn, Instagram and email
    Hero.jsx              # centered transparent portrait on orange arch, headline, CTAs, project and experience badges
    About.jsx             # orange arch portrait, highlighted bio, badges, stats, contact pills
    Work.jsx              # pinned scroll-stepped project showcase; stacked fallback on mobile/reduced motion
    ProjectVisual.jsx     # light-framed screenshots or CSS mockups for Criscap / CareerBridge
    ProjectModal.jsx      # rounded case-study dialog (Esc / backdrop close)
    Journey.jsx           # EV/Shift arch photo collage, debut book card, experience timeline card
    Education.jsx         # standalone education card: college and MAS Ulumul Qur'an
    Toolkit.jsx           # grid of rounded tool cards with numbered labels
    Proof.jsx             # rounded credential cards for certifications and awards
    Contact.jsx           # brief form, black contact info card, marquee strip, compact footer
    CursorDot.jsx         # red dot cursor on fine desktop pointers
```

All copy lives in `src/data/content.js` and `src/data/copy.*.js`. Update it there, not in components.

## Language

- Language defaults to English (`en`) and can switch to Indonesian (`id`). Choice persists in `localStorage["aidul-lang"]` and updates `<html lang>`.
- The header pill slides between EN and ID using Framer Motion.
- Translated copy is wrapped in `LangSwap`, which restarts a CSS rise-and-fade swap when the language attribute changes. Under reduced motion, swaps appear instantly.
- The site is light-only; design tokens are CSS variables in `src/index.css` under `:root`.

## Sections

1. **Hero** — centered transparent portrait on an orange arch, Forward Deployed Engineer headline, intro, CTAs, `80+` projects and auto-calculated `N+` years experience badges, brand social icons, followed by a black marquee strip
2. **About (01)** — orange arch shift photo, highlighted bio, role badges, five stats (projects, auto experience years, GPA, certifications, leadership), contact pills
3. **Work (02)** — pinned scroll-stepped showcase of six featured projects in rounded white cards; stacked cards on mobile/reduced motion
4. **Journey (03)** — EV/Shift arch collage, debut book feature card (arsitekdiri.id), and white experience timeline card with current roles, author role, program, and internship
5. **Education (04)** — standalone white card with Politeknik Hasnur (D3 Informatics Engineering) and MAS Ulumul Qur'an (Keagamaan Islam)
6. **Toolkit (05)** — grid of rounded tool cards with numbered labels
7. **Proof (06)** — rounded credential cards for five certifications and two awards
8. **Contact (07)** — black marquee strip, brief form, black contact info card, socials, compact footer

## Design System

- Palette: off-white `#FAF8F4`, panel `#F2EEE7`, ink `#111110`, muted `#69655E`, rule `#E3DDD3`, accent `#F04E23`, accent ink `#FFF9F3`
- Fonts: Bricolage Grotesque (display), Instrument Serif (serif italic accents), Plus Jakarta Sans (body), JetBrains Mono (labels and metadata)
- Rounded cards and pills, numbered section labels, soft shadows, orange-red glow accents, black marquee strips
- Experience badge uses `getExperienceYears()` from `src/data/content.js`, calculated from `careerStartYear = 2024` and the current year
- Reduced motion respected: preloader, Lenis, pinned Work (falls back to stacked cards), marquee, reveals, language swaps, and cursor dot turn off

## Assets

- `public/images/aidul-cutout.webp` — transparent portrait, blended into the Hero background and used only in Hero
- `public/images/aidul-shift.jpg` — Shift Digital photo, used in About and Journey
- `public/images/aidul-ev.webp` — EV Lentera photo, used in Journey
- `public/images/book-level-up.webp` — cover of *Level Up atau Tertinggal*, used in Journey
- `public/images/arsitekdiri-logo.webp` — arsitekdiri.id writer group logo, used in Journey
- `public/images/polihasnur.png` — Politeknik Hasnur logo, used in Education
- `public/images/logo-mahad.png` — MAS Ulumul Qur'an logo, used in Education
- `public/images/projects/*.webp` — project screenshots for Work and modal
- `public/og-image.png` — 1200×630 social preview rendered from the current hero
- `public/aidul-akbari-cv.pdf` — downloadable CV

## Deployment

Netlify config in `netlify.toml` (build `npm run build`, publish `dist`). SPA redirects in `public/_redirects`.

## License

© 2026 Aidul Akbari. All rights reserved.
