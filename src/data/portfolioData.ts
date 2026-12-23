import profileImg from '../assets/profile.webp';
import breastCancerImg from '../assets/breast-cancer.webp';
import nabdLogoLight from '../assets/projects/nabd-logo-light.webp';
import renovaLogo from '../assets/projects/renova-logo.webp';
import terhalPreview from '../assets/projects/terhal-preview.webp';
import sakinaImg from '../assets/sakina.webp';
import wonderlandImg from '../assets/wonderland.webp';

import aiHackathonsImg from '../assets/certificates/ai-hackathons-excellence-2026.webp';
import creativaBootcampImg from '../assets/certificates/creativa-frontend-bootcamp-2026.jpg';
import genaiHackathonImg from '../assets/certificates/genai-open-agent-hackathon-2026.webp';
import itiCs50Img from '../assets/certificates/iti-cs50-2024.webp';
import ngiFlutterImg from '../assets/certificates/ngi-fl-001-flutter-internship.webp';

export const CV_FILE_NAME = 'Radwa-Sengr-CV.pdf';
export const CV_URL = `${import.meta.env.BASE_URL}${CV_FILE_NAME}`;

export const HERO_PORTRAIT = profileImg;

const baseCertUrl = (fileName: string) =>
  `${import.meta.env.BASE_URL}certificates/${fileName}`;

export interface PreviewDocument {
  id: string;
  title: string;
  heading: string;
  issuer: string;
  period?: string;
  duration?: string | null;
  type: 'pdf' | 'image';
  url: string;
  downloadName: string;
  previewImage: string | null;
  imageAlt: string;
  imageOrientation?: 'landscape' | 'portrait';
  refLabel?: string | null;
  summary?: string;
  signatories?: string | null;
  highlights?: string[];
  modules?: { name: string; hours: number }[];
  openLabel?: string;
  downloadLabel?: string;
}

export const PROFILE = {
  name: 'Radwa Usama Sengr',
  shortName: 'Radwa Sengr',
  title: 'Frontend Developer',
  stackSubtitle: 'React, Next.js & TypeScript',
  location: 'Damanhour, Beheira, Egypt',
  email: 'radwasengr44@gmail.com',
  phone: '+20 155 810 2601',
  linkedin: 'https://www.linkedin.com/in/radwasengr',
  github: 'https://github.com/RadwaSengr',
  portfolio: 'https://radwa-sengr.vercel.app',
  cvUpdated: 'Dec 20, 2026',
  highlights: [
    'BIS Undergraduate at BHI (Expected Sep 2027)',
    'Frontend Developer building modular role-based web systems (2026 – Present)',
    'Top 5 Finalist — National AI Hackathon (BreastCancerCare-AI)',
    'Team Lead — GenAI Open Agent Hackathon (Team ReNova)',
    'Full-stack TERHAL booking platform (Node.js, Express, SQLite, JWT)',
  ],
};

export const CV_DOCUMENT: PreviewDocument = {
  id: 'cv',
  title: 'Radwa Sengr — CV',
  heading: PROFILE.name,
  issuer: 'Frontend Developer — React, Next.js & TypeScript',
  period: `Updated ${PROFILE.cvUpdated}`,
  duration: '1 page PDF',
  type: 'pdf',
  url: CV_URL,
  downloadName: CV_FILE_NAME,
  previewImage: null,
  imageAlt: `Preview of ${PROFILE.name}'s CV`,
  summary:
    'Frontend Developer and Business Information Systems undergraduate (graduating Sep 2027) crafting fast, bilingual web systems in React, Next.js, TypeScript, and Node.js.',
  highlights: PROFILE.highlights,
  openLabel: 'Open Full PDF',
  downloadLabel: 'Download CV',
};

export interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Frontend Engineering',
    description:
      'Building fast, responsive, component-driven web applications in React, Next.js, TypeScript, and modern CSS (Tailwind CSS, Bootstrap, Vite).',
  },
  {
    number: '02',
    name: 'Bilingual & RTL Interfaces',
    description:
      'Engineering seamless Arabic/English experiences with true RTL/LTR layouts, crisp typography, and consistent usability across desktop and mobile.',
  },
  {
    number: '03',
    name: 'UI/UX & Prototyping',
    description:
      'Translating Figma designs into polished, interactive web and Flutter mobile screens with strong accessibility, hierarchy, and responsive polish.',
  },
  {
    number: '04',
    name: 'Full-Stack & API Integration',
    description:
      'Connecting interfaces to Node.js/Express REST APIs, SQLite schemas, JWT authentication, bcrypt security, and role-based operational workflows.',
  },
  {
    number: '05',
    name: 'Dashboards & Systems Analysis',
    description:
      'Designing BI dashboards for operational tracking and analytics, backed by structured ERD, DFD, and UML documentation.',
  },
];

export interface CertificateItem extends PreviewDocument {
  category: string;
  shortTitle: string;
  dateBadge: string;
  metaLine: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'ngi-flutter-internship',
    category: 'Internship',
    title: 'Flutter Development Internship Program',
    shortTitle: 'Flutter Development Internship',
    heading: 'Flutter Development Internship Program (30 hours)',
    issuer: 'NextGen Institute (NGI)',
    signatories:
      'Signed by Mahmoud Bayoumi (Program Director) & Mohamed Islam Anwar (General Manager)',
    period: 'Oct 1 – Nov 1, 2026',
    dateBadge: 'Oct 1 – Nov 1, 2026',
    duration: '30 hours',
    metaLine: 'Oct 1 – Nov 1, 2026 · 30 hours · ID: NGI-FL-001',
    refLabel: 'ID: NGI-FL-001',
    type: 'pdf',
    url: baseCertUrl('ngi-fl-001-flutter-internship.pdf'),
    downloadName: 'Radwa-Sengr-NGI-FL-001-Flutter-Internship.pdf',
    previewImage: ngiFlutterImg,
    imageOrientation: 'landscape',
    imageAlt:
      'NextGen Institute Certificate of Completion awarded to Radwa Usama Muhammed Sengr for the 30-hour Flutter Development Internship Program (ID: NGI-FL-001)',
    summary:
      'Completed 30 hours of practical Flutter development training covering UI/UX implementation, Dart fundamentals, and interactive mobile screen flows.',
  },
  {
    id: 'genai-open-agent-hackathon',
    category: 'Hackathon',
    title: 'GenAI Open Agent Hackathon 2026 (Team ReNova)',
    shortTitle: 'GenAI Open Agent Hackathon 2026',
    heading: 'Certificate of Participation — GenAI Open Agent Hackathon 2026',
    issuer: 'GENAI.WORKS',
    signatories: 'Signed by Steve Nouri, CEO & Janson Lim, VP',
    period: 'Oct 22 – 27, 2026',
    dateBadge: 'Oct 22 – 27, 2026',
    duration: null,
    metaLine: 'Oct 22 – 27, 2026 · Team ReNova',
    refLabel: 'File Ref: CERT-2026-8JSET',
    type: 'pdf',
    url: baseCertUrl('genai-open-agent-hackathon-2026.pdf'),
    downloadName: 'Radwa-Sengr-GenAI-Open-Agent-Hackathon-2026.pdf',
    previewImage: genaiHackathonImg,
    imageOrientation: 'landscape',
    imageAlt:
      'GENAI.WORKS Certificate of Participation awarded to Radwa Sengr (Team ReNova) for the GenAI Open Agent Hackathon, 22-27 October 2026',
    summary:
      'Participated in the GenAI Open Agent Hackathon in October 2026 with Team ReNova, exploring, experimenting, and building with AI through vibe coding.',
  },
  {
    id: 'creativa-frontend-bootcamp',
    category: 'Bootcamp',
    title: 'Front-end Bootcamp',
    shortTitle: 'Front-end Bootcamp',
    heading: 'Certificate of Attendance — Front-end Bootcamp (35 hours)',
    issuer: 'Creativa Hub Damanhour (ICEALEX · ITIDA · TIEC)',
    signatories:
      'Signed by Ahmed Bastawy (Creativa Damanhour, Operating Partner: ICEALEX)',
    period: 'Sep 15 – 20, 2026',
    dateBadge: 'Sep 15 – 20, 2026',
    duration: '35 hours',
    metaLine: 'Sep 15 – 20, 2026 · 35 hours · Ref: 0001',
    refLabel: 'Ref: 0001',
    type: 'image',
    url: creativaBootcampImg,
    previewImage: creativaBootcampImg,
    imageOrientation: 'landscape',
    downloadName: 'Radwa-Sengr-Creativa-Frontend-Bootcamp-2026.jpg',
    imageAlt:
      'Certificate of Attendance from Creativa Hub Damanhour awarded to Radwa Usama Muhammed Hosni Sengr for completing the 35-hour Front-end Bootcamp from September 15 to 20, 2026',
    summary:
      'Completed 35 hours of intensive front-end development training held at Creativa Hub Damanhour (supported by ITIDA, TIEC, and operating partner ICEALEX).',
  },
  {
    id: 'ai-hackathons-excellence',
    category: 'Award',
    title: 'Best Participant | AI Hackathons (Top 5 Teams)',
    shortTitle: 'AI Hackathons — Excellence Award',
    heading: 'Certificate of Excellence — Best Participant | AI Hackathons',
    issuer:
      'Instant Software Solutions · Orange Digital Center Egypt · Creativa Hub Damanhour · ITIDA · TIEC',
    signatories: null,
    period: 'Aug 16 – 20, 2026',
    dateBadge: 'Aug 16 – 20, 2026',
    duration: '40 hours',
    metaLine: 'Aug 16 – 20, 2026 · 40 hours · Top 5 Teams',
    refLabel: null,
    type: 'pdf',
    url: baseCertUrl('ai-hackathons-excellence-2026.pdf'),
    downloadName: 'Radwa-Sengr-AI-Hackathons-Excellence-2026.pdf',
    previewImage: aiHackathonsImg,
    imageOrientation: 'landscape',
    imageAlt:
      'Certificate of Excellence awarded to Radwa Sengr for Best Participant and Top 5 teams in the 40-hour AI Hackathons at Creativa Hub Damanhour',
    summary:
      'Recognized for outstanding performance, active involvement, and exceptional contribution as Best Participant in the 40-hour AI Hackathons (Top 5 Teams).',
  },
  {
    id: 'iti-cs50',
    category: 'Course',
    title: 'CS50x: Introduction to Computer Science',
    shortTitle: 'CS50x: Introduction to Computer Science',
    heading: 'CS50x: Introduction to Computer Science (162 hours)',
    issuer: 'Harvard University / ITI',
    signatories:
      'Signed by Dr. Heba Saleh, Chairman, Information Technology Institute',
    period: 'Jul 1 – Aug 16, 2024',
    dateBadge: 'Jul 1 – Aug 16, 2024',
    duration: '162 hours',
    metaLine: 'Jul 1 – Aug 16, 2024 · 162 hours · 8 Modules',
    refLabel: null,
    type: 'image',
    url: itiCs50Img,
    previewImage: itiCs50Img,
    imageOrientation: 'portrait',
    downloadName: 'Radwa-Sengr-ITI-CS50-2024.webp',
    imageAlt:
      'Information Technology Institute (ITI) portrait certificate confirming Radwa Usama Muhammed Sengr completed the 162-hour Introduction to Computer Science CS50 course from July 1 to August 16, 2024',
    modules: [
      { name: 'Introduction to Computer Science with Scratch', hours: 6 },
      { name: 'C Programming', hours: 36 },
      { name: 'SQL', hours: 6 },
      { name: 'Data Structures & Algorithms', hours: 24 },
      { name: 'Python', hours: 18 },
      { name: 'Web Technologies (HTML, CSS, JavaScript)', hours: 24 },
      { name: 'Freelancing', hours: 12 },
      { name: 'Project', hours: 36 },
    ],
    summary:
      'Completed 162 hours of foundational computer science coursework and project delivery at the Information Technology Institute (ITI).',
  },
];

