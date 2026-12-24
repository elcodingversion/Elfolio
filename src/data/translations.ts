import type { Language } from '../context/LanguageContext';
import {
  CATEGORIES,
  CERTIFICATES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOFT_SKILLS,
  type CategoryMeta,
  type CertificateItem,
  type ExperienceItem,
  type ProjectItem,
} from './portfolio';

export const UI_COPY = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      projects: 'Projects',
      contact: 'Contact',
      sayHello: 'Say Hello',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      primaryAria: 'Primary navigation',
      mobileAria: 'Mobile navigation',
      langSwitchAria: 'Switch language',
    },
    hero: {
      edition: 'Edition',
      roles: [
        'creative web developer & ai builder',
        'laravel & php developer',
        'generative ai & vibe coder',
        'qa & quality control enthusiast',
      ],
      viewProjects: 'View Projects',
      aboutMe: 'About Me',
      dockAria: 'Quick section dock',
      jumpTo: 'Jump to',
      dock: {
        about: 'About',
        education: 'Education',
        skills: 'Skills',
        experience: 'Experience',
        contents: 'Contents',
        projects: 'Projects',
        contact: 'Contact',
      },
      tagline: PROFILE.tagline,
    },
    about: {
      heading: 'about me',
      portraitAlt: `Studio portrait of ${PROFILE.name}`,
      bioBeforeSchool: 'Fresh graduate from ',
      bioSchool: 'SMK Negeri 2 Purwakarta',
      bioAfterSchool: ' majoring in Software Engineering (RPL), focused on ',
      bioFocus: 'Full-Stack Web Development',
      bioAfterFocus: ' with Laravel, PHP, and TypeScript alongside ',
      bioAi: 'Generative AI integration',
      bioEnd: '.',
      bioRest: PROFILE.bioRest,
      finalGradeLabel: 'Final Grade:',
      quickStats: PROFILE.quickStats,
    },
    skills: {
      heading: 'skills & tools',
      subtitle:
        'Core technologies, Generative AI workflows, and quality control capabilities drawn directly from completed projects and certifications.',
      toolSingular: 'tool',
      toolPlural: 'tools',
      softSkillsHeading: 'Soft Skills & Working Style',
    },
    experience: {
      heading: 'experience & archive',
      subtitle:
        'Click any desktop folder to browse internship history, vocational education, achievements, and official certifications.',
      archiveTitleLine1: "Helma's",
      archiveTitleLine2: 'Archive',
      rolesLabel: 'Experience',
      rolesCount: '2 roles',
      educationLabel: 'Education',
      certificatesLabel: 'Certificates',
      certificatesCount: '3 awards',
      folderCounts: {
        experience: '2 items',
        education: 'SMKN 2',
        certificates: '3 awards',
        linkedin: 'Profile',
      },
      tabs: {
        experience: 'Experience',
        education: 'Education',
        certificates: 'Certificates',
      },
      contextMenu: {
        openWork: 'Open Work',
        education: 'Education',
        awards: 'Awards',
        contact: 'Contact',
      },
      finalGrade: 'Final Grade',
      educationLightboxCategory: 'Education & Activities',
      certificateLightboxCategory: 'Certificate & Award',
      hint: 'Switch folders above to view Experience, Education & Certificates',
      verifiedCount: 'verified certificates',
      featuredCredentials: 'Featured Credentials',
    },
    toc: {
      marquee: [
        'web development',
        'ai & vibe coding',
        'final projects & training',
        'quality control & qa',
        'laravel & php',
        'typescript & google ai studio',
      ],
      heading: 'table of content',
      subtitle:
        'Four disciplines spanning 12 real projects — click any category to filter the works below.',
      projectsWord: 'projects',
      previewSuffix: 'preview',
    },
    projects: {
      heading: 'selected works',
      subtitle:
        'Every system, AI experiment, certification capstone, and QA audit from my portfolio. Select any card for a full-resolution preview.',
      filterAria: 'Filter projects by category',
      allTab: 'All',
      preview: 'Preview',
      role: 'Role:',
      live: 'Live',
      details: 'Details',
    },
    contact: {
      line1: "let's work",
      line2: 'together!',
      subtitle:
        "Available for junior web development roles, Laravel & AI projects, and QA collaborations. Feel free to reach out anytime — I'd love to hear from you.",
      sendEmail: 'Send Email',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
      github: 'GitHub',
      personalWebsite: 'Personal Website',
      copyrightStudio: 'Studio:',
    },
    lightbox: {
      closePreview: 'Close preview',
      previousImage: 'Previous image',
      nextImage: 'Next image',
      role: 'Role:',
      openLiveSite: 'Open Live Site',
    },
  },
  id: {
    nav: {
      about: 'Tentang',
      skills: 'Keahlian',
      experience: 'Pengalaman',
      projects: 'Proyek',
      contact: 'Kontak',
      sayHello: 'Sapa Saya',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      primaryAria: 'Navigasi utama',
      mobileAria: 'Navigasi mobile',
      langSwitchAria: 'Ganti bahasa',
    },
    hero: {
      edition: 'Edisi',
      roles: [
        'web developer kreatif & ai builder',
        'developer laravel & php',
        'eksplorer generative ai & vibe coding',
        'quality control & qa enthusiast',
      ],
      viewProjects: 'Lihat Proyek',
      aboutMe: 'Tentang Saya',
      dockAria: 'Pintasan bagian halaman',
      jumpTo: 'Lompat ke',
      dock: {
        about: 'Tentang',
        education: 'Pendidikan',
        skills: 'Keahlian',
        experience: 'Pengalaman',
        contents: 'Daftar Isi',
        projects: 'Proyek',
        contact: 'Kontak',
      },
      tagline:
        'Junior Web Developer · Lulusan Rekayasa Perangkat Lunak · Developer Laravel · Kreator Konten Digital',
    },
    about: {
      heading: 'tentang saya',
      portraitAlt: `Potret studio ${PROFILE.name}`,
      bioBeforeSchool: 'Lulusan baru dari ',
      bioSchool: 'SMK Negeri 2 Purwakarta',
      bioAfterSchool: ' jurusan Rekayasa Perangkat Lunak (RPL), berfokus pada ',
      bioFocus: 'Pengembangan Web Full-Stack',
      bioAfterFocus: ' dengan Laravel, PHP, dan TypeScript serta ',
      bioAi: 'integrasi Generative AI',
      bioEnd: '.',
      bioRest:
        'Berpengalaman membangun sistem web melalui magang, proyek klien, dan kompetisi vibe coding. Terbiasa dengan pemecahan masalah logis yang terstruktur, alur kerja yang rapi, serta pengujian Quality Control dan QA aplikasi secara menyeluruh.',
      finalGradeLabel: 'Nilai Akhir:',
      quickStats: [
        { value: '89.43', unit: '/ 100', label: 'Nilai Akhir RPL' },
        { value: '12', unit: '', label: 'Proyek Portofolio' },
        { value: '750+', unit: '', label: 'Klien di @artinpixelss' },
      ],
    },
    skills: {
      heading: 'keahlian & tools',
      subtitle:
        'Teknologi inti, alur kerja Generative AI, dan kemampuan quality control yang terbukti langsung melalui proyek dan sertifikasi.',
      toolSingular: 'tool',
      toolPlural: 'tools',
      softSkillsHeading: 'Soft Skill & Gaya Kerja',
    },
    experience: {
      heading: 'pengalaman & arsip',
      subtitle:
        'Klik folder desktop mana saja untuk melihat riwayat magang, pendidikan kejuruan, prestasi, dan sertifikasi resmi.',
      archiveTitleLine1: 'Arsip',
      archiveTitleLine2: 'Helma',
      rolesLabel: 'Pengalaman',
      rolesCount: '2 peran',
      educationLabel: 'Pendidikan',
      certificatesLabel: 'Sertifikat',
      certificatesCount: '3 penghargaan',
      folderCounts: {
        experience: '2 item',
        education: 'SMKN 2',
        certificates: '3 penghargaan',
        linkedin: 'Profil',
      },
      tabs: {
        experience: 'Pengalaman',
        education: 'Pendidikan',
        certificates: 'Sertifikat',
      },
      contextMenu: {
        openWork: 'Buka Kerja',
        education: 'Pendidikan',
        awards: 'Penghargaan',
        contact: 'Kontak',
      },
      finalGrade: 'Nilai Akhir',
      educationLightboxCategory: 'Pendidikan & Aktivitas',
      certificateLightboxCategory: 'Sertifikat & Penghargaan',
      hint: 'Ganti folder di atas untuk melihat Pengalaman, Pendidikan & Sertifikat',
      verifiedCount: 'sertifikat terverifikasi',
      featuredCredentials: 'Sertifikasi Unggulan',
    },
    toc: {
      marquee: [
        'pengembangan web',
        'ai & vibe coding',
        'proyek akhir & pelatihan',
        'quality control & qa',
        'laravel & php',
        'typescript & google ai studio',
      ],
      heading: 'daftar isi',
      subtitle:
        'Empat disiplin yang mencakup 12 proyek nyata — klik kategori mana saja untuk memfilter karya di bawah.',
      projectsWord: 'proyek',
      previewSuffix: 'pratinjau',
    },
    projects: {
      heading: 'karya pilihan',
      subtitle:
        'Seluruh sistem, eksperimen AI, proyek sertifikasi, dan audit QA dari portofolio saya. Pilih kartu untuk pratinjau resolusi penuh.',
      filterAria: 'Filter proyek berdasarkan kategori',
      allTab: 'Semua',
      preview: 'Pratinjau',
      role: 'Peran:',
      live: 'Live',
      details: 'Detail',
    },
    contact: {
      line1: 'mari bekerja',
      line2: 'sama!',
      subtitle:
        'Terbuka untuk posisi junior web developer, proyek Laravel & AI, serta kolaborasi QA. Jangan ragu untuk menghubungi saya kapan saja.',
      sendEmail: 'Kirim Email',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      copyEmail: 'Salin Email',
      emailCopied: 'Email Disalin',
      github: 'GitHub',
      personalWebsite: 'Website Pribadi',
      copyrightStudio: 'Studio:',
    },
    lightbox: {
      closePreview: 'Tutup pratinjau',
      previousImage: 'Gambar sebelumnya',
      nextImage: 'Gambar berikutnya',
      role: 'Peran:',
      openLiveSite: 'Buka Situs Live',
    },
  },
} as const;

