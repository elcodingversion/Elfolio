export type ProjectCategoryId =
  | 'web-dev'
  | 'ai-vibe'
  | 'final-training'
  | 'qa-testing';

export interface ProjectImage {
  src: string;
  label: string;
  position?: string;
  zoom?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategoryId;
  role: string;
  stack: string[];
  description: string;
  highlight?: string;
  liveUrl?: string;
  liveLabel?: string;
  images: ProjectImage[];
}

export interface CategoryMeta {
  id: ProjectCategoryId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  count: number;
  swatchBg: string;
  swatchText: string;
  folderTint: string;
  thumbnail: string;
  thumbnailPosition?: string;
  thumbnailZoom?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  detail: string;
  highlights: string[];
  accentBg: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  note?: string;
  image: string;
}

export interface LightboxPayload {
  title: string;
  subtitle?: string;
  categoryLabel?: string;
  role?: string;
  description?: string;
  meta?: string[];
  images: ProjectImage[];
  liveUrl?: string;
  liveLabel?: string;
}

export const PROFILE = {
  name: 'Helma Liana Rezqika',
  firstName: 'Helma',
  year: '2026',
  location: 'Purwakarta, Indonesia',
  tagline: 'Junior Web Developer · Software Engineering Graduate · Laravel Developer · Digital Content Creator',
  bioLead:
    'Fresh graduate from SMK Negeri 2 Purwakarta majoring in Software Engineering (RPL), focused on Full-Stack Web Development with Laravel, PHP, and TypeScript alongside Generative AI integration.',
  bioRest:
    'Experienced in building web systems across internships, client commissions, and vibe coding competitions. Comfortable with structured logical problem-solving, organized workflows, and thorough application Quality Control and QA testing.',
  portraitStudio: '/assets/portfolio/portrait-studio.jpg',
  portraitCasual: '/assets/portfolio/portrait-casual.jpg',
  collageKeyboard: '/assets/portfolio/collage-keyboard.jpg',
  contact: {
    phoneDisplay: '+62-899-0820-612',
    whatsappUrl: 'https://wa.me/qr/LKR4QGIUNFXBD1',
    email: 'helmarezqika@gmail.com',
    websiteUrl: 'https://personal-web-helma.vercel.app/',
    websiteDisplay: 'personal-web-helma.vercel.app',
    githubUrl: 'https://github.com/elcodingversion',
    githubHandle: '@elcodingversion',
    linkedinUrl: 'https://www.linkedin.com/in/helma-liana-rezqika-065832291',
    linkedinDisplay: 'linkedin.com/in/helma-liana-rezqika-065832291',
    ventureHandle: '@artinpixelss',
  },
  quickStats: [
    { value: '89.43', unit: '/ 100', label: 'Final RPL Grade' },
    { value: '12', unit: '', label: 'Portfolio Projects' },
    { value: '750+', unit: '', label: 'Clients at @artinpixelss' },
  ],
};

