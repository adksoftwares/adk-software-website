export interface SoftwareProject {
  id: string;
  title: string;
  category: 'POS & Retail' | 'SaaS & Booking' | 'Marketplace' | 'EdTech & AI' | 'GovTech & Enterprise';
  tagline: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  github?: string;
  featured?: boolean;
}

export const portfolioProjects: SoftwareProject[] = [
  {
    id: 'smartpos-lanka',
    title: 'ADK SmartPOS Lanka',
    category: 'POS & Retail',
    tagline: 'Mobile-first retail POS, batch inventory & thermal billing',
    description:
      'Complete multi-shop Point of Sale and retail management suite with barcode scanning, stock batch & expiry tracking, GRN purchasing, WhatsApp receipt sharing, and native Kotlin Android support.',
    highlights: [
      'Offline-first local checkout & sync',
      'Bluetooth / USB ESC/POS receipt printing',
      'Supplier purchase orders & inventory batches',
    ],
    tags: ['Next.js', 'Kotlin / Android', 'SQLite / Postgres', 'Thermal Print'],
    image: '/pos_banner.png',
    github: 'https://github.com/adksoftwares/POS-System',
    featured: true,
  },
  {
    id: 'queueflow-clinic',
    title: 'QueueFlow Clinic OS',
    category: 'SaaS & Booking',
    tagline: 'Multi-tenant clinic queue, lobby TV display & live patient alerts',
    description:
      'Hospital and clinic queue orchestration platform featuring one-click doctor token calling, voice-announced lobby TV screens, QR mobile waiting passes, and real-time room transfers.',
    highlights: [
      'Reception desk & multi-doctor token routing',
      'Real-time lobby TV screen & WebSocket sync',
      'Super Admin & multi-branch isolation',
    ],
    tags: ['React', 'Node.js', 'PostgreSQL', 'Socket.IO'],
    image: '/showcase/queueflow-clinic.png',
    github: 'https://github.com/adksoftwares',
    featured: true,
  },
  {
    id: 'lankabus-booking',
    title: 'LankaBus Express Booking',
    category: 'SaaS & Booking',
    tagline: 'Intercity bus seat selection, QR e-tickets & driver GPS app',
    description:
      'Multilingual Sri Lankan intercity bus reservation platform with live seat-map locking, instant PDF QR e-tickets, operator fleet portal, staff boarding verification, and Android driver GPS tracking.',
    highlights: [
      'Real-time concurrency-safe seat locking',
      'Multilingual UI (EN / TA / SI) with QR tickets',
      'Operator fleet & Android driver GPS module',
    ],
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Android GPS'],
    image: '/showcase/lankabus-booking.png',
    github: 'https://github.com/adksoftwares',
    featured: true,
  },
  {
    id: 'snapfind-ai',
    title: 'SnapFind AI Studio',
    category: 'EdTech & AI',
    tagline: 'Event photography delivery with neural face discovery',
    description:
      'Multi-tenant photography studio platform enabling direct full-resolution object storage delivery, PIN/selfie-protected guest galleries, and on-device 1024-D neural face matching.',
    highlights: [
      'Direct R2 streaming without server bottlenecks',
      'PIN & selfie-only privacy gallery controls',
      'Multi-tenant studio staff RBAC & Super Admin',
    ],
    tags: ['Next.js', 'PostgreSQL', 'Cloud R2', 'AI Face Mesh'],
    image: '/showcase/snapfind-ai.png',
    github: 'https://github.com/adksoftwares',
    featured: true,
  },
  {
    id: 'ary-services',
    title: 'ARY Services Marketplace',
    category: 'Marketplace',
    tagline: 'Four-app mobility, delivery & local technician platform',
    description:
      'Unified multi-app ecosystem connecting customers, service technicians, delivery riders, and super admins across Rides, Courier, Food, Mart, and verified home maintenance services.',
    highlights: [
      '4 specialized apps: Customer, Provider, Driver, Admin',
      'Trilingual interface (EN / SI / TA) with GPS areas',
      '6-digit PIN handoff & partner KYC workflows',
    ],
    tags: ['React Monorepo', 'Express API', 'Mobile Apps', 'Trilingual'],
    image: '/showcase/ary-services.png',
    github: 'https://github.com/adksoftwares',
    featured: true,
  },
  {
    id: 'eduhub-al',
    title: 'EduHub G.C.E. A/L',
    category: 'EdTech & AI',
    tagline: 'Trilingual A/L curriculum quizzes, past papers & Android app',
    description:
      'Comprehensive Sri Lankan Advanced Level Science and Maths learning platform spanning Biology, Chemistry, Physics, and Combined Maths with native Kotlin Android client and NIE terminology checks.',
    highlights: [
      'Native Kotlin Android + React Web dashboard',
      'Automated NIE curriculum compliance validation',
      'Tamil, Sinhala, and English study tracks',
    ],
    tags: ['Kotlin', 'React', 'TypeScript', 'Firebase'],
    image: '/showcase/eduhub-al.png',
    github: 'https://github.com/adksoftwares',
    featured: true,
  },
  {
    id: 'sl-lesson-planner',
    title: 'SL Curriculum Lesson Planner',
    category: 'EdTech & AI',
    tagline: 'AI lesson notes, presentation slides & question paper builder',
    description:
      'Multi-tenant educator workspace built for Sri Lankan school teachers to generate syllabus-aligned lesson plans, PowerPoint slide decks, and structured exam papers in Tamil, Sinhala, and English.',
    highlights: [
      'PostgreSQL + pgvector syllabus indexing',
      'Automated PPTX slide & PDF exam export',
      'School admin & teacher role workspaces',
    ],
    tags: ['Next.js', 'PostgreSQL', 'Drizzle ORM', 'pgvector'],
    image: '/showcase/sl-lesson-planner.png',
    github: 'https://github.com/adksoftwares',
  },
  {
    id: 'yoga-kalaiyagam',
    title: 'Sri Aishwaryam Yoga Portal',
    category: 'SaaS & Booking',
    tagline: 'Trilingual studio website, slot booking & student portal',
    description:
      'Official trilingual platform for a Batticaloa yoga institution featuring online session slot requests, membership enrollment, branch directories, student portal, and admin event management.',
    highlights: [
      'Tamil, English & Sinhala full UI support',
      'Branch slot booking & student portal',
      'Supabase Auth with Row Level Security',
    ],
    tags: ['HTML/CSS/JS', 'Supabase', 'PWA', 'Trilingual'],
    image: '/showcase/yoga-kalaiyagam.png',
    github: 'https://github.com/adksoftwares',
  },
  {
    id: 'anumathi-govtech',
    title: 'Anumathi — GovTech Suite',
    category: 'GovTech & Enterprise',
    tagline: 'Multi-stage municipal building approval workflow engine',
    description:
      'Digital governance platform built for Pradeshiya Sabha local councils to route building permit applications from Front Office through Technical Officer, Health (PHI), Secretary, and final sign-off.',
    highlights: [
      'Role-based multi-stage approval pipeline',
      'Audit logs & document inspection trail',
      'Automated stage status tracking',
    ],
    tags: ['GovTech', 'Workflow Engine', 'Web Application', 'RBAC'],
    image: '/pradeshiya_banner.png',
    github: 'https://github.com/adksoftwares',
  },
  {
    id: 'doa-fertilizer',
    title: 'DOA Fertilizer Management',
    category: 'GovTech & Enterprise',
    tagline: 'National-level distribution & spatial audit dashboard',
    description:
      'Administrative dashboard built to track agricultural fertilizer allocation, verify registered farmers with spatial audits, and monitor regional inventory distributions.',
    highlights: [
      'Spatial verification & distribution tracking',
      'Real-time regional anomaly alerts',
      'Role-secured administration portal',
    ],
    tags: ['Web Platform', 'Data Analytics', 'Security', 'Dashboard'],
    image: '/agri_banner.png',
    github: 'https://github.com/adksoftwares',
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    category: 'GovTech & Enterprise',
    tagline: 'Unified patient records, appointments, billing & pharmacy stock',
    description:
      'Integrated healthcare administration platform uniting outpatient scheduling, electronic patient records, clinic billing, and pharmacy inventory tracking.',
    highlights: [
      'Unified outpatient & doctor scheduling',
      'Billing & pharmacy inventory integration',
      'Real-time department status updates',
    ],
    tags: ['Healthcare', 'WebSockets', 'Database', 'UI/UX'],
    image: '/hospital_banner.png',
    github: 'https://github.com/adksoftwares',
  },
];