const EDUCATION_ID = {
  major: 'Rekayasa Perangkat Lunak (RPL)',
  achievements: [
    {
      title: 'Predikat Kompeten (89 / 100)',
      detail: 'Ujian Kompetensi Keahlian (UKK) bidang Rekayasa Perangkat Lunak, 2026.',
    },
    {
      title: 'Sertifikasi Laravel Web Programmer',
      detail: 'Tersertifikasi oleh Telkom Indonesia melalui program Telkom DigiUp 2025.',
    },
    {
      title: 'Pemateri & Wakil Ketua Divisi Pemrograman',
      detail: 'Mentor aktif dan pemimpin divisi di ekstrakurikuler X-TIK.',
    },
    {
      title: 'Ketua Divisi & Anggota',
      detail: 'Majelis Perwakilan Kelas (MPK) SMK Negeri 2 Purwakarta.',
    },
  ],
  photoLabels: [
    'SMKN 2 Purwakarta — Angkatan Rekayasa Perangkat Lunak',
    'Dokumentasi Uji Kompetensi & Organisasi Sekolah',
    'Foto Bersama Organisasi & Ekstrakurikuler',
  ],
};

const SKILL_GROUPS_ID: Record<string, { title: string; notes: Record<string, string> }> = {
  languages: {
    title: 'Bahasa & Framework',
    notes: {
      php: 'Backend',
      laravel: 'Full-Stack',
      typescript: 'Frontend & AI',
      javascript: 'UI Interaktif',
      mysql: 'Basis Data',
      htmlcss: 'Standar Web',
    },
  },
  'ai-tools': {
    title: 'Tools AI & Developer',
    notes: {
      aistudio: 'Vibe Coding',
      genai: 'Prompt Engineering',
      git: 'Kontrol Versi',
      github: 'Kolaborasi',
      flow: 'AI Kreatif',
      claude: 'Alur Kerja AI',
      canva: 'Desain Visual',
    },
  },
  admin: {
    title: 'Software & Administrasi',
    notes: {
      office: 'Word, Excel, PPT',
    },
  },
};

