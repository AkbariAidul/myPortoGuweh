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
    portrait480: '/images/aidul-cutout-480.webp',
    portrait640: '/images/aidul-cutout-640.webp',
    portrait720: '/images/aidul-cutout-720.webp',
    shift: '/images/aidul-shift.webp',
    shift480: '/images/aidul-shift-480.webp',
    shift600: '/images/aidul-shift-600.webp',
    ev: '/images/aidul-ev.webp',
  },
  educationImage: '/images/polihasnur.webp',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AkbariAidul' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/aidul-akbari' },
    { label: 'Instagram', href: 'https://instagram.com/aidulakbari' },
    { label: 'Email', href: 'mailto:akbariaidul@gmail.com' },
  ],
};

export const projects = [
  {
    id: 'ev-lentera',
    number: '01',
    category: 'platform',
    year: '2026',
    title: 'EV Lentera',
    tech: ['Laravel 13', 'Next.js 16', 'TypeScript', 'Reverb', 'MySQL', 'Redis', 'Google Maps'],
    image: '/images/projects/ev-lentera.webp',
    links: [{ label: 'Website', href: 'https://evlentera.com/' }],
    text: {
      en: {
        subtitle: 'EV service on demand, straight to your door',
        description:
          'Home service platform for motor and electric bikes, connecting customers with vetted partners and mechanics.',
        longDescription:
          'EV Lentera brings motor and electric bike service to your doorstep in Banjarmasin. Customers book home service, partners and mechanics manage jobs through role-based dashboards, and realtime updates keep everyone in sync. There is also a community feed, news, training modules, and downloadable PDF certificates.',
        highlights: [
          'Multi-role flow for customers, partners, mechanics, and owners.',
          'Google OAuth and Sanctum auth with realtime order updates via Laravel Reverb.',
          'Google Maps routing and geocoding for home-service coverage.',
          'Community posts, news, training, fuzzy search, and PDF certificates.',
        ],
      },
      id: {
        subtitle: 'Servis EV panggilan, langsung ke rumah',
        description:
          'Platform home service untuk motor dan sepeda listrik yang nyambungin pelanggan ke mitra dan mekanik terverifikasi.',
        longDescription:
          'EV Lentera bawa servis motor dan sepeda listrik langsung ke rumah warga Banjarmasin. Pelanggan pesan layanan home service, mitra dan mekanik kelola order lewat dashboard berbasis role, dan update real time bikin semua sinkron. Ada juga feed komunitas, berita, modul pelatihan, sampai sertifikat PDF yang bisa diunduh.',
        highlights: [
          'Alur multi-role untuk pelanggan, mitra, mekanik, dan owner.',
          'Login Google OAuth dan Sanctum, update order real time lewat Laravel Reverb.',
          'Routing dan geocoding Google Maps buat area layanan panggilan.',
          'Feed komunitas, berita, pelatihan, fuzzy search, dan sertifikat PDF.',
        ],
      },
    },
  },
  {
    id: 'sid-karang-bunga',
    number: '02',
    category: 'civic',
    year: '2026',
    title: 'SID Karang Bunga',
    tech: ['Laravel 12', 'Vue 3', 'Inertia', 'Tailwind CSS', 'MySQL', 'Reverb'],
    image: '/images/projects/sid-karang-bunga.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Smart village, minus the paper chase',
        description:
          'Village information system for Karang Bunga: online letters, APBDes transparency, Bansos tracking, and a UMKM catalog.',
        longDescription:
          'Built as a final project for D3 Informatics Engineering, SID Karang Bunga digitizes how Desa Karang Bunga serves residents. Villagers request SKTM, SKCK, or SKU letters online and track status, while the village team verifies requests and auto-generates numbered PDFs. It also opens up APBDes budgets, Bansos distribution, news, galleries, and 20 RT worth of UMKM and Koperasi Merah Putih catalogs.',
        highlights: [
          'Online letter requests for SKTM, SKCK, and SKU with PDF generation and status tracking.',
          'APBDes income and spending transparency plus Bansos distribution tracking.',
          'UMKM mapping across 20 RT and a Koperasi Merah Putih catalog.',
          'Resident data for 1,800 people across 700 households, Excel import/export, and Spatie RBAC.',
        ],
      },
      id: {
        subtitle: 'Desa pintar, tanpa antre surat',
        description:
          'Sistem informasi desa Karang Bunga: surat online, transparansi APBDes, pelacakan Bansos, dan katalog UMKM.',
        longDescription:
          'Dibangun sebagai tugas akhir D3 Teknik Informatika, SID Karang Bunga mendigitalkan layanan Desa Karang Bunga. Warga ajukan surat SKTM, SKCK, atau SKU secara online dan pantau statusnya, sementara perangkat desa verifikasi permohonan dan generate PDF bernomor otomatis. Sistem ini juga buka data APBDes, penyaluran Bansos, berita, galeri, sampai katalog UMKM dan Koperasi Merah Putih di 20 RT.',
        highlights: [
          'Pengajuan surat SKTM, SKCK, dan SKU online dengan PDF otomatis dan tracking status.',
          'Transparansi pendapatan dan belanja APBDes serta pelacakan penyaluran Bansos.',
          'Pemetaan UMKM di 20 RT dan katalog Koperasi Merah Putih.',
          'Data kependudukan 1.800 jiwa dan 700 KK, import/export Excel, serta RBAC Spatie.',
        ],
      },
    },
  },
  {
    id: 'sim-pkl',
    number: '03',
    category: 'platform',
    year: '2026',
    title: 'SIM PKL',
    tech: ['Laravel 11', 'Blade', 'Tailwind CSS', 'MySQL', 'Spatie', 'DomPDF'],
    image: '/images/projects/sim-pkl.webp',
    links: [],
    text: {
      en: {
        subtitle: 'E-PKL SMKN 1 Marabahan · six-month flow',
        description:
          'Web system that keeps a six-month internship program organized, from plotting to final report.',
        longDescription:
          'SIM PKL digitizes the whole PKL journey for SMKN 1 Marabahan: preparation, industry plotting, daily attendance and journals, chapter-by-chapter report guidance, three monitoring visits, and evaluation. Five roles keep every party on track, while automatic reminders and account locks push students to finish pending work.',
        highlights: [
          'Five RBAC roles: super admin, department admin, advisor teacher, industry mentor, and student.',
          'Server-timestamped attendance and daily journals validated by industry mentors.',
          'Chapter-by-chapter report upload with sequential ACC or revision gating.',
          'Automatic reminders, auto-lock for incomplete activity, unlock requests, and official reports.',
        ],
      },
      id: {
        subtitle: 'E-PKL SMKN 1 Marabahan · alur enam bulan',
        description:
          'Sistem web yang bikin program PKL enam bulan rapi, dari plotting sampai laporan akhir.',
        longDescription:
          'SIM PKL mendigitalkan seluruh alur PKL buat SMKN 1 Marabahan: persiapan, plotting tempat magang, presensi dan jurnal harian, bimbingan laporan per bab, monitoring tiga kali, sampai evaluasi. Lima role bikin semua pihak tahu tugasnya, sementara reminder otomatis dan auto-lock dorong siswa menuntaskan yang belum selesai.',
        highlights: [
          'Lima role RBAC: super admin, admin jurusan, guru pembimbing, instruktur PKL, dan siswa.',
          'Presensi dan jurnal harian bertimestamp server yang divalidasi instruktur.',
          'Upload laporan per bab dengan ACC atau revisi berurutan.',
          'Reminder otomatis, auto-lock aktivitas belum lengkap, permohonan buka kunci, dan laporan resmi.',
        ],
      },
    },
  },
  {
    id: 'masboy-pos',
    number: '04',
    category: 'web',
    year: '2026',
    title: 'MasBoy POS',
    tech: ['Laravel 13', 'Livewire 4', 'Tailwind CSS 4', 'MySQL', 'Spatie', 'DomPDF'],
    image: '/images/projects/masboy-pos.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Kasir and order manager for Lalapan Mas Boy',
        description:
          'POS for Warung Makan Lalapan Mas Boy: cashier orders, payments, stock alerts, and sales reports.',
        longDescription:
          'MasBoy POS helps a Banjarmasin lalapan warung run both front counter and back office. Cashiers process orders, calculate change, and track order timers, while owners manage menu, ingredients, cashier accounts, and transactions. Stock updates happen in real time with low-stock alerts, and reports export to Excel or PDF.',
        highlights: [
          'Owner dashboard with daily and monthly revenue, queue summary, and critical ingredient alerts.',
          'Cashier flow for orders, payments, change calculation, and printable receipts.',
          'Menu, category, ingredient stock, and cashier account management with low-stock notifications.',
          'Sales history with Excel and PDF report exports.',
        ],
      },
      id: {
        subtitle: 'Kasir dan manajemen pesanan Lalapan Mas Boy',
        description:
          'POS buat Warung Makan Lalapan Mas Boy: pesanan kasir, pembayaran, stok, dan laporan penjualan.',
        longDescription:
          'MasBoy POS bantu warung lalapan di Banjarmasin jalanin kasir dan back office sekaligus. Kasir proses pesanan, hitung kembalian, dan pantau timer status order, sementara owner kelola menu, bahan baku, akun kasir, dan riwayat transaksi. Stok terupdate real time dengan peringatan bahan kritis, dan laporan bisa diekspor ke Excel atau PDF.',
        highlights: [
          'Dashboard owner dengan pendapatan harian dan bulanan, ringkasan antrean, dan peringatan bahan kritis.',
          'Alur kasir untuk pesanan, pembayaran, hitung kembalian, dan struk cetak.',
          'Kelola menu, kategori, stok bahan, dan akun kasir dengan notifikasi stok menipis.',
          'Riwayat transaksi dengan ekspor laporan Excel dan PDF.',
        ],
      },
    },
  },
  {
    id: 'mahad-ulumul-quran',
    number: '05',
    category: 'platform',
    year: '2026',
    title: "Ma'had Islam Ulumul Qur'an",
    tech: ['Laravel 11', 'Vue 3', 'Inertia', 'Tailwind CSS', 'MySQL', 'Reverb'],
    image: '/images/projects/mahad-ulumul-quran.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Public site, PPDB, CMS, and donations',
        description:
          "Management system for Ma'had Islam Ulumul Qur'an: public profile, online admissions, CMS, santri data, and donations.",
        longDescription:
          "A full information system for Ma'had Islam Ulumul Qur'an in Barito Kuala, bringing the public profile, admissions, records, and donations into one place. The public site shares programs, facilities, news, galleries, and testimonials, while PPDB runs online with applicant tracking. Admins manage santri and alumni data, donations, analytics, and visitor tracking from one dashboard. Donation and PPDB domains use Domain-Driven Design with policies and service layers.",
        highlights: [
          'Public pesantren website with profile, programs, facilities, news, gallery, and testimonials.',
          'Online PPDB admissions flow with applicant tracking.',
          'CMS for news, galleries, testimonials, and content updates.',
          'Santri and alumni data management, online donations, and visitor analytics.',
        ],
      },
      id: {
        subtitle: 'Website publik, PPDB, CMS, dan donasi',
        description:
          "Sistem informasi Ma'had Islam Ulumul Qur'an: profil publik, PPDB online, CMS, data santri, dan donasi.",
        longDescription:
          "Sistem informasi lengkap buat Ma'had Islam Ulumul Qur'an di Barito Kuala, menyatukan profil publik, PPDB, data santri, dan donasi dalam satu tempat. Website publik menampilkan profil, program, fasilitas, berita, galeri, dan testimoni, sementara PPDB jalan online dengan fitur tracking. Admin mengelola data santri dan alumni, donasi, analytics, sampai visitor tracking dari satu dashboard. Domain donasi dan PPDB pakai Domain-Driven Design dengan policy dan service layer.",
        highlights: [
          'Website publik pesantren dengan profil, program, fasilitas, berita, galeri, dan testimoni.',
          'Alur PPDB online dengan tracking pendaftar.',
          'CMS untuk berita, galeri, testimoni, dan update konten.',
          'Manajemen data santri dan alumni, donasi online, plus analitik pengunjung.',
        ],
      },
    },
  },
  {
    id: 'konek-pos',
    number: '06',
    category: 'platform',
    year: '2026',
    title: 'KONEK POS',
    tech: ['Expo', 'React Native', 'React 19', 'Vite', 'Node.js', 'MySQL'],
    image: '/images/projects/konek-pos.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Multi-outlet POS for Koperasi KONEK',
        description:
          'Offline-first cashier app plus an owner dashboard for multi-outlet stock, transactions, and reports.',
        longDescription:
          'KONEK POS splits work between two interfaces: an Expo and React Native mobile app for cashiers, and a Vite React web dashboard for owners and masters. Cashiers can keep selling offline with local SQLite, while the dashboard handles monitoring, products, inventory, branches, users, purchases, stock transfers, stock opname, and reports. A Node.js API ties everything to a MySQL/MariaDB database.',
        highlights: [
          'Offline-first cashier mobile app built with Expo, React Native, and expo-sqlite.',
          'Owner and master web dashboard for monitoring, products, inventory, branches, and users.',
          'Stock transfers, stock opname, purchases, suppliers, and customer management.',
          'Sales reports and analytics backed by a Node.js API and MySQL/MariaDB.',
        ],
      },
      id: {
        subtitle: 'POS multi-outlet buat Koperasi KONEK',
        description:
          'Aplikasi kasir offline-first plus dashboard owner buat stok, transaksi, dan laporan multi-outlet.',
        longDescription:
          'KONEK POS bagi kerja jadi dua antarmuka: aplikasi mobile Expo dan React Native buat kasir, serta dashboard web Vite React buat owner dan master. Kasir tetap bisa jualan saat internet mati berkat SQLite lokal, sementara dashboard pegang monitoring, produk, inventori, cabang, pengguna, pembelian, transfer stok, stock opname, dan laporan. API Node.js nyambungin semuanya ke database MySQL/MariaDB.',
        highlights: [
          'Aplikasi kasir mobile offline-first dengan Expo, React Native, dan expo-sqlite.',
          'Dashboard web owner dan master buat monitoring, produk, inventori, cabang, dan pengguna.',
          'Transfer stok, stock opname, pembelian, supplier, dan manajemen pelanggan.',
          'Laporan penjualan dan analitik lewat API Node.js dan MySQL/MariaDB.',
        ],
      },
    },
  },
  {
    id: 'iot-smart-farming',
    number: '07',
    category: 'iot',
    year: '2026',
    title: 'IoT Smart Farming',
    tech: ['Flutter', 'Riverpod', 'Firebase', 'MQTT', 'ESP32', 'DHT22'],
    image: '/images/projects/iot-smart-farming.webp',
    links: [],
    text: {
      en: {
        subtitle: 'Oyster mushroom monitoring for BUMDes Bina Bakti',
        description:
          'ESP32 and Flutter system that watches temperature, humidity, and waters oyster mushrooms automatically.',
        longDescription:
          'Built for BUMDes Bina Bakti in Desa Danda Jaya, this IoT setup keeps a mushroom kumbung stable without round-the-clock manual checks. An ESP32 with a DHT22 sensor reads temperature and humidity every 15 seconds, sends data over MQTT to Firebase Realtime Database, and triggers a relay plus water pump when temperature climbs above 30°C or humidity drops below 80%. The Flutter app shows live readings, pump status, automatic or manual mode, history charts, and report exports.',
        highlights: [
          'ESP32 and DHT22 firmware reading temperature and humidity every 15 seconds.',
          'Automatic watering via relay and pump when thresholds leave the ideal range.',
          'MQTT to Firebase Realtime Database pipeline with online status monitoring.',
          'Flutter and Riverpod app with live cards, mode toggle, manual pump control, history chart, and report export.',
        ],
      },
      id: {
        subtitle: 'Monitoring jamur tiram buat BUMDes Bina Bakti',
        description:
          'Sistem ESP32 dan Flutter yang memantau suhu, kelembaban, dan menyiram jamur tiram otomatis.',
        longDescription:
          'Dibangun buat BUMDes Bina Bakti di Desa Danda Jaya, sistem IoT ini menjaga kumbung jamur tetap stabil tanpa harus dicek manual terus-terusan. ESP32 dengan sensor DHT22 membaca suhu dan kelembaban tiap 15 detik, mengirim data lewat MQTT ke Firebase Realtime Database, lalu menyalakan relay dan pompa air saat suhu naik di atas 30°C atau kelembaban turun di bawah 80%. Aplikasi Flutter menampilkan data live, status pompa, mode otomatis atau manual, grafik riwayat, dan ekspor laporan.',
        highlights: [
          'Firmware ESP32 dan DHT22 membaca suhu dan kelembaban tiap 15 detik.',
          'Penyiraman otomatis lewat relay dan pompa saat kondisi keluar dari ambang ideal.',
          'Pipeline MQTT ke Firebase Realtime Database dengan status online.',
          'Aplikasi Flutter dan Riverpod dengan kartu live, toggle mode, kontrol pompa manual, grafik riwayat, dan ekspor laporan.',
        ],
      },
    },
  },
  {
    id: 'dana-usaha-hmti',
    number: '08',
    category: 'web',
    year: '2026',
    title: 'Dana Usaha HMTI',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Supabase', 'Tailwind CSS 4', 'WhatsApp API'],
    image: '/images/projects/dana-usaha-hmti.webp',
    links: [
      { label: 'Website', href: 'https://danus-in4days.vercel.app/' },
      { label: 'GitHub', href: 'https://github.com/AkbariAidul/dana-usaha-diesnatalis-hmti' },
    ],
    text: {
      en: {
        subtitle: 'In4Days XI · tenant, tickets, and merch',
        description:
          'Event commerce system for In4Days XI: tenant booths, tickets, merchandise pre-orders, combo packs, and QR check-in.',
        longDescription:
          'Dana Usaha HMTI runs the business side of In4Days XI in one place. Tenants register and pick booths, visitors buy tickets or merchandise pre-orders, and combo packages bundle both into a single payment. Proof uploads are verified from a PIN-gated dashboard, orders are checked in with QR scanning, and reports export to PDF and Excel. Fonnte WhatsApp notifications and Cloudflare Turnstile add updates and bot protection.',
        highlights: [
          'Public flows for tenant registration, ticket sales, merchandise pre-order, combo packages, and order tracking.',
          'Payment proof upload with admin verification, PDF receipts, and Excel reports.',
          'QR code generation and scanning for fast on-site check-in.',
          'PIN-gated dashboard per role with WhatsApp notifications via Fonnte and Cloudflare Turnstile.',
        ],
      },
      id: {
        subtitle: 'In4Days XI · tenant, tiket, dan merch',
        description:
          'Sistem event commerce In4Days XI: tenant, tiket, pre-order merch, paket combo, dan QR check-in.',
        longDescription:
          'Dana Usaha HMTI mengurus sisi bisnis In4Days XI dalam satu tempat. Tenant daftar dan pilih booth, pengunjung beli tiket atau pre-order merchandise, dan paket combo menggabungkan keduanya dalam satu pembayaran. Bukti bayar diverifikasi dari dashboard ber-PIN, pesanan di-check-in pakai scan QR, dan laporan diekspor ke PDF dan Excel. Notifikasi WhatsApp Fonnte dan Cloudflare Turnstile menambah update otomatis plus proteksi bot.',
        highlights: [
          'Alur publik untuk pendaftaran tenant, penjualan tiket, pre-order merch, paket combo, dan lacak pesanan.',
          'Upload bukti bayar dengan verifikasi admin, struk PDF, dan laporan Excel.',
          'Generate dan scan QR code buat check-in cepat di lokasi.',
          'Dashboard ber-PIN per role dengan notifikasi WhatsApp lewat Fonnte dan Cloudflare Turnstile.',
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
    link: 'https://shiftdigitalid.vercel.app',
    photo: shared.photos.shift,
    text: {
      en: {
        role: 'Founder & CEO',
        company: 'Shift Digital Indonesia',
        location: 'Barito Kuala, South Kalimantan',
        description:
          'Founder and CEO of a software house helping local businesses and institutions launch scalable digital products.',
        points: [
          'Lead integrated digital solutions for clients with product thinking and agile management.',
          'Run the end-to-end software development lifecycle, from discovery to delivery.',
          'Build a lean team culture around fast execution, quality, and measurable outcomes.',
        ],
        tags: ['Founder & CEO', 'Agile / Scrum', 'Client Delivery'],
      },
      id: {
        role: 'Founder & CEO',
        company: 'Shift Digital Indonesia',
        location: 'Barito Kuala, Kalimantan Selatan',
        description:
          'Founder dan CEO software house yang bantu bisnis dan institusi lokal rilis produk digital yang skalabel.',
        points: [
          'Memimpin solusi digital terintegrasi untuk klien pakai pendekatan produk dan manajemen agile.',
          'Mengelola siklus pengembangan software dari discovery sampai delivery.',
          'Membangun budaya tim ramping yang fokus ke eksekusi cepat, kualitas, dan hasil terukur.',
        ],
        tags: ['Founder & CEO', 'Agile / Scrum', 'Delivery Klien'],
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
    logo: '/images/logo-mahad.webp',
    text: {
      en: {
        school: "MAS Ulumul Qur'an",
        degree: 'Religious Studies',
        location: null,
        gpaLabel: null,
        gpa: null,
        description:
          'Three years of religious studies that sharpened how I think, read, and work with people, long before I wrote my first line of production code.',
        points: [
          "Frequently won 1st, 2nd, and 3rd place in English Speech at Gebyar Ma'had Islam Ulumul Qur'an.",
        ],
      },
      id: {
        school: "MAS Ulumul Qur'an",
        degree: 'Keagamaan Islam',
        location: null,
        gpaLabel: null,
        gpa: null,
        description:
          'Tiga tahun belajar ilmu keagamaan yang melatih cara berpikir, membaca, dan kerja bareng orang, jauh sebelum nulis kode produksi pertama.',
        points: [
          "Sering juara 1, 2, dan 3 Pidato Bahasa Inggris di Gebyar Ma'had Islam Ulumul Qur'an.",
        ],
      },
    },
  },
];

export { content } from './copy';