export const EDUCATION = {
  school: 'SMK Negeri 2 Purwakarta',
  period: '2023 – 2026',
  major: 'Software Engineering (Rekayasa Perangkat Lunak)',
  finalGrade: '89.43 / 100',
  achievements: [
    {
      title: 'Competent Predicate (89 / 100)',
      detail: 'Vocational Competency Exam (UKK) in Software Engineering, 2026.',
    },
    {
      title: 'Laravel Web Programmer Certification',
      detail: 'Certified by Telkom Indonesia through the Telkom DigiUp 2025 program.',
    },
    {
      title: 'Speaker & Vice Chair of Programming Division',
      detail: 'Active mentor and division leader in the X-TIK extracurricular club.',
    },
    {
      title: 'Division Head & Member',
      detail: 'Student Representative Council (Majelis Perwakilan Kelas / MPK).',
    },
  ],
  photos: [
    {
      src: '/assets/portfolio/school-group.jpg',
      label: 'SMKN 2 Purwakarta — Software Engineering Cohort',
    },
    {
      src: '/assets/portfolio/school-cert.png',
      label: 'School Competency & Organization Documentation',
    },
    {
      src: '/assets/portfolio/org-group.jpg',
      label: 'Organization & Extracurricular Group Photo',
    },
  ],
};

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    accentBg: 'bg-[#D8EEFD]',
    items: [
      { id: 'php', name: 'PHP', note: 'Backend' },
      { id: 'laravel', name: 'Laravel', note: 'Full-Stack' },
      { id: 'typescript', name: 'TypeScript', note: 'Frontend & AI' },
      { id: 'javascript', name: 'JavaScript', note: 'Interactive UI' },
      { id: 'mysql', name: 'MySQL', note: 'Database' },
      { id: 'htmlcss', name: 'HTML / CSS', note: 'Web Standards' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI & Developer Tools',
    accentBg: 'bg-[#FBF099]',
    items: [
      { id: 'aistudio', name: 'Google AI Studio', note: 'Vibe Coding' },
      { id: 'genai', name: 'Generative AI', note: 'Prompt Engineering' },
      { id: 'git', name: 'Git', note: 'Version Control' },
      { id: 'github', name: 'GitHub', note: 'Collaboration' },
      { id: 'flow', name: 'Google Flow', note: 'Creative AI' },
      { id: 'claude', name: 'Claude', note: 'AI Workflow' },
      { id: 'canva', name: 'Canva', note: 'Visual Design' },
    ],
  },
  {
    id: 'admin',
    title: 'Software & Admin',
    accentBg: 'bg-[#E5DCFC]',
    items: [
      { id: 'office', name: 'Microsoft Office', note: 'Word, Excel, PPT' },
    ],
  },
];