const SOFT_SKILLS_ID = [
  {
    title: 'Komunikasi',
    description:
      'Kolaborasi yang jelas dengan klien, rekan tim, serta layanan pelanggan untuk lebih dari 750 pembeli karya digital.',
  },
  {
    title: 'Pemecahan Masalah & Analisis Logika',
    description:
      'Menerjemahkan kebutuhan fungsional dan kasus tepi menjadi alur web yang bersih dan mudah dirawat.',
  },
  {
    title: 'Quality Control (QC) & Pelacakan Bug',
    description:
      'Pengujian manual yang sistematis, klasifikasi tingkat keparahan, dan dokumentasi bug terstruktur sebelum rilis.',
  },
  {
    title: 'Kepemimpinan, Tim & Manajemen Waktu',
    description:
      'Memimpin sesi pemrograman di X-TIK, tugas divisi MPK, serta pengelolaan jadwal pengerjaan mandiri.',
  },
];

const EXPERIENCES_ID: Record<
  string,
  Pick<ExperienceItem, 'role' | 'organization' | 'period' | 'detail' | 'highlights'>
> = {
  pst: {
    role: 'Web Developer (Magang)',
    organization: 'PT Pratama Solusi Teknologi',
    period: '2025',
    detail:
      'Menyelesaikan magang selama lima bulan dengan fokus pada pengembangan sistem web full-stack. Membangun TaskMate, aplikasi manajemen tugas siswa menggunakan Laravel, Bootstrap, JavaScript, dan MySQL. Juga bertanggung jawab atas pengujian Quality Control (QC) agar setiap fitur berjalan lancar, responsif, dan bebas bug sebelum rilis.',
    highlights: [
      'Pengembangan full-stack TaskMate (Laravel, Bootstrap, JavaScript, MySQL)',
      'Quality Control menyeluruh & verifikasi responsivitas tampilan',
      'Sertifikat resmi Prakerin dengan predikat Baik',
    ],
  },
  artinpixelss: {
    role: 'Pendiri & Creative Lead',
    organization: '@artinpixelss (Kreator AI & Digital Freelance)',
    period: '2025 – Sekarang',
    detail:
      'Mendirikan dan menjalankan studio seni digital berbasis AI secara mandiri, mengelola operasional harian, serta memberikan layanan pelanggan responsif kepada lebih dari 750 klien. Mengawasi seluruh alur administrasi—mulai dari pencatatan pesanan, rekap keuangan harian, hingga jadwal pengiriman—untuk menjaga kualitas dan kepuasan pelanggan.',
    highlights: [
      'Melayani 750+ klien dengan komunikasi profesional',
      'Pencatatan pesanan harian, rekap keuangan & jadwal pengiriman',
      'Arahan seni digital berbasis AI & konsistensi kualitas',
    ],
  },
};