export const serviceOfferings = [
  {
    id: 'smart-pos',
    title: 'Smart POS & Retail Systems',
    description:
      'Offline-resilient point-of-sale software engineered for Android tablets, phones, and desktop counters with barcode scanning, thermal printing, and live stock batches.',
    deliverables: ['Sales & Thermal Receipt Engine', 'Batch, Expiry & GRN Inventory', 'Multi-Branch Sync & Reports'],
  },
  {
    id: 'android-apps',
    title: 'Native Android Development',
    description:
      'Fast, dependable Kotlin and Java Android applications designed for field staff, retail counters, driver GPS tracking, and customer services.',
    deliverables: ['Offline SQLite / Room Storage', 'Hardware & Printer Integrations', 'Google Play Release Readiness'],
  },
  {
    id: 'web-platforms',
    title: 'Full-Stack Web Applications',
    description:
      'Production Next.js, React, and PostgreSQL web systems built around real business workflows, booking pipelines, and multi-tenant SaaS requirements.',
    deliverables: ['Next.js & TypeScript Architecture', 'PostgreSQL & Role-Based Portals', 'Local Payment Gateway Integration'],
  },
  {
    id: 'business-automation',
    title: 'Workflow & Process Automation',
    description:
      'Custom internal portals that eliminate repetitive spreadsheets, WhatsApp order chaos, and manual multi-stage approvals.',
    deliverables: ['Multi-Stage Approval Pipelines', 'Automated PDF / Invoice Generation', 'WhatsApp & Email Notifications'],
  },
  {
    id: 'custom-software',
    title: 'Custom Enterprise Software',
    description:
      'Purpose-built software tailored to specific institutional rules in healthcare, logistics, education, agriculture, and municipal governance.',
    deliverables: ['Requirements & Data Modeling', 'Secure Audit Trails & RBAC', 'Long-Term Maintenance & SLA'],
  },
  {
    id: 'system-integration',
    title: 'Payments & API Integration',
    description:
      'End-to-end integration of Sri Lankan payment gateways (WebXPay, PayHere), cloud storage, authentication, and existing ERP/accounting endpoints.',
    deliverables: ['WebXPay / PayHere RSA Checkout', 'Webhook Verification & Ledgers', 'Legacy Database Migration'],
  },
];