export const CERTIFICATES_BY_ID: Record<string, CertificateItem> =
  Object.fromEntries(CERTIFICATES.map((cert) => [cert.id, cert]));

export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  label: string;
  tech: string[];
  summary: string;
  statusPill?: string;
  liveUrl?: string;
  githubUrl?: string;
  certificateId?: string;
  mediaType: 'nabd-emblem' | 'renova-emblem' | 'cover';
  image: string;
  imageAlt: string;
  accentGradient: string;
  accentHighlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'nabd-ai',
    title: 'Nabd AI — Clinic Management System',
    label: 'Graduation Project · 2026–2027',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    summary:
      "Split an oncology and women's-health clinic system into role-based views for clinicians, admins, and support staff, with BI dashboards for patient flow and RAG-assisted clinical guidance (branch RADWA-FRONTEND).",
    statusPill: 'In Progress',
    mediaType: 'nabd-emblem',
    image: nabdLogoLight,
    imageAlt:
      "Nabd AI emblem symbolizing oncology and women's-health clinic care",
    accentGradient:
      'linear-gradient(135deg, #2D0C20 0%, #170914 55%, #0F0A14 100%)',
    accentHighlights: [
      'Role-Based Views',
      'BI Patient Flow',
      'RAG Guidance',
    ],
  },
  {
    number: '02',
    id: 'terhal',
    title: 'TERHAL — Hotel & Tourism System',
    label: 'Full-Stack · Nov 2026',
    tech: ['Node.js', 'Express', 'SQLite', 'JWT'],
    summary:
      'Bilingual Arabic/English booking platform for hotels and guided tours with JWT & bcrypt roles, live EGP pricing, server-validated promo codes, QR e-vouchers, 48-hour auto-cancellation, admin revenue analytics, audit trail, and a 43-check test script.',
    liveUrl: 'https://terhal-hotel-and-tourism-system.vercel.app',
    githubUrl: 'https://github.com/RadwaSengr/TERHAL-Hotel-and-Tourism-System',
    mediaType: 'cover',
    image: terhalPreview,
    imageAlt:
      'TERHAL Hotel and Tourism Management System bilingual booking interface',
    accentGradient:
      'linear-gradient(135deg, #0D2030 0%, #0C131C 60%, #0C0C0C 100%)',
    accentHighlights: [
      'Live EGP Pricing',
      'QR E-Vouchers',
      '43-Check Test Script',
    ],
  },
  {
    number: '03',
    id: 'genai-renova',
    title: 'GenAI Open Agent Hackathon — Team ReNova',
    label: 'Team Lead · Oct 2026',
    tech: ['Team Lead', 'Frontend', 'UI/UX', 'Healthcare RAG'],
    summary:
      "Led team ReNova (22–27 October 2026): built the frontend of the team's healthcare RAG system, owned UI/UX, and worked the retrieval side for patient-care workflows.",
    certificateId: 'genai-open-agent-hackathon',
    mediaType: 'renova-emblem',
    image: renovaLogo,
    imageAlt:
      'Team ReNova pink logo with awareness ribbon forming the letter O',
    accentGradient:
      'linear-gradient(135deg, #101A34 0%, #1F1028 50%, #3A1024 100%)',
    accentHighlights: [
      'Healthcare RAG',
      'Team Lead',
      '22–27 Oct 2026',
    ],
  },
  {
    number: '04',
    id: 'wonderland',
    title: 'Wonder Land Restaurant',
    label: 'Web App · Sep – Dec 2026',
    tech: ['HTML', 'CSS', 'JavaScript', 'UML'],
    summary:
      'Restaurant site covering menu, gallery, cart and checkout, order tracking, table reservations, and a staff admin interface, documented with UML use-case, class, and sequence diagrams.',
    liveUrl: 'https://wonder-land-restaurant.vercel.app',
    githubUrl: 'https://github.com/RadwaSengr/wonder-land-restaurant',
    mediaType: 'cover',
    image: wonderlandImg,
    imageAlt: 'Wonder Land Restaurant web application interface preview',
    accentGradient:
      'linear-gradient(135deg, #2A190F 0%, #16100C 60%, #0C0C0C 100%)',
    accentHighlights: [
      'Menu & Reservations',
      'Order Tracking',
      'UML Documented',
    ],
  },
  {
    number: '05',
    id: 'sakina',
    title: 'SAKINA — Natural-Stone Storefront',
    label: 'E-Commerce · Sep 2026',
    tech: ['React', 'TypeScript', 'Vite', 'RTL/LTR'],
    summary:
      'Bilingual Arabic/English storefront with RTL layouts: collection and stone-detail pages, shopping bag, checkout, and owner order-management interface across desktop and mobile.',
    liveUrl: 'https://sakina-naturalstones.vercel.app',
    githubUrl: 'https://github.com/RadwaSengr/SAKINA-NaturalStones',
    mediaType: 'cover',
    image: sakinaImg,
    imageAlt: 'SAKINA natural-stone bilingual RTL e-commerce storefront preview',
    accentGradient:
      'linear-gradient(135deg, #1E1C19 0%, #12110F 60%, #0C0C0C 100%)',
    accentHighlights: [
      'True RTL / LTR',
      'Collection & Bag',
      'Order Management',
    ],
  },
  {
    number: '06',
    id: 'breast-cancer-care-ai',
    title: 'BreastCancerCare-AI',
    label: 'Top 5 Finalist · Aug 2026',
    tech: ['React', 'TypeScript', 'Vite', 'Express/tRPC'],
    summary:
      "Shipped the bilingual frontend behind the team's Top 5 finish in a national AI hackathon (ITIDA, TIEC, Orange Digital Center Egypt, Creativa Innovation Hubs & Instant Software Solutions).",
    liveUrl: 'https://breast-cancer-care-ai.vercel.app',
    githubUrl: 'https://github.com/RadwaSengr/breast-cancer-care-ai',
    certificateId: 'ai-hackathons-excellence',
    mediaType: 'cover',
    image: breastCancerImg,
    imageAlt: 'BreastCancerCare-AI bilingual web platform preview',
    accentGradient:
      'linear-gradient(135deg, #2D1224 0%, #180F1C 60%, #0C0C0C 100%)',
    accentHighlights: [
      'Top 5 National AI',
      'Bilingual AR / EN',
      'ITIDA · TIEC · ODC',
    ],
  },
];