const CERTIFICATES_ID: Record<string, Pick<CertificateItem, 'title' | 'date' | 'note'>> = {
  'cert-vibe': {
    title: 'Juara Vibe Coding — Google Event 2026',
    date: 'Mei 2026',
    note: 'Sertifikat Penyelesaian sebagai Peserta #JuaraVibeCoding',
  },
  'cert-telkom': {
    title: 'Laravel Web Programmer',
    date: '22 Desember 2025',
    note: 'Nilai Program Sertifikasi: Tersertifikasi (Certified)',
  },
  'cert-pst': {
    title: 'Magang Web Developer (Prakerin)',
    date: '14 Juli – 3 November 2025',
    note: 'Menyelesaikan periode resmi Prakerin 4 bulan dengan hasil: Baik',
  },
};

const CATEGORIES_ID: Record<string, Pick<CategoryMeta, 'title' | 'shortTitle' | 'description'>> = {
  'web-dev': {
    title: 'Pengembangan Web',
    shortTitle: 'Web Dev',
    description: 'Aplikasi web full-stack magang & klien dengan Laravel, PHP & MySQL.',
  },
  'ai-vibe': {
    title: 'AI & Vibe Coding',
    shortTitle: 'AI & Vibe',
    description: 'Aplikasi Generative AI yang dibangun dengan TypeScript & Google AI Studio.',
  },
  'final-training': {
    title: 'Proyek Akhir & Pelatihan',
    shortTitle: 'Akhir & Pelatihan',
    description: 'Ujian kompetensi, proyek sertifikasi, dan pengembangan front-end web.',
  },
  'qa-testing': {
    title: 'Quality Control & QA',
    shortTitle: 'QC & QA',
    description: 'Pengujian fungsional, laporan bug, dan dokumentasi panduan pengguna.',
  },
};

