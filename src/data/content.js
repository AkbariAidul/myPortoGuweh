export const careerStartYear = 2024;
export const getExperienceYears = (now = new Date()) =>
  Math.max(1, now.getFullYear() - careerStartYear);

export const shared = {
  name: 'Aidul Akbari',
  initials: 'AA',
  email: 'akbariaidul@gmail.com',
  whatsapp: '6282354625412',
  whatsappDisplay: '+62 823-5462-5412',
  timezone: 'Asia/Makassar',
  cv: '/aidul-akbari-cv.pdf',
  photos: {
    portrait: '/images/aidul-cutout.webp',
    shift: '/images/aidul-shift.jpg',
    ev: '/images/aidul-ev.webp',
  },
  educationImage: '/images/polihasnur.png',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AkbariAidul' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/aidul-akbari' },
    { label: 'Instagram', href: 'https://instagram.com/aidulakbari' },
    { label: 'Email', href: 'mailto:akbariaidul@gmail.com' },
  ],
};

export const projects = [
  {
    id: 'kosthub',
    number: '01',
    category: 'web',
    year: '2026',
    title: 'KostHub',
    tech: ['Laravel 11', 'Filament', 'Midtrans', 'Twilio', 'MySQL'],
    image: '/images/projects/kosthub.webp',
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/KostHub' }],
    text: {
      en: {
        subtitle: 'Book a kos like it’s a hotel',
        description:
          'Find a boarding house, pick your room, and pay online without awkward house visits.',
        longDescription:
          'KostHub turns boarding-house hunting into a smooth online flow. Tenants browse by city, pick a room, and pay right away. Owners manage listings, rooms, and bookings from a Filament admin panel, while Twilio WhatsApp updates keep tenants in the loop.',
        highlights: [
          'Search across cities with category filters and dynamic room picking.',
          'Midtrans checkout for online booking payments.',
          'Twilio WhatsApp notifications for real-time booking updates.',
          'Filament admin panel to manage properties, rooms, and reservations.',
        ],
      },
      id: {
        subtitle: 'Booking kos semudah pesan hotel',
        description:
          'Cari rumah kos, pilih kamar, dan bayar online tanpa perlu bolak-balik survei lokasi.',
        longDescription:
          'KostHub bikin nyari rumah kos jadi alur online yang gampang. Penyewa bisa telusuri kos per kota, pilih kamar, lalu langsung bayar. Pemilik mengelola listing, kamar, dan booking lewat panel admin Filament, sementara notifikasi WhatsApp dari Twilio bikin penyewa selalu update.',
        highlights: [
          'Pencarian multi-kota dengan filter kategori dan pilih kamar dinamis.',
          'Checkout Midtrans untuk pembayaran booking online.',
          'Notifikasi WhatsApp via Twilio untuk update status booking real time.',
          'Panel admin Filament untuk mengelola properti, kamar, dan reservasi.',
        ],
      },
    },
  },
  {
    id: 'kpum',
    number: '02',
    category: 'platform',
    year: '2026',
    title: 'E-Voting KPUM',
    tech: ['Next.js 14', 'Supabase', 'TypeScript', 'Recharts', 'ExcelJS'],
    image: '/images/projects/kpum.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Politeknik Hasnur 2026 · e-voting',
        description:
          'Kiosk-style e-voting with student ID + one-time token, so nobody votes twice.',
        longDescription:
          'A campus election platform built for trust and big turnout. Voters check in with their NIM and a one-time token in kiosk mode. The committee watches a live count dashboard and exports the analytics for reporting.',
        highlights: [
          'Kiosk voting flow with NIM and unique token checks.',
          'Real-time live count dashboard powered by Recharts.',
          'Excel export for election reporting.',
          'Built with Next.js 14, Supabase, TypeScript, and Tailwind CSS.',
        ],
      },
      id: {
        subtitle: 'Politeknik Hasnur 2026 · e-voting',
        description:
          'E-voting ala kiosk pakai NIM + token sekali pakai, jadi nggak ada yang bisa nyoblos dua kali.',
        longDescription:
          'Platform pemilu kampus yang dirancang buat dipercaya dan siap partisipasi besar. Pemilih check-in pakai NIM dan token sekali pakai di kiosk mode. Panitia memantau dashboard hitung cepat real time dan mengekspor datanya buat laporan.',
        highlights: [
          'Alur voting kiosk mode dengan verifikasi NIM dan token unik.',
          'Dashboard hitung cepat real time dengan visualisasi Recharts.',
          'Ekspor data analitik ke Excel untuk laporan pemilu.',
          'Dibangun dengan Next.js 14, Supabase, TypeScript, dan Tailwind CSS.',
        ],
      },
    },
  },
  {
    id: 'simbala',
    number: '03',
    category: 'civic',
    year: '2025',
    title: 'SIMBALA',
    tech: ['Next.js 14', 'React 18', 'Tailwind CSS', 'Maps API'],
    image: '/images/projects/simbala.webp',
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/SIMBALA' }],
    text: {
      en: {
        subtitle: 'Flood reporting that actually helps',
        description:
          'A social-impact platform that lets Barito Kuala residents report flood risks fast and accurately.',
        longDescription:
          'SIMBALA is a flood mitigation project built with a 5-person team for the Barito Kuala regional innovation competition. Residents report flood conditions in seconds, and local stakeholders get a clearer map-based view of risk areas.',
        highlights: [
          'Top 10 finalist, Lomba Inovasi Daerah Kabupaten Barito Kuala 2025.',
          'Map-based flood risk reporting for residents.',
          'Collaborative research, design, and build in a 5-person team.',
          'Built with Next.js, React, Tailwind CSS, and Maps API.',
        ],
      },
      id: {
        subtitle: 'Lapor banjir yang beneran berguna',
        description:
          'Platform berdampak sosial yang bantu warga Barito Kuala lapor risiko banjir dengan cepat dan akurat.',
        longDescription:
          'SIMBALA adalah inisiatif mitigasi banjir yang dibangun bareng tim 5 orang untuk Lomba Inovasi Daerah Barito Kuala. Warga bisa lapor kondisi banjir dalam hitungan detik, sementara pemangku kepentingan lokal dapat gambaran area rawan yang lebih jelas lewat peta.',
        highlights: [
          'Top 10 finalis, Lomba Inovasi Daerah Kabupaten Barito Kuala 2025.',
          'Pelaporan risiko banjir berbasis peta untuk warga.',
          'Riset produk, desain, dan pengembangan kolaboratif bareng tim 5 orang.',
          'Dibangun dengan Next.js, React, Tailwind CSS, dan Maps API.',
        ],
      },
    },
  },
  {
    id: 'ulumul',
    number: '04',
    category: 'platform',
    year: '2025',
    title: "Ma'had Islam Ulumul Qur'an",
    tech: ['Laravel 11', 'Vue.js', 'Tailwind CSS', 'MySQL'],
    image: '/images/projects/ulumul.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Pesantren ops, all in one place',
        description:
          'One integrated system for online admissions, santri records, and an LMS, built with Domain-Driven Design.',
        longDescription:
          'A full digital backbone for a modern pesantren: online PPDB admissions, santri data, and an LMS in one place. Service-layer patterns and Domain-Driven Design keep complex academic workflows easy to maintain.',
        highlights: [
          'Online PPDB admissions flow and santri data management.',
          'Learning management system for classes and materials.',
          '40+ composite indexes for faster database queries.',
          'Service Layer Pattern and Domain-Driven Design for maintainable code.',
        ],
      },
      id: {
        subtitle: 'Operasional pesantren, satu tempat',
        description:
          'Sistem terpadu untuk PPDB online, data santri, dan LMS, dibangun pakai Domain-Driven Design.',
        longDescription:
          'Tulang punggung digital buat pesantren modern: PPDB online, data santri, dan LMS dalam satu sistem. Service Layer Pattern dan Domain-Driven Design bikin alur akademik yang kompleks tetap gampang dirawat.',
        highlights: [
          'Alur PPDB online dan manajemen data santri.',
          'Learning management system untuk kelas dan materi.',
          '40+ composite index untuk query database lebih cepat.',
          'Service Layer Pattern dan Domain-Driven Design biar kode gampang dirawat.',
        ],
      },
    },
  },
  {
    id: 'criscap',
    number: '05',
    category: 'ai',
    year: '2026',
    title: 'Criscap',
    tech: ['Next.js', 'TypeScript', 'Go', 'AI / Audio'],
    image: null,
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/Criscap' }],
    text: {
      en: {
        subtitle: 'Clean audio + subtitles, minus the headache',
        description:
          'An AI-powered web app that strips audio noise and generates accurate subtitles in one flow.',
        longDescription:
          'Criscap turns raw recordings into publish-ready media. It removes background noise and auto-generates subtitles with solid timing, pairing a Next.js frontend with a Go backend for audio processing.',
        highlights: [
          'Audio denoising pipeline for noisy recordings.',
          'Automatic subtitle generation with accurate timing.',
          'Next.js + TypeScript frontend and Go backend.',
          'One fast, focused editing flow.',
        ],
      },
      id: {
        subtitle: 'Audio bersih + subtitle, tanpa ribet',
        description:
          'Web app berbasis AI yang bersihin noise audio dan bikin subtitle akurat dalam satu alur.',
        longDescription:
          'Criscap ngubah rekaman mentah jadi media siap terbit. Noise latar dibersihin dan subtitle akurat dibuat otomatis, memadukan frontend Next.js dengan backend Go untuk pemrosesan audio.',
        highlights: [
          'Pipeline denoising audio untuk rekaman bising.',
          'Pembuatan subtitle otomatis dengan timing akurat.',
          'Frontend Next.js + TypeScript dan backend Go.',
          'Satu alur editing yang cepat dan fokus.',
        ],
      },
    },
  },
  {
    id: 'careerbridge',
    number: '06',
    category: 'web',
    year: '2026',
    title: 'Polhas CareerBridge',
    tech: ['JavaScript', 'Web App'],
    image: null,
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/polhas-career-bridge' }],
    text: {
      en: {
        subtitle: 'Career prep for Politeknik Hasnur students',
        description:
          'Skill roadmaps, portfolio scorecards, and internship listings, all in one spot for Hasnur students.',
        longDescription:
          'CareerBridge helps Politeknik Hasnur students see what employers expect and where they stand. They follow skill roadmaps, score their portfolio against role requirements, and browse curated internship listings.',
        highlights: [
          'Skill roadmaps mapped to real job requirements.',
          'Portfolio scorecards that show gaps before applying.',
          'Internship listings curated for Hasnur students.',
          'Lightweight JavaScript web app.',
        ],
      },
      id: {
        subtitle: 'Persiapan karier untuk mahasiswa Politeknik Hasnur',
        description:
          'Roadmap skill, skor portofolio, dan daftar magang, semua ada di satu tempat buat mahasiswa Hasnur.',
        longDescription:
          'CareerBridge bantu mahasiswa Politeknik Hasnur lihat ekspektasi industri dan posisi mereka sekarang. Mahasiswa bisa ikut roadmap skill, nilai portofolio sesuai syarat posisi, dan lihat daftar magang yang dikurasi.',
        highlights: [
          'Roadmap skill yang dipetakan ke kebutuhan kerja nyata.',
          'Skor portofolio buat lihat celah sebelum melamar.',
          'Daftar magang yang dikurasi untuk mahasiswa Hasnur.',
          'Web app JavaScript yang ringan.',
        ],
      },
    },
  },
];

