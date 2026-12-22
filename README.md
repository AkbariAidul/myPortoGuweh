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
    Header.jsx            # floating pill nav that shrinks on scroll, scroll progress, sliding ticket-stub active section indicator, animated EN/ID toggle, mobile menu
    LangSwap.jsx          # CSS rise-and-fade animation for translated copy
    SectionHeading.jsx    # numbered section label + display/serif italic title
    Marquee.jsx           # black scrolling ticker strip
    SocialIcon.jsx        # brand SVG logos for GitHub, LinkedIn, Instagram and email
    Hero.jsx              # centered transparent portrait on orange arch, headline, CTAs, project and experience badges
    About.jsx             # orange arch portrait, highlighted bio, badges, stats, contact pills
    Work.jsx              # pinned scroll-stepped project showcase; stacked fallback on mobile/reduced motion
    ProjectVisual.jsx     # light-framed screenshots for every selected project
    ProjectModal.jsx      # rounded case-study dialog (Esc / backdrop close)
    Journey.jsx           # sticky desktop EV/Shift arch photo collage and debut book card beside experience timeline card
    Education.jsx         # two-card education layout: featured Politeknik Hasnur card with GPA panel and MAS Ulumul Qur'an contrast card with English Speech award
    Toolkit.jsx           # Soft Skills and Hard Skills panels with iconized skill rows
    Proof.jsx             # rounded credential cards for certifications and awards
    Contact.jsx           # brief form with email and WhatsApp send actions, black contact info card, marquee strip, compact footer
    CursorDot.jsx         # red dot cursor on fine desktop pointers
```

All copy lives in `src/data/content.js` and `src/data/copy.*.js`. Update it there, not in components.

## Language

- Language defaults to English (`en`) and can switch to Indonesian (`id`). Choice persists in `localStorage["aidul-lang"]` and updates `<html lang>`.
- The header pill slides between EN and ID using Framer Motion.
- Translated copy is wrapped in `LangSwap`, which restarts a CSS rise-and-fade swap when the language attribute changes. Under reduced motion, swaps appear instantly.
- The site is light-only; design tokens are CSS variables in `src/index.css` under `:root`.

## Sections

1. **Hero** — centered transparent portrait on an orange arch, Forward Deployed Engineer headline, intro, CTAs, `80+` projects and auto-calculated `N+` years experience badges, social media prompt and brand icons, followed by a black marquee strip
2. **About (01)** — orange arch shift photo, highlighted bio, role badges, five stats (projects, auto experience years, GPA, certifications, leadership), contact pills
3. **Work (02)** — pinned scroll-stepped showcase of eight featured projects in rounded white cards: EV Lentera, SID Karang Bunga, SIM PKL, MasBoy POS, Ma'had Islam Ulumul Qur'an, KONEK POS, IoT Smart Farming, and Dana Usaha HMTI; stacked cards on mobile/reduced motion
4. **Journey (03)** — EV/Shift arch collage, debut book feature card (arsitekdiri.id), and white experience timeline card with current roles (including Founder & CEO at Shift Digital Indonesia), author role, program, and internship
5. **Education (04)** — featured Politeknik Hasnur (D3 Informatics Engineering) card with GPA panel and highlight tiles, paired with a black MAS Ulumul Qur'an (Keagamaan Islam) card featuring English Speech awards at Gebyar Ma'had Islam Ulumul Qur'an
6. **Toolkit (05)** — two panels: Soft Skills (Project Management, Problem Solving, Communication, Adaptability, Time Management) and Hard Skills (Scrum, PHP, TypeScript/JavaScript, Redis, MySQL/PostgreSQL, CI/CD, Dokploy)
7. **Proof (06)** — rounded credential cards for four certifications and two awards
8. **Contact (07)** — black marquee strip, brief form, black contact info card, socials, compact footer

## Design System

- Palette: off-white `#FAF8F4`, panel `#F2EEE7`, ink `#111110`, muted `#69655E`, rule `#E3DDD3`, accent `#F04E23`, accent text `#BE360E`, accent ink `#FFF9F3`
- Fonts: Bricolage Grotesque (display), Instrument Serif (serif italic accents), Plus Jakarta Sans (body), JetBrains Mono (labels and metadata)
- Rounded cards and pills, numbered section labels, soft shadows, orange-red glow accents, black marquee strips
- Active desktop nav item uses a sliding ink ticket-stub pill with dashed inner border and offset orange-red shadow; snaps without sliding under reduced motion
- Experience badge uses `getExperienceYears()` from `src/data/content.js`, calculated from `careerStartYear = 2024` and the current year
- Reduced motion respected: preloader, Lenis, pinned Work (falls back to stacked cards), marquee, reveals, language swaps, and cursor dot turn off

## Assets

- `public/images/aidul-cutout.webp` — transparent portrait with 480/640/720 responsive variants, blended into the Hero background and used only in Hero
- `public/images/aidul-shift.webp` — Shift Digital photo with 480/600 responsive variants, used in About and Journey
- `public/images/aidul-ev.webp` — EV Lentera photo, used in Journey
- `public/images/book-level-up.webp` — cover of *Level Up atau Tertinggal*, used in Journey
- `public/images/arsitekdiri-logo.webp` — arsitekdiri.id writer group logo, used in Journey
- `public/images/polihasnur.webp` — Politeknik Hasnur logo, used in Education
- `public/images/logo-mahad.webp` — MAS Ulumul Qur'an logo, used in Education
- `public/images/projects/*.webp` — eight project visuals for Work and modal (`ev-lentera`, `sid-karang-bunga`, `sim-pkl`, `masboy-pos`, `mahad-ulumul-quran`, `konek-pos`, `iot-smart-farming`, `dana-usaha-hmti`) with `-960.webp` responsive variants. Live captures are used for EV Lentera and Dana Usaha HMTI, local captures for SID Karang Bunga, SIM PKL, MasBoy POS, Ma'had Islam Ulumul Qur'an, and KONEK POS, and the IoT Smart Farming visual is a Flutter-style mockup built from the repo theme, widget labels, and PRD thresholds
- `public/fonts/*.woff2` — self-hosted Bricolage Grotesque, Instrument Serif, JetBrains Mono, and Plus Jakarta Sans from Google Fonts
- `public/og-image.jpg` — 1200×630 social preview rendered from the current hero
- `public/aidul-akbari-cv.pdf` — downloadable CV

## Deployment

Netlify config in `netlify.toml` (build `npm run build`, publish `dist`). SPA redirects in `public/_redirects`. `public/robots.txt` and `public/sitemap.xml` target `https://aidul.netlify.app/`. `netlify.toml` also sets security headers, CSP, and cache headers for hashed assets, images, and fonts.

## License

© 2026 Aidul Akbari. All rights reserved.