const PROJECTS_ID: Record<
  string,
  {
    subtitle: string;
    role: string;
    description: string;
    liveLabel?: string;
    imageLabels: string[];
  }
> = {
  taskmate: {
    subtitle: 'Aplikasi Web Manajemen Tugas Siswa',
    role: 'Full-Stack Developer (Magang, PT Pratama Solusi Teknologi)',
    description:
      'Membangun aplikasi web full-stack untuk mengelola tugas siswa, mempermudah pelacakan tugas terstruktur bagi guru dan siswa.',
    imageLabels: ['Halaman Utama & Ikhtisar Fitur'],
  },
  magenda: {
    subtitle: 'Sistem Manajemen Agenda Sekolah',
    role: 'Web Developer (Proyek Klien)',
    description:
      'Mengembangkan aplikasi web untuk mempermudah penjadwalan, pengelolaan, dan pengarsipan agenda kegiatan sekolah lintas divisi akademik maupun administrasi.',
    imageLabels: ['Dashboard Admin'],
  },
  'ra-ummunisa': {
    subtitle: 'Profil Sekolah & Portal Pendaftaran (PPDB)',
    role: 'Web Developer (Proyek Klien)',
    description:
      'Membangun platform informasi profil sekolah interaktif berbasis web untuk kebutuhan branding, detail institusi, dan penerimaan peserta didik baru (PPDB).',
    imageLabels: ['Beranda & Banner Penerimaan Siswa'],
  },
  kasdua: {
    subtitle: 'Sistem Kasir Web Point of Sale (POS)',
    role: 'Web Developer (Proyek Klien)',
    description:
      'Mengembangkan sistem Point of Sale (POS) untuk transaksi kasir, manajemen stok barang, dan laporan penjualan harian.',
    imageLabels: ['Dashboard POS & Ringkasan Penjualan'],
  },
  tukangku: {
    subtitle: 'Aplikasi AI Jasa Tukang & Perbaikan Rumah',
    role: 'AI Web Developer (Vibe Coding)',
    description:
      'Membangun aplikasi layanan tukang dan perbaikan rumah menggunakan vibe coding dan prompt engineering di Google AI Studio, meraih sertifikasi Juara Vibe Coding Google 2026.',
    liveLabel: 'Kunjungi TukangKu',
    imageLabels: ['Landing Aplikasi & Demo Diagnosa Cerdas'],
  },
  vibejudge: {
    subtitle: 'AI Analisis Hubungan',
    role: 'AI Web Developer (Vibe Coding)',
    description:
      'Mengembangkan aplikasi penganalisis hubungan berbasis AI dengan prompt engineering di Google AI Studio untuk ajang Juara Vibe Coding Google 2026.',
    imageLabels: ['Layar Utama VibeJudge AI'],
  },
  'litera-pustaka': {
    subtitle: 'Sistem Perpustakaan Digital Sekolah',
    role: 'Full-Stack Developer (Ujian Akhir UKK)',
    description:
      'Membangun aplikasi manajemen perpustakaan digital interaktif untuk SMK Negeri 2 Purwakarta, dinilai Kompeten dengan skor 89 / 100.',
    imageLabels: ['Halaman Utama & Katalog Perpustakaan'],
  },
  'thrift-in': {
    subtitle: 'Platform E-Commerce Thrift Shop Terkurasi',
    role: 'Web Developer (Telkom DigiUp 2025)',
    description:
      'Mengembangkan platform e-commerce thrift shop dengan fitur pencarian, filter kategori, dan kurasi produk sebagai proyek akhir sertifikasi Telkom DigiUp 2025.',
    imageLabels: ['Etalase & Katalog Produk'],
  },
  'kusuma-food': {
    subtitle: 'Demo Company Profile Industri Kuliner',
    role: 'Web Developer',
    description:
      'Membangun demo company profile industri kuliner dengan tampilan antarmuka yang modern, dinamis, dan responsif.',
    liveLabel: 'Kunjungi Kusuma Food',
    imageLabels: ['Ikhtisar Company Profile'],
  },
  'wedding-invitation': {
    subtitle: 'Undangan Web Interaktif Dipa & Jihan',
    role: 'Front-End Developer',
    description:
      'Merancang undangan pernikahan digital interaktif dengan nuansa hangat, ceria, dan responsif lengkap dengan hitung mundur dan bagian cerita.',
    liveLabel: 'Buka Undangan Live',
    imageLabels: ['Tampilan Hitung Mundur & Cerita', 'Layar Sampul Pembuka'],
  },
  'ssa-smekda': {
    subtitle: 'Pengujian QA Fungsional & Dokumentasi Pengguna',
    role: 'Quality Control / Quality Assurance (QA)',
    description:
      'Melakukan pengujian fungsional sistem, mencatat laporan bug secara detail berdasarkan tingkat keparahan, serta menyusun materi presentasi PPT dan video panduan pengguna.',
    liveLabel: 'Kunjungi Frontend SSA',
    imageLabels: ['Antarmuka Dashboard Admin', 'Checklist QC & Laporan Keparahan'],
  },
  candaria: {
    subtitle: 'Pengujian QA Menyeluruh & Pelaporan Bug',
    role: 'Quality Control / Quality Assurance (QA)',
    description:
      'Menguji alur front-end dan backend dari ujung ke ujung lintas peran untuk menemukan cacat kritis, mayor, dan minor, lalu menyusun laporan pengujian terstruktur.',
    imageLabels: ['Antarmuka Web Candaria', 'Laporan Checklist QC (Juni 2026)'],
  },
};