export const archive = [
  {
    title: 'go-bakula',
    year: '2026',
    tech: ['Laravel', 'Vue', 'MySQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/go-bakula' }],
    text: {
      en: 'Smart-city complaint platform for Barito Kuala. Track reports, upvote issues, and manage everything from an admin dashboard.',
      id: 'Platform pengaduan smart city untuk Barito Kuala. Lacak laporan, upvote masalah, dan kelola semuanya dari dashboard admin.',
    },
  },
  {
    title: 'Saku',
    year: '2026',
    tech: ['TypeScript', 'PWA'],
    links: [
      { label: 'Live', href: 'https://saku-chi-liard.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/AkbariAidul/pwa-finance' },
    ],
    text: {
      en: 'Personal finance PWA for tracking spending and staying on budget. Installable like a real app.',
      id: 'PWA keuangan pribadi buat lacak pengeluaran dan jaga anggaran. Bisa dipasang kayak aplikasi beneran.',
    },
  },
  {
    title: 'HMTI In4Days XI',
    year: '2026',
    tech: ['Next.js', 'Supabase', 'TypeScript'],
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/dana-usaha-diesnatalis-hmti' }],
    text: {
      en: 'Finance, ticketing, and merch system for the HMTI anniversary event.',
      id: 'Sistem keuangan, tiket, dan merchandise buat acara dies natalis HMTI.',
    },
  },
  {
    title: 'KLP Kelampaian',
    year: '2026',
    tech: ['Astro', 'Tailwind CSS'],
    links: [
      { label: 'Live', href: 'https://klpkelampaian.my.id/' },
      { label: 'GitHub', href: 'https://github.com/AkbariAidul/klp-kelampaian' },
    ],
    text: {
      en: 'Digital profile and impact portfolio for KLP Kelampaian, a youth initiative in South Kalimantan.',
      id: 'Profil digital dan portofolio dampak KLP Kelampaian, inisiatif pemuda di Kalimantan Selatan.',
    },
  },
  {
    title: 'Karang Bunga Post',
    year: '2025',
    tech: ['Laravel', 'Filament', 'MySQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/karang_bunga_post' }],
    text: {
      en: 'Village news portal with a full CMS, categories, and a smooth publishing workflow.',
      id: 'Portal berita desa dengan CMS lengkap, kategori, dan alur penerbitan yang gampang.',
    },
  },
  {
    title: 'NFC Card Review',
    year: '2026',
    tech: ['JavaScript', 'NFC'],
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/nfc-card-review' }],
    text: {
      en: 'Tiny web app for reviewing cards via NFC, built with vanilla JavaScript.',
      id: 'Web app mungil buat review kartu lewat NFC, dibangun pakai JavaScript vanilla.',
    },
  },
];