export interface ExperienceItem {
  role: string;
  organization?: string;
  period: string;
  bullets: string[];
  certificateId?: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Frontend Developer',
    period: '2026 – Present',
    bullets: [
      'Moved operational tracking and financial workflows into one modular system with role-based views per team.',
      'Replaced error-prone spreadsheet entry with structured, validated web forms and searchable data tables.',
    ],
  },
  {
    role: 'Flutter Development Internship',
    organization: 'NextGen Institute',
    period: 'Oct – Nov 2026',
    bullets: [
      'Delivered a working four-screen food-delivery app in Flutter, designed in Figma (onboarding, login, home dashboard, item pages with add-to-cart).',
      'Owned UI/UX across all four screens in Dart and Flutter.',
    ],
    certificateId: 'ngi-flutter-internship',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Business Information Systems (BIS)',
  period: 'Sep 2024 – Sep 2027 (expected)',
  institution:
    'High Institute of Engineering and Technology (BHI), El Beheira, Egypt',
};

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Frontend',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Vite',
      'RTL & bilingual layouts',
    ],
  },
  {
    category: 'Backend & Data',
    skills: [
      'Node.js',
      'Express',
      'REST APIs',
      'SQLite',
      'JWT authentication',
      'SQL',
    ],
  },
  {
    category: 'Tools',
    skills: ['Power BI', 'Git', 'GitHub', 'npm', 'pnpm', 'Figma', 'VS Code'],
  },
  {
    category: 'Also',
    skills: [
      'Flutter',
      'Dart',
      'Python',
      'C/C++',
      'C#',
      'Java',
      'OOP',
      'Systems Analysis (ERD, DFD, UML)',
    ],
  },
  {
    category: 'Languages',
    skills: ['Arabic (native)', 'English (fluent)'],
  },
];

