# Portfolio Website - Implementation Summary

## Status: COMPLETED

Website portfolio Aidul Akbari, Forward Deployed Engineer (FDE) dan founder. Tampilan light-only dengan section putih dan abu muda, aksen oranye-merah, kartu hitam kontras, marquee strip, label section bernomor, dan kartu rounded.

## Stack
- React 19 + Vite 8
- Tailwind CSS 3.4
- GSAP + ScrollTrigger (pinned Work showcase di desktop)
- Lenis (smooth scroll)
- Framer Motion (preloader, hero, reveal, toggle bahasa, modal, mobile menu)
- Lucide React (icons)

## Fitur
- Bilingual EN/ID dengan toggle bahasa beranimasi dan persistensi `localStorage`
- Hero dengan cutout transparan di atas arch oranye, badge 80+ Projects built, CTA lihat karya dan download CV
- About dengan arch portrait, highlight bio, badges peran, statistik, dan pill kontak
- Work showcase 6 proyek dengan modal case study
- Journey timeline 4 pengalaman kerja
- Education terpisah: Politeknik Hasnur dan MAS Ulumul Qur'an
- Toolkit grid 14 tool card
- Proof: 5 sertifikasi dan 2 award
- Contact: form brief via email, kartu info kontak hitam, social links, footer
- Tanpa em/en dash di konten; reduced motion dihormati

## Halaman & Urutan Section
1. Hero + marquee
2. About (01)
3. Work (02)
4. Journey (03)
5. Education (04)
6. Toolkit (05)
7. Proof (06)
8. Contact + footer (07)

## Palet & Font
- Off-white `#FAF8F4`, panel `#F2EEE7`, ink `#111110`, muted `#69655E`, rule `#E3DDD3`, accent `#F04E23`, accent ink `#FFF9F3`
- Bricolage Grotesque, Instrument Serif, Plus Jakarta Sans, JetBrains Mono

## Jalankan
```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

## Info
- Name: Aidul Akbari
- Role: Forward Deployed Engineer | Founder @Shift Digital | Head of Product & Technology @EV Lentera
- Email: akbariaidul@gmail.com
- GitHub: github.com/akbariaidul
- LinkedIn: linkedin.com/in/aidul-akbari
- Deploy: Netlify (`netlify.toml`, publish `dist`)