export const experience = [
  {
    id: 'ev-lentera',
    period: { en: 'Sep 2026 to Present', id: 'Sep 2026 sampai Sekarang' },
    type: { en: 'Current', id: 'Saat ini' },
    link: 'https://evlentera.com/',
    photo: shared.photos.ev,
    text: {
      en: {
        role: 'Head of Product & Technology',
        company: 'EV Lentera',
        location: 'Banjarmasin, South Kalimantan',
        description:
          'Leading product strategy and tech for an integrated EV service ecosystem.',
        points: [
          'Turn business vision into digital products and clear technical requirements.',
          'Lead technical build and the whole product lifecycle from idea to launch.',
          'Own product direction across service, conversion, and customer experience.',
        ],
        tags: ['Product Strategy', 'Technology Leadership', 'EV Ecosystem'],
      },
      id: {
        role: 'Head of Product & Technology',
        company: 'EV Lentera',
        location: 'Banjarmasin, Kalimantan Selatan',
        description:
          'Memimpin strategi produk dan teknologi buat ekosistem layanan kendaraan listrik terintegrasi.',
        points: [
          'Menerjemahkan visi bisnis jadi produk digital dan kebutuhan teknis yang jelas.',
          'Memimpin implementasi teknis dan siklus pengembangan produk dari ide sampai rilis.',
          'Pegang arah produk di layanan, konversi, dan pengalaman pelanggan.',
        ],
        tags: ['Strategi Produk', 'Kepemimpinan Teknologi', 'Ekosistem EV'],
      },
    },
  },
  {
    id: 'shift-digital',
    period: { en: 'Jan 2026 to Present', id: 'Jan 2026 sampai Sekarang' },
    type: { en: 'Current', id: 'Saat ini' },
    link: 'https://shiftdigitalid.netlify.app',
    photo: shared.photos.shift,
    text: {
      en: {
        role: 'Founder & Project Manager',
        company: 'Shift Digital Indonesia',
        location: 'Barito Kuala, South Kalimantan',
        description:
          'Founder of a software house helping local businesses and institutions launch scalable digital products.',
        points: [
          'Lead integrated digital solutions for clients with product thinking and agile management.',
          'Run the end-to-end software development lifecycle, from discovery to delivery.',
          'Build a lean team culture around fast execution, quality, and measurable outcomes.',
        ],
        tags: ['Founder', 'Agile / Scrum', 'Client Delivery'],
      },
      id: {
        role: 'Founder & Project Manager',
        company: 'Shift Digital Indonesia',
        location: 'Barito Kuala, Kalimantan Selatan',
        description:
          'Founder software house yang bantu bisnis dan institusi lokal rilis produk digital yang skalabel.',
        points: [
          'Memimpin solusi digital terintegrasi untuk klien pakai pendekatan produk dan manajemen agile.',
          'Mengelola siklus pengembangan software dari discovery sampai delivery.',
          'Membangun budaya tim ramping yang fokus ke eksekusi cepat, kualitas, dan hasil terukur.',
        ],
        tags: ['Founder', 'Agile / Scrum', 'Delivery Klien'],
      },
    },
  },
  {
    id: 'arsitekdiri',
    period: { en: '2025 to Present', id: '2025 sampai Sekarang' },
    type: { en: 'Author', id: 'Penulis' },
    link: 'https://www.instagram.com/arsitekdiri.id/',
    linkLabel: { en: 'See on Instagram', id: 'Lihat di Instagram' },
    photo: null,
    logo: '/images/arsitekdiri-logo.webp',
    cover: '/images/book-level-up.webp',
    text: {
      en: {
        role: 'Book Author',
        company: 'arsitekdiri.id · Writer Group',
        location: 'Instagram · @arsitekdiri.id',
        description:
          'Wrote "Level Up atau Tertinggal," a student guidebook on practical ways to fight fake understanding and group-project freeloading on campus.',
        points: [],
        tags: ['Book Author', 'Student Guidebook', 'Campus Culture'],
        bookTitle: 'Level Up atau Tertinggal',
      },
      id: {
        role: 'Penulis Buku',
        company: 'arsitekdiri.id · Writer Group',
        location: 'Instagram · @arsitekdiri.id',
        description:
          'Menulis buku "Level Up atau Tertinggal", panduan mahasiswa buat melawan kultur paham-paham palsu dan simbiosis parasitisme di tugas kelompok.',
        points: [],
        tags: ['Penulis Buku', 'Panduan Mahasiswa', 'Kultur Kampus'],
        bookTitle: 'Level Up atau Tertinggal',
      },
    },
  },
  {
    id: 'google-ambassador',
    period: { en: 'Apr 2026 to 2026', id: 'Apr 2026 sampai 2026' },
    type: { en: 'Program', id: 'Program' },
    link: 'https://googlestudentambassador.id/',
    photo: null,
    text: {
      en: {
        role: 'Google Student Ambassador 2026',
        company: 'Google · Batch 1',
        location: 'Politeknik Hasnur · South Kalimantan',
        description:
          'Picked as an official Google rep to lead AI adoption at Politeknik Hasnur and across South Kalimantan.',
        points: [
          'Empowered the student community through interactive sharing sessions and creative social campaigns around Google Gemini.',
          'Taught practical AI for web development, including prompt engineering and vibe coding.',
          'Connected campus tech talent with local MSME needs through real digital solutions.',
        ],
        tags: ['AI Adoption', 'Community', 'Google Gemini'],
      },
      id: {
        role: 'Google Student Ambassador 2026',
        company: 'Google · Batch 1',
        location: 'Politeknik Hasnur · Kalimantan Selatan',
        description:
          'Terpilih jadi perwakilan resmi Google untuk memimpin adopsi AI di Politeknik Hasnur dan Kalimantan Selatan.',
        points: [
          'Memberdayakan komunitas mahasiswa lewat sesi berbagi interaktif dan kampanye sosial kreatif tentang Google Gemini.',
          'Ngajarin AI praktis untuk pengembangan web, termasuk prompt engineering dan vibe coding.',
          'Menghubungkan talenta teknologi kampus dengan kebutuhan UMKM lokal lewat solusi digital nyata.',
        ],
        tags: ['Adopsi AI', 'Komunitas', 'Google Gemini'],
      },
    },
  },
  {
    id: 'cv-ankara',
    period: { en: 'Aug 2025 to Sep 2025', id: 'Agu 2025 sampai Sep 2025' },
    type: { en: 'Internship', id: 'Magang' },
    link: null,
    photo: null,
    text: {
      en: {
        role: 'Web Developer Intern',
        company: 'CV Ankara Cipta · Creative Division',
        location: 'Riau, Indonesia · Remote',
        description:
          'Built a psychology consulting platform in a Scrum team while owning research and QA.',
        points: [
          'Worked in sprints to launch a psychology service platform.',
          'Ran market research with SWOT analysis and benchmarking against international brands.',
          'Owned QA so the site was functional, responsive, and user-friendly before launch.',
        ],
        tags: ['Scrum', 'QA', 'Market Research'],
      },
      id: {
        role: 'Web Developer Intern',
        company: 'CV Ankara Cipta · Divisi Kreatif',
        location: 'Riau, Indonesia · Remote',
        description:
          'Mengembangkan platform konsultasi psikologi dalam tim Scrum, sekaligus pegang riset dan QA.',
        points: [
          'Berkolaborasi dalam sprint untuk membangun platform layanan psikologi.',
          'Melakukan riset pasar dengan analisis SWOT dan benchmarking ke brand internasional.',
          'Memegang QA untuk memastikan situs fungsional, responsif, dan ramah pengguna sebelum rilis.',
        ],
        tags: ['Scrum', 'QA', 'Riset Pasar'],
      },
    },
  },
];