export const processSteps = [
  { num: '01', name: 'Discover', desc: 'Map out actual business workflows, bottlenecks, hardware constraints, and regulatory requirements.' },
  { num: '02', name: 'Architect', desc: 'Design clean database schemas, API contracts, security boundaries, and realistic delivery milestones.' },
  { num: '03', name: 'Design', desc: 'Craft clear, uncluttered light-mode interfaces tailored for daily staff speed and customer trust.' },
  { num: '04', name: 'Engineer', desc: 'Build production TypeScript, Next.js, Kotlin, and PostgreSQL modules with strict validation.' },
  { num: '05', name: 'Verify', desc: 'Test payment signatures, concurrency edge cases, thermal hardware, and mobile responsiveness.' },
  { num: '06', name: 'Deploy & Support', desc: 'Launch to Vercel, cloud servers, or Play Store with documentation and ongoing improvements.' },
];

export const techGroups = [
  {
    category: 'Frontend & Web',
    summary: 'Responsive, server-rendered interfaces designed for clarity and speed.',
    items: ['Next.js (App Router)', 'React 19', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    category: 'Backend & APIs',
    summary: 'Validated, secure API endpoints, webhooks, and payment signing.',
    items: ['Node.js', 'Next.js Route Handlers', 'Express.js', 'Python', 'REST & WebSockets'],
  },
  {
    category: 'Mobile & Edge',
    summary: 'Native performance and offline persistence for real-world Sri Lankan networks.',
    items: ['Kotlin', 'Android SDK', 'SQLite / Room', 'ESC/POS Thermal Print', 'PWA'],
  },
  {
    category: 'Databases & Cloud',
    summary: 'Reliable relational storage, authentication, and global deployment.',
    items: ['PostgreSQL (Neon)', 'Drizzle ORM', 'Prisma', 'Vercel', 'AWS / Cloudflare R2'],
  },
];

export const faqsList = [
  {
    question: 'What types of software does ADK Software Solutions build?',
    answer:
      'We build SmartPOS retail and cafe billing systems, native Android applications, multi-tenant web SaaS platforms, booking portals, and custom business automation software.',
  },
  {
    question: 'Do you support Sri Lankan payment gateways like WebXPay and PayHere?',
    answer:
      'Yes. We implement complete server-side checkout encryption, callback signature verification, and database invoice reconciliation for WebXPay and PayHere.',
  },
  {
    question: 'Can SmartPOS Lanka work when internet connectivity drops?',
    answer:
      'Yes. Our POS solutions are engineered with offline-first local storage so billing, inventory deductions, and Bluetooth/USB thermal printing continue uninterrupted during network outages.',
  },
  {
    question: 'How do clients pay project milestones or software invoices?',
    answer:
      'Clients can sign in to the ADK Client Portal (/portal) or open an issued invoice link (/pay/INV-...) to review deliverables and pay securely via WebXPay.',
  },
  {
    question: 'Do you build both custom software and ready-to-deploy products?',
    answer:
      'Yes. Businesses can adopt existing platforms like SmartPOS Lanka or QueueFlow, or commission custom software tailored directly to their internal workflows.',
  },
  {
    question: 'How can I start a project or request a 7-day SmartPOS trial?',
    answer:
      'Submit your requirements through our Contact page or reach us directly on WhatsApp (+94 72 344 0137) or Calendly to schedule a technical discussion.',
  },
];