export interface MarqueeProjectTile {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  fit: 'cover' | 'contain';
  bg: string;
  alt: string;
}

export const MARQUEE_ROW_1: MarqueeProjectTile[] = [
  {
    id: 'terhal',
    title: 'TERHAL',
    subtitle: 'Full-Stack Booking',
    image: terhalPreview,
    fit: 'cover',
    bg: '#0E1721',
    alt: 'TERHAL Hotel & Tourism booking platform',
  },
  {
    id: 'nabd',
    title: 'Nabd AI',
    subtitle: 'Graduation Project',
    image: nabdLogoLight,
    fit: 'contain',
    bg: '#FFFFFF',
    alt: 'Nabd AI clinic management emblem',
  },
  {
    id: 'renova',
    title: 'Team ReNova',
    subtitle: 'GenAI Hackathon Lead',
    image: renovaLogo,
    fit: 'contain',
    bg: 'linear-gradient(135deg, #101A34 0%, #3A1024 100%)',
    alt: 'Team ReNova logo',
  },
  {
    id: 'wonderland',
    title: 'Wonder Land',
    subtitle: 'Restaurant & UML',
    image: wonderlandImg,
    fit: 'cover',
    bg: '#16110D',
    alt: 'Wonder Land Restaurant web app',
  },
  {
    id: 'sakina',
    title: 'SAKINA',
    subtitle: 'RTL Stone Storefront',
    image: sakinaImg,
    fit: 'cover',
    bg: '#171614',
    alt: 'SAKINA natural-stone e-commerce storefront',
  },
  {
    id: 'breast-cancer',
    title: 'BreastCancerCare-AI',
    subtitle: 'Top 5 National AI',
    image: breastCancerImg,
    fit: 'cover',
    bg: '#1C101B',
    alt: 'BreastCancerCare-AI bilingual web app',
  },
];

export interface MarqueeBadgeTile {
  label: string;
  sublabel: string;
  accent: string;
}

export const MARQUEE_ROW_2: MarqueeBadgeTile[] = [
  { label: 'React / Next.js', sublabel: 'TypeScript · Vite', accent: '#60A5FA' },
  { label: 'Bilingual RTL/LTR', sublabel: 'Arabic & English UI', accent: '#C084FC' },
  { label: 'JWT & Express APIs', sublabel: 'Node.js · SQLite', accent: '#34D399' },
  { label: 'Top 5 AI Hackathon', sublabel: 'ITIDA · TIEC · ODC', accent: '#F472B6' },
  { label: 'Team Lead · ReNova', sublabel: 'GenAI Open Agent', accent: '#FB923C' },
  { label: 'Flutter · Figma', sublabel: 'Mobile & Prototyping', accent: '#38BDF8' },
  { label: 'Power BI & UML', sublabel: 'ERD · DFD · Analytics', accent: '#A78BFA' },
  { label: 'BIS Class of 2027', sublabel: 'BHI · El Beheira', accent: '#D7E2EA' },
];