export const education = [
  {
    id: 'polihasnur',
    period: { en: 'Sep 2024 to Sep 2027 (Expected)', id: 'Sep 2024 sampai Sep 2027 (Perkiraan)' },
    badge: { en: 'In progress', id: 'Masih jalan' },
    logo: shared.educationImage,
    text: {
      en: {
        school: 'Politeknik Hasnur',
        degree: 'D3 Informatics Engineering',
        location: 'Barito Kuala, South Kalimantan',
        gpaLabel: 'GPA',
        gpa: '3.92 / 4.00',
        description:
          'Diving deep into web engineering, databases, and software design while keeping a 3.92 GPA and running real projects on the side.',
        points: [
          'Relevant classes: Web Programming (A), Advanced Web Programming (A), Advanced Database Systems (A).',
          'Head of Creative Industry Department, HMTI Kabinet Cakrawala (2025 to 2026).',
        ],
      },
      id: {
        school: 'Politeknik Hasnur',
        degree: 'D3 Teknik Informatika',
        location: 'Barito Kuala, Kalimantan Selatan',
        gpaLabel: 'IPK',
        gpa: '3.92 / 4.00',
        description:
          'Nyemplung ke web engineering, database, dan desain software sambil jaga IPK 3.92 dan tetap ngerjain proyek nyata.',
        points: [
          'Mata kuliah relevan: Pemrograman Web (A), Pemrograman Web Lanjut (A), Sistem Basis Data Lanjut (A).',
          'Kepala Departemen Industri Kreatif, HMTI Kabinet Cakrawala (2025 sampai 2026).',
        ],
      },
    },
  },
  {
    id: 'mas-ulumul-quran',
    period: { en: '2021 to 2024', id: '2021 sampai 2024' },
    badge: { en: 'High school', id: 'SMA / MA' },
    logo: '/images/logo-mahad.png',
    text: {
      en: {
        school: "MAS Ulumul Qur'an",
        degree: 'Religious Studies',
        location: null,
        gpaLabel: null,
        gpa: null,
        description:
          'Three years of religious studies that sharpened how I think, read, and work with people, long before I wrote my first line of production code.',
        points: [],
      },
      id: {
        school: "MAS Ulumul Qur'an",
        degree: 'Keagamaan Islam',
        location: null,
        gpaLabel: null,
        gpa: null,
        description:
          'Tiga tahun belajar ilmu keagamaan yang melatih cara berpikir, membaca, dan kerja bareng orang, jauh sebelum nulis kode produksi pertama.',
        points: [],
      },
    },
  },
];

export { content } from './copy';