export function getLocalizedEducation(lang: Language) {
  if (lang === 'en') return EDUCATION;
  return {
    ...EDUCATION,
    major: EDUCATION_ID.major,
    achievements: EDUCATION_ID.achievements,
    photos: EDUCATION.photos.map((photo, idx) => ({
      ...photo,
      label: EDUCATION_ID.photoLabels[idx] ?? photo.label,
    })),
  };
}

export function getLocalizedSkillGroups(lang: Language) {
  if (lang === 'en') return SKILL_GROUPS;
  return SKILL_GROUPS.map((group) => {
    const tr = SKILL_GROUPS_ID[group.id];
    if (!tr) return group;
    return {
      ...group,
      title: tr.title,
      items: group.items.map((item) => ({
        ...item,
        note: tr.notes[item.id] ?? item.note,
      })),
    };
  });
}

export function getLocalizedSoftSkills(lang: Language) {
  if (lang === 'en') return SOFT_SKILLS;
  return SOFT_SKILLS.map((skill, idx) => ({
    ...skill,
    title: SOFT_SKILLS_ID[idx]?.title ?? skill.title,
    description: SOFT_SKILLS_ID[idx]?.description ?? skill.description,
  }));
}

export function getLocalizedExperiences(lang: Language): ExperienceItem[] {
  if (lang === 'en') return EXPERIENCES;
  return EXPERIENCES.map((exp) => {
    const tr = EXPERIENCES_ID[exp.id];
    return tr ? { ...exp, ...tr } : exp;
  });
}

export function getLocalizedCertificates(lang: Language): CertificateItem[] {
  if (lang === 'en') return CERTIFICATES;
  return CERTIFICATES.map((cert) => {
    const tr = CERTIFICATES_ID[cert.id];
    return tr ? { ...cert, ...tr } : cert;
  });
}

export function getLocalizedCategories(lang: Language): CategoryMeta[] {
  if (lang === 'en') return CATEGORIES;
  return CATEGORIES.map((cat) => {
    const tr = CATEGORIES_ID[cat.id];
    return tr ? { ...cat, ...tr } : cat;
  });
}

export function getLocalizedProjects(lang: Language): ProjectItem[] {
  if (lang === 'en') return PROJECTS;
  return PROJECTS.map((project) => {
    const tr = PROJECTS_ID[project.id];
    if (!tr) return project;
    return {
      ...project,
      subtitle: tr.subtitle,
      role: tr.role,
      description: tr.description,
      liveLabel: tr.liveLabel ?? project.liveLabel,
      images: project.images.map((img, idx) => ({
        ...img,
        label: tr.imageLabels[idx] ?? img.label,
      })),
    };
  });
}