export const SOFT_SKILLS = [
  {
    title: 'Communication',
    description: 'Clear collaboration across clients, teammates, and customer service for 750+ digital art buyers.',
    tint: 'bg-[#FBF099]',
  },
  {
    title: 'Problem Solving & Logic Analysis',
    description: 'Translating functional requirements and edge cases into clean, maintainable web workflows.',
    tint: 'bg-[#D8EEFD]',
  },
  {
    title: 'Quality Control (QC) & Bug Tracking',
    description: 'Systematic manual testing, severity classification, and structured bug documentation before release.',
    tint: 'bg-[#FBE4F4]',
  },
  {
    title: 'Leadership, Teamwork & Time Management',
    description: 'Leading programming sessions in X-TIK, MPK division duties, and solo delivery schedules.',
    tint: 'bg-[#E5DCFC]',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pst',
    role: 'Web Developer (Intern)',
    organization: 'PT Pratama Solusi Teknologi',
    period: '2025',
    detail:
      'Completed a five-month internship focused on full-stack web system development. Built TaskMate, a student assignment management application using Laravel, Bootstrap, JavaScript, and MySQL. Also responsible for Quality Control (QC) testing to ensure every feature functioned smoothly, stayed responsive, and remained bug-free before release.',
    highlights: [
      'Full-stack build of TaskMate (Laravel, Bootstrap, JavaScript, MySQL)',
      'End-to-end Quality Control & responsiveness verification',
      'Official Prakerin Certificate rated Good (Baik)',
    ],
    accentBg: 'bg-[#D8EEFD]',
  },
  {
    id: 'artinpixelss',
    role: 'Founder & Creative Lead',
    organization: '@artinpixelss (Freelance AI & Digital Creator)',
    period: '2025 – Present',
    detail:
      'Founded and operates an independent AI-based digital art studio, managing daily operations and providing responsive customer service to more than 750 clients. Oversees the full administrative workflow—from order tracking and daily financial recaps to delivery scheduling—to maintain consistent quality and customer satisfaction.',
    highlights: [
      'Served 750+ clients with professional communication',
      'Daily order logging, financial recaps & delivery schedules',
      'AI-powered digital art direction & quality consistency',
    ],
    accentBg: 'bg-[#FBF099]',
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-vibe',
    title: 'Juara Vibe Coding — Google Event 2026',
    issuer: 'Google Developer Groups',
    date: 'May 2026',
    credentialId: 'JVC2605-SR7X-Q745',
    note: 'Certificate of Completion as #JuaraVibeCoding Participant',
    image: '/assets/portfolio/cert-google-vibe.png',
  },
  {
    id: 'cert-telkom',
    title: 'Laravel Web Programmer',
    issuer: 'Telkom Indonesia — DigiUp 2025 (PT TPCC)',
    date: 'December 22, 2025',
    credentialId: 'D2500296',
    note: 'Certification Program Grade: Certified',
    image: '/assets/portfolio/cert-telkom-digiup.png',
  },
  {
    id: 'cert-pst',
    title: 'Web Developer Internship (Prakerin)',
    issuer: 'PT Pratama Solusi Teknologi, Purwakarta',
    date: 'July 14 – November 3, 2025',
    credentialId: 'PST-CERT/27.004/XI/2025',
    note: 'Completed 4-month official Prakerin period with result: Good (Baik)',
    image: '/assets/portfolio/cert-pst-intern.png',
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    description: 'Internship & client full-stack web apps built with Laravel, PHP & MySQL.',
    count: 4,
    swatchBg: 'bg-[#FBF099]',
    swatchText: 'text-[#1A1A1E]',
    folderTint: '#68B8F6',
    thumbnail: '/assets/portfolio/project-kasdua.png',
    thumbnailPosition: 'object-left-top',
  },
  {
    id: 'ai-vibe',
    number: '02',
    title: 'AI & Vibe Coding',
    shortTitle: 'AI & Vibe',
    description: 'Generative AI apps built with TypeScript & Google AI Studio.',
    count: 2,
    swatchBg: 'bg-[#CDE8FC]',
    swatchText: 'text-[#1A1A1E]',
    folderTint: '#8ECBF8',
    thumbnail: '/assets/portfolio/project-tukangku.png',
    thumbnailPosition: 'object-top',
  },
  {
    id: 'final-training',
    number: '03',
    title: 'Final Projects & Training',
    shortTitle: 'Final & Training',
    description: 'Vocational exam, certification capstone, and front-end web builds.',
    count: 4,
    swatchBg: 'bg-[#E5DCFC]',
    swatchText: 'text-[#1A1A1E]',
    folderTint: '#B79FF5',
    thumbnail: '/assets/portfolio/project-thriftin.png',
    thumbnailPosition: 'object-top',
  },
  {
    id: 'qa-testing',
    number: '04',
    title: 'Quality Control & QA',
    shortTitle: 'QC & QA',
    description: 'Functional testing, bug reporting, and user-guide documentation.',
    count: 2,
    swatchBg: 'bg-[#FBD6EA]',
    swatchText: 'text-[#1A1A1E]',
    folderTint: '#F2A3CE',
    thumbnail: '/assets/portfolio/project-ssa-app.png',
    thumbnailPosition: 'object-top',
  },
];

