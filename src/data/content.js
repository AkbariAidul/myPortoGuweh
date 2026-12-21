export const shared = {
  name: 'Aidul Akbari',
  initials: 'AA',
  email: 'akbariaidul@gmail.com',
  whatsapp: '6282354625412',
  whatsappDisplay: '+62 823-5462-5412',
  timezone: 'Asia/Makassar',
  cv: '/aidul-akbari-cv.pdf',
  photos: {
    portrait: '/images/aidul-portrait.jpg',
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
    image: '/images/projects/kosthub.png',
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/KostHub' }],
    text: {
      en: {
        subtitle: 'Boarding house booking platform',
        description:
          'Boarding-house booking with city filters, dynamic room selection, an admin panel, and online payments.',
        longDescription:
          'KostHub makes finding and booking a boarding house as simple as booking a hotel. Tenants browse listings by city, pick a room, and pay online. Property owners manage rooms, bookings, and availability from a Filament admin panel, while WhatsApp notifications keep tenants updated in real time.',
        highlights: [
          'Multi-city search with category filters and dynamic room selection.',
          'Midtrans payment gateway integration for online booking payments.',
          'Twilio WhatsApp notifications for real-time booking status.',
          'Filament admin panel for properties, rooms, and reservations.',
        ],
      },
      id: {
        subtitle: 'Platform booking rumah kos',
        description:
          'Booking rumah kos dengan filter kota, pilihan kamar dinamis, panel admin, dan pembayaran online.',
        longDescription:
          'KostHub membuat pencarian dan booking rumah kos sesederhana memesan hotel. Penyewa menelusuri listing per kota, memilih kamar, lalu membayar online. Pemilik properti mengelola kamar, booking, dan ketersediaan lewat panel admin Filament, sementara notifikasi WhatsApp memberi kabar status booking secara real time.',
        highlights: [
          'Pencarian multi-kota dengan filter kategori dan pilihan kamar dinamis.',
          'Integrasi payment gateway Midtrans untuk pembayaran booking online.',
          'Notifikasi WhatsApp via Twilio untuk status booking real time.',
          'Panel admin Filament untuk properti, kamar, dan reservasi.',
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
    image: '/images/projects/kpum.png',
    links: [],
    text: {
      en: {
        subtitle: 'Politeknik Hasnur 2026',
        description:
          'Electronic voting built around kiosk mode, with NIM and a unique token to prevent double voting.',
        longDescription:
          'A campus election platform designed for high-trust, high-turnout voting. Voters authenticate with their student ID and a one-time token in kiosk mode. The committee monitors a real-time live count dashboard and exports analytics for reporting.',
        highlights: [
          'Kiosk-mode voting flow with NIM and unique token verification.',
          'Real-time live count dashboard with Recharts visualization.',
          'Analytics export to Excel for election reporting.',
          'Built with Next.js 14, Supabase, TypeScript, and Tailwind CSS.',
        ],
      },
      id: {
        subtitle: 'Politeknik Hasnur 2026',
        description:
          'E-voting berbasis kiosk mode, dengan NIM dan token unik untuk mencegah pemilih memilih dua kali.',
        longDescription:
          'Platform pemilu kampus untuk voting dengan kepercayaan tinggi dan partisipasi besar. Pemilih autentikasi memakai NIM dan token sekali pakai dalam kiosk mode. Panitia memantau dashboard hitung cepat real time dan mengekspor data untuk laporan.',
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
    image: '/images/projects/simbala.png',
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/SIMBALA' }],
    text: {
      en: {
        subtitle: 'Flood mitigation information system',
        description:
          'A social-impact platform that helps residents of Barito Kuala report flood risks quickly and accurately.',
        longDescription:
          'SIMBALA is a flood mitigation initiative built with a 5-person team for the Barito Kuala regional innovation competition. It gives residents a fast way to report flood conditions and gives local stakeholders clearer, map-based visibility into risk areas.',
        highlights: [
          'Top 10 finalist — Lomba Inovasi Daerah Kabupaten Barito Kuala 2025.',
          'Map-based flood risk reporting for residents.',
          'Collaborative product research, design, and development in a 5-person team.',
          'Built with Next.js, React, Tailwind CSS, and Maps API.',
        ],
      },
      id: {
        subtitle: 'Sistem informasi mitigasi banjir',
        description:
          'Platform berdampak sosial yang membantu warga Barito Kuala melaporkan risiko banjir dengan cepat dan akurat.',
        longDescription:
          'SIMBALA adalah inisiatif mitigasi banjir yang dibangun bersama tim 5 orang untuk Lomba Inovasi Daerah Barito Kuala. Warga dapat melaporkan kondisi banjir dengan cepat, sementara pemangku kepentingan lokal mendapat gambaran area rawan berbasis peta.',
        highlights: [
          'Top 10 finalis — Lomba Inovasi Daerah Kabupaten Barito Kuala 2025.',
          'Pelaporan risiko banjir berbasis peta untuk warga.',
          'Riset produk, desain, dan pengembangan kolaboratif dalam tim 5 orang.',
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
    image: '/images/projects/ulumul.png',
    links: [],
    text: {
      en: {
        subtitle: 'Information system & learning management',
        description:
          'Integrated pesantren system for online admissions, student records, and a learning management system built with Domain-Driven Design.',
        longDescription:
          'A full digital backbone for a modern pesantren: online PPDB admissions, santri data management, and an LMS in one system. Built with a service-layer pattern and Domain-Driven Design to keep complex academic workflows maintainable.',
        highlights: [
          'Online PPDB admissions flow and santri data management.',
          'Learning management system for classes and materials.',
          'Database optimization with 40+ composite indexes for faster queries.',
          'Service Layer Pattern and Domain-Driven Design for maintainable code.',
        ],
      },
      id: {
        subtitle: 'Sistem informasi & manajemen pembelajaran',
        description:
          'Sistem pesantren terpadu untuk PPDB online, data santri, dan LMS yang dibangun dengan Domain-Driven Design.',
        longDescription:
          'Tulang punggung digital untuk pesantren modern: PPDB online, manajemen data santri, dan LMS dalam satu sistem. Dibangun dengan Service Layer Pattern dan Domain-Driven Design agar alur akademik yang kompleks tetap mudah dirawat.',
        highlights: [
          'Alur PPDB online dan manajemen data santri.',
          'Learning management system untuk kelas dan materi.',
          'Optimasi database dengan 40+ composite index untuk query lebih cepat.',
          'Service Layer Pattern dan Domain-Driven Design agar kode mudah dirawat.',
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
        subtitle: 'AI audio cleanup & subtitle generator',
        description:
          'An AI-powered web app that cleans audio noise and generates accurate subtitles in one flow.',
        longDescription:
          'Criscap takes raw recordings and turns them into publish-ready media. It removes background noise from audio and generates accurate subtitles, pairing a Next.js frontend with a Go backend for audio processing.',
        highlights: [
          'Audio denoising pipeline for noisy recordings.',
          'Automatic subtitle generation with accurate timing.',
          'Next.js + TypeScript frontend and Go backend.',
          'Focused on a fast, single-flow editing experience.',
        ],
      },
      id: {
        subtitle: 'Pembersih audio & generator subtitle berbasis AI',
        description:
          'Aplikasi web berbasis AI yang membersihkan noise audio dan membuat subtitle akurat dalam satu alur.',
        longDescription:
          'Criscap mengubah rekaman mentah menjadi media siap terbit. Noise latar dibersihkan dan subtitle akurat dibuat otomatis, memadukan frontend Next.js dengan backend Go untuk pemrosesan audio.',
        highlights: [
          'Pipeline denoising audio untuk rekaman bising.',
          'Pembuatan subtitle otomatis dengan timing akurat.',
          'Frontend Next.js + TypeScript dan backend Go.',
          'Fokus pada pengalaman editing satu alur yang cepat.',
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
        subtitle: 'Career platform for Politeknik Hasnur students',
        description:
          'Skill roadmaps, portfolio scorecards, and internship listings for Politeknik Hasnur students.',
        longDescription:
          'CareerBridge helps Politeknik Hasnur students see what employers expect and where they stand. Students follow skill roadmaps, score their portfolio against role requirements, and browse internship listings in one place.',
        highlights: [
          'Skill roadmaps mapped to real job requirements.',
          'Portfolio scorecards that show gaps before applying.',
          'Internship listings curated for Hasnur students.',
          'Built as a lightweight web app in JavaScript.',
        ],
      },
      id: {
        subtitle: 'Platform karier untuk mahasiswa Politeknik Hasnur',
        description:
          'Roadmap skill, skor portofolio, dan daftar magang untuk mahasiswa Politeknik Hasnur.',
        longDescription:
          'CareerBridge membantu mahasiswa Politeknik Hasnur melihat ekspektasi industri dan posisi mereka. Mahasiswa mengikuti roadmap skill, menilai portofolio terhadap syarat posisi, dan melihat daftar magang dalam satu tempat.',
        highlights: [
          'Roadmap skill yang dipetakan ke kebutuhan kerja nyata.',
          'Skor portofolio untuk melihat celah sebelum melamar.',
          'Daftar magang yang dikurasi untuk mahasiswa Hasnur.',
          'Dibangun sebagai web app ringan dengan JavaScript.',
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
      en: 'Smart-city complaint platform for Barito Kuala with report tracking, upvotes, and admin dashboards.',
      id: 'Platform pengaduan smart city untuk Barito Kuala dengan pelacakan laporan, upvote, dan dashboard admin.',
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
      en: 'Personal finance PWA for tracking spending and staying on budget, built as an installable web app.',
      id: 'PWA keuangan pribadi untuk melacak pengeluaran dan menjaga anggaran, bisa dipasang seperti aplikasi.',
    },
  },
  {
    title: 'HMTI In4Days XI',
    year: '2026',
    tech: ['Next.js', 'Supabase', 'TypeScript'],
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/dana-usaha-diesnatalis-hmti' }],
    text: {
      en: 'Finance, ticketing, and merchandise management system for the HMTI anniversary event.',
      id: 'Sistem keuangan, tiket, dan merchandise untuk acara dies natalis HMTI.',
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
      en: 'Village news portal with a complete CMS, news categories, and an integrated publishing workflow.',
      id: 'Portal berita desa dengan CMS lengkap, kategori berita, dan alur penerbitan terintegrasi.',
    },
  },
  {
    title: 'NFC Card Review',
    year: '2026',
    tech: ['JavaScript', 'NFC'],
    links: [{ label: 'GitHub', href: 'https://github.com/AkbariAidul/nfc-card-review' }],
    text: {
      en: 'Small web app for reviewing cards through NFC, built in vanilla JavaScript.',
      id: 'Web app kecil untuk review kartu lewat NFC, dibangun dengan JavaScript.',
    },
  },
];

export const experience = [
  {
    id: 'ev-lentera',
    period: 'Sep 2026 — Present',
    type: { en: 'Current', id: 'Saat ini' },
    link: 'https://evlentera.com/',
    photo: shared.photos.ev,
    text: {
      en: {
        role: 'Head of Product & Technology',
        company: 'EV Lentera',
        location: 'Banjarmasin, South Kalimantan',
        description:
          'Leading product strategy and technology for an integrated electric vehicle service ecosystem.',
        points: [
          'Translate business vision into digital products and technical requirements.',
          'Lead technical implementation and the end-to-end product development lifecycle.',
          'Own product direction across service, conversion, and customer experience.',
        ],
        tags: ['Product Strategy', 'Technology Leadership', 'EV Ecosystem'],
      },
      id: {
        role: 'Head of Product & Technology',
        company: 'EV Lentera',
        location: 'Banjarmasin, Kalimantan Selatan',
        description:
          'Memimpin strategi produk dan teknologi untuk ekosistem layanan kendaraan listrik terintegrasi.',
        points: [
          'Menerjemahkan visi bisnis menjadi produk digital dan kebutuhan teknis.',
          'Memimpin implementasi teknis dan siklus pengembangan produk dari awal sampai rilis.',
          'Memegang arah produk di layanan, konversi, dan pengalaman pelanggan.',
        ],
        tags: ['Strategi Produk', 'Kepemimpinan Teknologi', 'Ekosistem EV'],
      },
    },
  },
  {
    id: 'shift-digital',
    period: 'Jan 2026 — Present',
    type: { en: 'Current', id: 'Saat ini' },
    link: 'https://shiftdigitalid.netlify.app',
    photo: shared.photos.shift,
    text: {
      en: {
        role: 'Founder & Project Manager',
        company: 'Shift Digital Indonesia',
        location: 'Barito Kuala, South Kalimantan',
        description:
          'Founder of a software house helping local businesses and institutions ship scalable digital products.',
        points: [
          'Lead integrated digital solutions for clients with product thinking and agile management.',
          'Manage the end-to-end software development lifecycle, from discovery to delivery.',
          'Build a lean team culture around fast execution, quality, and measurable outcomes.',
        ],
        tags: ['Founder', 'Agile / Scrum', 'Client Delivery'],
      },
      id: {
        role: 'Founder & Project Manager',
        company: 'Shift Digital Indonesia',
        location: 'Barito Kuala, Kalimantan Selatan',
        description:
          'Founder software house yang membantu bisnis dan institusi lokal merilis produk digital yang skalabel.',
        points: [
          'Memimpin solusi digital terintegrasi untuk klien dengan pendekatan produk dan manajemen agile.',
          'Mengelola siklus pengembangan software dari discovery sampai delivery.',
          'Membangun budaya tim ramping yang fokus pada eksekusi cepat, kualitas, dan hasil terukur.',
        ],
        tags: ['Founder', 'Agile / Scrum', 'Delivery Klien'],
      },
    },
  },
  {
    id: 'google-ambassador',
    period: 'Apr 2026 — 2026',
    type: { en: 'Program', id: 'Program' },
    link: 'https://googlestudentambassador.id/',
    photo: null,
    text: {
      en: {
        role: 'Google Student Ambassador 2026',
        company: 'Google · Batch 1',
        location: 'Politeknik Hasnur · South Kalimantan',
        description:
          'Selected as an official Google representative to lead AI adoption at Politeknik Hasnur and across South Kalimantan.',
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
          'Terpilih sebagai perwakilan resmi Google untuk memimpin adopsi AI di Politeknik Hasnur dan Kalimantan Selatan.',
        points: [
          'Memberdayakan komunitas mahasiswa lewat sesi berbagi interaktif dan kampanye sosial kreatif tentang Google Gemini.',
          'Mengajarkan AI praktis untuk pengembangan web, termasuk prompt engineering dan vibe coding.',
          'Menghubungkan talenta teknologi kampus dengan kebutuhan UMKM lokal lewat solusi digital nyata.',
        ],
        tags: ['Adopsi AI', 'Komunitas', 'Google Gemini'],
      },
    },
  },
  {
    id: 'cv-ankara',
    period: 'Aug 2025 — Sep 2025',
    type: { en: 'Internship', id: 'Magang' },
    link: null,
    photo: null,
    text: {
      en: {
        role: 'Web Developer Intern',
        company: 'CV Ankara Cipta — Creative Division',
        location: 'Riau, Indonesia · Remote',
        description:
          'Developed a psychology consulting platform in a Scrum team, with research and QA ownership.',
        points: [
          'Collaborated in sprints to build a psychology service platform.',
          'Ran market research with SWOT analysis and benchmarking against international brands.',
          'Owned QA to ensure the site was functional, responsive, and user-friendly before launch.',
        ],
        tags: ['Scrum', 'QA', 'Market Research'],
      },
      id: {
        role: 'Web Developer Intern',
        company: 'CV Ankara Cipta — Divisi Kreatif',
        location: 'Riau, Indonesia · Remote',
        description:
          'Mengembangkan platform konsultasi psikologi dalam tim Scrum, sekaligus memegang riset dan QA.',
        points: [
          'Berkolaborasi dalam sprint untuk membangun platform layanan psikologi.',
          'Melakukan riset pasar dengan analisis SWOT dan benchmarking terhadap brand internasional.',
          'Memegang QA untuk memastikan situs fungsional, responsif, dan ramah pengguna sebelum rilis.',
        ],
        tags: ['Scrum', 'QA', 'Riset Pasar'],
      },
    },
  },
];

const certifications = [
  { name: 'BNSP Certified Junior Web Developer', issuer: 'BNSP · C.JWD.', year: '2025' },
  { name: 'Junior Web Developer', issuer: 'Digital Talent Scholarship', year: '2025' },
  { name: 'Data Analysis', issuer: 'Digital Talent Scholarship', year: '2025' },
  { name: 'Information Security Management System', issuer: 'Digital Talent Scholarship', year: '2025' },
  { name: 'Mindset Digital', issuer: 'Digital Talent Scholarship', year: '2025' },
];

export const content = {
  en: {
    lang: 'en',
    ui: {
      skip: 'Skip to content',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      switchLang: 'Switch language to Bahasa Indonesia',
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      downloadCv: 'Download CV',
      backToTop: 'Back to top',
      caseStudy: 'Case study',
      openCaseStudy: 'Open case study',
      close: 'Close',
      allRepos: 'All repositories',
      viewOn: 'View on',
      whatBuilt: 'What I built',
      localTime: 'Local time',
      copied: 'Copied',
      copyEmail: 'Copy email address',
    },
    nav: [
      { id: 'about', label: 'About' },
      { id: 'experience', label: 'Experience' },
      { id: 'work', label: 'Work' },
      { id: 'stack', label: 'Stack' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      eyebrow: 'Portfolio — 2026',
      availability: 'Open for select projects',
      nameFirst: 'Aidul',
      nameLast: 'Akbari',
      role: 'Software Engineer & Founder',
      intro:
        'I build web systems that run real operations — booking, campus elections, payments, flood reporting. Currently Head of Product & Technology at EV Lentera and founder of Shift Digital Indonesia.',
      explore: 'Explore work',
      figure: 'Fig. 01 — Barito Kuala, ID',
      figureTag: 'C.JWD.',
      captionShift: 'Founder — Shift Digital Indonesia',
      captionEv: 'Head of Product & Technology — EV Lentera',
      stats: [
        { value: '80+', label: 'Projects shipped' },
        { value: '3.91', label: 'GPA / 4.00' },
        { value: '5', label: 'Certifications' },
        { value: '4', label: 'Leadership roles' },
      ],
    },
    ticker: [
      'Software Engineer',
      'Founder — Shift Digital Indonesia',
      'Head of Product & Technology — EV Lentera',
      'Ex-Google Student Ambassador 2026',
      'Laravel × React × Next.js',
      'Anak Banua, building for the world',
    ],
    about: {
      index: '01',
      label: 'Profile',
      title: 'Engineer by craft, founder by necessity.',
      bio: [
        "I'm Aidul Akbari, a software engineer and founder from Barito Kuala, South Kalimantan. I turn messy operational problems into web systems people actually use — from pesantren LMS and boarding-house booking to campus e-voting and flood mitigation. 80+ projects shipped so far.",
        'I lead Shift Digital Indonesia, a software house helping local businesses and institutions ship digital products fast. I also head product and technology at EV Lentera, building an integrated electric vehicle service ecosystem. My focus: clean architecture, sharp interfaces, and delivery that ships.',
      ],
      facts: [
        { label: 'Based in', value: 'Barito Kuala, South Kalimantan' },
        { label: 'Focus', value: 'Full-stack web, product & technology' },
        { label: 'Languages', value: 'Indonesian, English, Javanese' },
        { label: 'Open to', value: 'Select collaborations & engineering roles' },
      ],
      educationLabel: 'Education',
      education: {
        degree: 'D3 Informatics Engineering',
        school: 'Politeknik Hasnur',
        period: 'Sep 2024 — Sep 2027 (Expected)',
        location: 'Barito Kuala, South Kalimantan',
        gpa: '3.91 / 4.00',
        coursesLabel: 'Relevant coursework',
        courses: ['Web Programming (A)', 'Advanced Web Programming (A)', 'Advanced Database Systems (A)'],
      },
      certsLabel: 'Certifications',
      certifications,
    },
    experience: {
      index: '02',
      label: 'Track record',
      title: 'Where I build.',
      description:
        'Product, engineering, and community roles — from a remote internship to founding a software house and leading technology for an EV ecosystem.',
      recognitionLabel: 'Recognition',
      achievements: [
        {
          year: '2025',
          title: '1st Place — National Graphic Design Competition',
          event: 'SLASH ICOM — BEM UPN Veteran Jakarta',
          description:
            'Won first place in a national graphic design competition, representing Politeknik Hasnur with a collaborative team.',
        },
        {
          year: '2025',
          title: 'Top 10 Finalist — Barito Kuala Regional Innovation',
          event: 'SIMBALA — Flood Mitigation Information System',
          description:
            'Built a civic-tech initiative with a 5-person team to help residents report flood risks quickly and accurately.',
        },
      ],
    },
    work: {
      index: '03',
      label: 'Selected work',
      title: 'Things I shipped.',
      description:
        'Real products for real users — booking, elections, civic tech, AI tools. 80+ projects shipped in total; six highlights below.',
      shipped: '80+ projects shipped',
      filters: { all: 'All', web: 'Web App', platform: 'Platform', civic: 'Civic Tech', ai: 'AI Product' },
      archiveLabel: 'Archive',
      archiveTitle: 'More things I shipped.',
      archiveNote: 'A slice of the 80+ delivered projects. The rest live on GitHub.',
      coverNote: 'Case study',
    },
    stack: {
      index: '04',
      label: 'Toolkit',
      title: 'Tools I reach for.',
      description:
        'A pragmatic stack for shipping full products: expressive frontends, dependable backends, and a product mindset to keep both pointed at the same goal.',
      groups: [
        {
          number: '01',
          label: 'Frontend',
          items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
        },
        {
          number: '02',
          label: 'Backend & Data',
          items: ['Laravel', 'PHP', 'Filament', 'Supabase', 'MySQL', 'Go', 'REST APIs'],
        },
        {
          number: '03',
          label: 'Product & Craft',
          items: ['Product Strategy', 'Agile / Scrum', 'Prompt Engineering', 'QA', 'Git', 'UI Motion'],
        },
      ],
      toolsLabel: 'tools',
    },
    contact: {
      index: '05',
      label: 'Contact',
      title: 'Have an idea worth building?',
      description: "Tell me what you're working on. I usually reply within a day.",
      form: {
        name: 'Your name',
        namePlaceholder: 'Jane Doe',
        email: 'Your email',
        emailPlaceholder: 'jane@example.com',
        message: 'Message',
        messagePlaceholder: 'Tell me about your project, role, or idea...',
        submit: 'Send via WhatsApp',
        note: 'Opens WhatsApp with your message pre-filled',
      },
      email: 'Email',
      whatsapp: 'WhatsApp',
      basedIn: 'Based in',
      location: 'Barito Kuala, South Kalimantan',
      timezone: 'WITA (UTC+8)',
    },
    footer: {
      note: 'Software engineer & founder — building from Barito Kuala for the world.',
      builtWith: 'Built with React · GSAP · Framer Motion',
      rights: 'All rights reserved.',
    },
  },

  id: {
    lang: 'id',
    ui: {
      skip: 'Lewati ke konten',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      switchLang: 'Ganti bahasa ke English',
      themeToDark: 'Ganti ke tema gelap',
      themeToLight: 'Ganti ke tema terang',
      downloadCv: 'Unduh CV',
      backToTop: 'Kembali ke atas',
      caseStudy: 'Studi kasus',
      openCaseStudy: 'Buka studi kasus',
      close: 'Tutup',
      allRepos: 'Semua repositori',
      viewOn: 'Lihat di',
      whatBuilt: 'Yang saya bangun',
      localTime: 'Waktu lokal',
      copied: 'Tersalin',
      copyEmail: 'Salin alamat email',
    },
    nav: [
      { id: 'about', label: 'Profil' },
      { id: 'experience', label: 'Pengalaman' },
      { id: 'work', label: 'Proyek' },
      { id: 'stack', label: 'Tools' },
      { id: 'contact', label: 'Kontak' },
    ],
    hero: {
      eyebrow: 'Portofolio — 2026',
      availability: 'Terbuka untuk proyek terpilih',
      nameFirst: 'Aidul',
      nameLast: 'Akbari',
      role: 'Software Engineer & Founder',
      intro:
        'Saya membangun sistem web yang dipakai operasional nyata — booking, pemilu kampus, pembayaran, laporan banjir. Saat ini Head of Product & Technology di EV Lentera dan founder Shift Digital Indonesia.',
      explore: 'Lihat proyek',
      figure: 'Fig. 01 — Barito Kuala, ID',
      figureTag: 'C.JWD.',
      captionShift: 'Founder — Shift Digital Indonesia',
      captionEv: 'Head of Product & Technology — EV Lentera',
      stats: [
        { value: '80+', label: 'Proyek selesai' },
        { value: '3.91', label: 'IPK / 4.00' },
        { value: '5', label: 'Sertifikasi' },
        { value: '4', label: 'Peran kepemimpinan' },
      ],
    },
    ticker: [
      'Software Engineer',
      'Founder — Shift Digital Indonesia',
      'Head of Product & Technology — EV Lentera',
      'Ex-Google Student Ambassador 2026',
      'Laravel × React × Next.js',
      'Anak Banua, membangun untuk dunia',
    ],
    about: {
      index: '01',
      label: 'Profil',
      title: 'Engineer karena keahlian, founder karena kebutuhan.',
      bio: [
        'Saya Aidul Akbari, software engineer dan founder asal Barito Kuala, Kalimantan Selatan. Saya mengubah masalah operasional yang berantakan menjadi sistem web yang benar-benar dipakai — dari LMS pesantren dan booking rumah kos sampai e-voting kampus dan mitigasi banjir. Sudah 80+ proyek selesai.',
        'Saya memimpin Shift Digital Indonesia, software house yang membantu bisnis dan institusi lokal merilis produk digital dengan cepat. Saya juga memimpin produk dan teknologi di EV Lentera, membangun ekosistem layanan kendaraan listrik terintegrasi. Fokus saya: arsitektur bersih, antarmuka tajam, dan delivery yang jalan.',
      ],
      facts: [
        { label: 'Domisili', value: 'Barito Kuala, Kalimantan Selatan' },
        { label: 'Fokus', value: 'Web full-stack, produk & teknologi' },
        { label: 'Bahasa', value: 'Indonesia, Inggris, Jawa' },
        { label: 'Terbuka untuk', value: 'Kolaborasi terpilih & peran engineering' },
      ],
      educationLabel: 'Pendidikan',
      education: {
        degree: 'D3 Teknik Informatika',
        school: 'Politeknik Hasnur',
        period: 'Sep 2024 — Sep 2027 (Perkiraan)',
        location: 'Barito Kuala, Kalimantan Selatan',
        gpa: '3.91 / 4.00',
        coursesLabel: 'Mata kuliah relevan',
        courses: ['Pemrograman Web (A)', 'Pemrograman Web Lanjut (A)', 'Sistem Basis Data Lanjut (A)'],
      },
      certsLabel: 'Sertifikasi',
      certifications,
    },
    experience: {
      index: '02',
      label: 'Rekam jejak',
      title: 'Tempat saya membangun.',
      description:
        'Peran produk, engineering, dan komunitas — dari magang remote sampai mendirikan software house dan memimpin teknologi di ekosistem EV.',
      recognitionLabel: 'Prestasi',
      achievements: [
        {
          year: '2025',
          title: 'Juara 1 — Lomba Desain Grafis Tingkat Nasional',
          event: 'SLASH ICOM — BEM UPN Veteran Jakarta',
          description:
            'Meraih juara 1 lomba desain grafis nasional, mewakili Politeknik Hasnur bersama tim kolaboratif.',
        },
        {
          year: '2025',
          title: 'Top 10 Finalis — Inovasi Daerah Barito Kuala',
          event: 'SIMBALA — Sistem Informasi Mitigasi Banjir',
          description:
            'Membangun inisiatif civic tech bersama tim 5 orang untuk membantu warga melaporkan risiko banjir dengan cepat dan akurat.',
        },
      ],
    },
    work: {
      index: '03',
      label: 'Proyek pilihan',
      title: 'Yang sudah saya bangun.',
      description:
        'Produk nyata untuk pengguna nyata — booking, pemilu, civic tech, tools AI. Total 80+ proyek selesai; enam sorotan di bawah.',
      shipped: '80+ proyek selesai',
      filters: { all: 'Semua', web: 'Aplikasi Web', platform: 'Platform', civic: 'Civic Tech', ai: 'Produk AI' },
      archiveLabel: 'Arsip',
      archiveTitle: 'Proyek lainnya.',
      archiveNote: 'Sebagian kecil dari 80+ proyek yang sudah dikirim. Sisanya ada di GitHub.',
      coverNote: 'Studi kasus',
    },
    stack: {
      index: '04',
      label: 'Toolkit',
      title: 'Perangkat yang saya pakai.',
      description:
        'Stack pragmatis untuk merilis produk utuh: frontend ekspresif, backend andal, dan cara berpikir produk agar keduanya menuju tujuan yang sama.',
      groups: [
        {
          number: '01',
          label: 'Frontend',
          items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'GSAP', 'Framer Motion'],
        },
        {
          number: '02',
          label: 'Backend & Data',
          items: ['Laravel', 'PHP', 'Filament', 'Supabase', 'MySQL', 'Go', 'REST APIs'],
        },
        {
          number: '03',
          label: 'Produk & Craft',
          items: ['Strategi Produk', 'Agile / Scrum', 'Prompt Engineering', 'QA', 'Git', 'UI Motion'],
        },
      ],
      toolsLabel: 'tools',
    },
    contact: {
      index: '05',
      label: 'Kontak',
      title: 'Punya ide yang layak dibangun?',
      description: 'Ceritakan yang sedang kamu kerjakan. Biasanya saya balas dalam sehari.',
      form: {
        name: 'Nama kamu',
        namePlaceholder: 'Nama lengkap',
        email: 'Email kamu',
        emailPlaceholder: 'nama@contoh.com',
        message: 'Pesan',
        messagePlaceholder: 'Ceritakan proyek, peran, atau idemu...',
        submit: 'Kirim via WhatsApp',
        note: 'Membuka WhatsApp dengan pesan yang sudah terisi',
      },
      email: 'Email',
      whatsapp: 'WhatsApp',
      basedIn: 'Domisili',
      location: 'Barito Kuala, Kalimantan Selatan',
      timezone: 'WITA (UTC+8)',
    },
    footer: {
      note: 'Software engineer & founder — membangun dari Barito Kuala untuk dunia.',
      builtWith: 'Dibangun dengan React · GSAP · Framer Motion',
      rights: 'Seluruh hak cipta dilindungi.',
    },
  },
};