export const PROJECTS: ProjectItem[] = [
  // A. Web Development — Internship & Client
  {
    id: 'taskmate',
    index: '01',
    title: 'TaskMate',
    subtitle: 'Student Assignment Management Web App',
    category: 'web-dev',
    role: 'Full-Stack Developer (Intern, PT Pratama Solusi Teknologi)',
    stack: ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'Bootstrap'],
    description:
      'Built a full-stack web application for managing student assignments, streamlining structured task tracking for teachers and students.',
    images: [
      {
        src: '/assets/portfolio/project-taskmate.png',
        label: 'Landing & Feature Overview',
        position: 'object-top',
      },
    ],
  },
  {
    id: 'magenda',
    index: '02',
    title: 'Magenda',
    subtitle: 'School Agenda Management System',
    category: 'web-dev',
    role: 'Web Developer (Client Project)',
    stack: ['Laravel', 'PHP', 'MySQL'],
    description:
      'Developed a web application to simplify scheduling, managing, and archiving school activity agendas across academic and administrative divisions.',
    images: [
      {
        src: '/assets/portfolio/project-magenda.png',
        label: 'Admin Dashboard',
        position: 'object-top',
      },
    ],
  },
  {
    id: 'ra-ummunisa',
    index: '03',
    title: 'RA Ummunisa Jatiluhur',
    subtitle: 'School Company Profile & Admissions Portal',
    category: 'web-dev',
    role: 'Web Developer (Client Project)',
    stack: ['Native PHP', 'MySQL', 'CSS'],
    description:
      'Built an interactive web-based school profile information platform for branding, institutional details, and prospective student admissions (PPDB).',
    images: [
      {
        src: '/assets/portfolio/project-ra-ummunisa.png',
        label: 'Homepage & Admissions Banner',
        position: 'object-center',
        zoom: true,
      },
    ],
  },
  {
    id: 'kasdua',
    index: '04',
    title: 'KASDUA',
    subtitle: 'Web Point of Sale (POS) Cashier System',
    category: 'web-dev',
    role: 'Web Developer (Client Project)',
    stack: ['Native PHP', 'MySQL'],
    description:
      'Developed a Point of Sale (POS) system for cashier transactions, stock management, and daily sales reporting.',
    images: [
      {
        src: '/assets/portfolio/project-kasdua.png',
        label: 'POS Dashboard & Sales Summary',
        position: 'object-left-top',
      },
    ],
  },

  // B. AI & Vibe Coding
  {
    id: 'tukangku',
    index: '05',
    title: 'TukangKu',
    subtitle: 'AI Home Repair & Handyman Service App',
    category: 'ai-vibe',
    role: 'AI Web Developer (Vibe Coding)',
    stack: ['TypeScript', 'Google AI Studio'],
    description:
      'Built a handyman and home repair service application using vibe coding and prompt engineering in Google AI Studio, earning Juara Vibe Coding Google 2026 certification.',
    highlight: 'Juara Vibe Coding 2026',
    liveUrl: 'https://tukangku-296361050884.asia-southeast1.run.app/',
    liveLabel: 'Visit TukangKu',
    images: [
      {
        src: '/assets/portfolio/project-tukangku.png',
        label: 'Application Landing & Smart Diagnosis Demo',
        position: 'object-top',
      },
    ],
  },
  {
    id: 'vibejudge',
    index: '06',
    title: 'VibeJudge AI',
    subtitle: 'AI Relationship Analyzer',
    category: 'ai-vibe',
    role: 'AI Web Developer (Vibe Coding)',
    stack: ['TypeScript', 'Google AI Studio'],
    description:
      'Developed an AI-powered relationship analyzer utilizing thoughtful prompt engineering in Google AI Studio for the Juara Vibe Coding Google 2026 event.',
    highlight: 'Juara Vibe Coding 2026',
    images: [
      {
        src: '/assets/portfolio/project-vibejudge.png',
        label: 'VibeJudge AI Hero Screen',
        position: 'object-center',
      },
    ],
  },

  // C. Final Projects & Training
  {
    id: 'litera-pustaka',
    index: '07',
    title: 'Litera Pustaka',
    subtitle: 'Digital School Library System',
    category: 'final-training',
    role: 'Full-Stack Developer (UKK Final Exam)',
    stack: ['Laravel', 'PHP', 'MySQL'],
    description:
      'Built an interactive digital library management application for SMK Negeri 2 Purwakarta, assessed as Competent with a score of 89 / 100.',
    highlight: 'UKK Score 89/100',
    images: [
      {
        src: '/assets/portfolio/project-litera-pustaka.png',
        label: 'Full Library Landing & Catalog',
        position: 'object-top',
      },
    ],
  },
  {
    id: 'thrift-in',
    index: '08',
    title: 'Thrift-In App',
    subtitle: 'Curated Thrift Shop E-Commerce Platform',
    category: 'final-training',
    role: 'Web Developer (Telkom DigiUp 2025)',
    stack: ['Laravel', 'PHP', 'MySQL'],
    description:
      'Developed a thrift-shop e-commerce web platform featuring search, category filters, and product curation as the final project for the Telkom DigiUp 2025 certification.',
    highlight: 'Telkom DigiUp 2025',
    images: [
      {
        src: '/assets/portfolio/project-thriftin.png',
        label: 'Storefront & Product Catalog',
        position: 'object-top',
      },
    ],
  },
  {
    id: 'kusuma-food',
    index: '09',
    title: 'Kusuma Food',
    subtitle: 'Culinary Industry Company Profile Demo',
    category: 'final-training',
    role: 'Web Developer',
    stack: ['TypeScript', 'React JS'],
    description:
      'Built a culinary company profile demo featuring a modern, dynamic, and responsive interface.',
    liveUrl: 'https://kusuma-food.vercel.app/',
    liveLabel: 'Visit Kusuma Food',
    images: [
      {
        src: '/assets/portfolio/project-kusuma-food.png',
        label: 'Company Profile Overview',
        position: 'object-top',
      },
    ],
  },
  {
    id: 'wedding-invitation',
    index: '10',
    title: 'Digital Wedding Invitation',
    subtitle: 'Dipa & Jihan Interactive Web Invite',
    category: 'final-training',
    role: 'Front-End Developer',
    stack: ['TypeScript', 'HTML / CSS'],
    description:
      'Crafted an interactive digital wedding invitation platform with a warm, playful, and responsive design including countdown timing and story sections.',
    liveUrl: 'https://dipa-jihan-wedding-invitation.vercel.app/',
    liveLabel: 'Open Live Invite',
    images: [
      {
        src: '/assets/portfolio/project-wedding.png',
        label: 'Invitation Countdown & Story View',
        position: 'object-top',
      },
      {
        src: '/assets/portfolio/project-wedding-cover.png',
        label: 'Opening Cover Screen',
        position: 'object-center',
      },
    ],
  },

  // D. Quality Control & QA Testing
  {
    id: 'ssa-smekda',
    index: '11',
    title: 'SSA (Super School App) SMEKDA',
    subtitle: 'Functional QA Testing & User Documentation',
    category: 'qa-testing',
    role: 'Quality Control / Quality Assurance (QA)',
    stack: ['Laravel', 'Manual Testing', 'Documentation'],
    description:
      'Conducted functional system testing, tracked and logged detailed bug reports by severity, and produced PPT presentation materials and educational user-guide videos.',
    liveUrl: 'https://ssav2-frontend.vercel.app/',
    liveLabel: 'Visit SSA Frontend',
    images: [
      {
        src: '/assets/portfolio/project-ssa-app.png',
        label: 'Admin Dashboard Interface',
        position: 'object-top',
      },
      {
        src: '/assets/portfolio/project-ssa-qc.png',
        label: 'QC Checklist & Severity Reports',
        position: 'object-center',
      },
    ],
  },
  {
    id: 'candaria',
    index: '12',
    title: 'Candaria Web Kantin',
    subtitle: 'Full-Flow QA Testing & Bug Reporting',
    category: 'qa-testing',
    role: 'Quality Control / Quality Assurance (QA)',
    stack: ['Laravel', 'Bug Reporting'],
    description:
      'Tested front-end and backend workflows end-to-end across roles to uncover critical, major, and minor defects, then compiled structured testing reports.',
    images: [
      {
        src: '/assets/portfolio/project-candaria-app.png',
        label: 'Candaria Web Interface',
        position: 'object-top',
      },
      {
        src: '/assets/portfolio/project-candaria-qc.png',
        label: 'QC Checklist Report (June 2026)',
        position: 'object-center',
      },
    ],
  },
];
