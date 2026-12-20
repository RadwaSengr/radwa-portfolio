import aiHackathonsImg from '../assets/certificates/ai-hackathons-excellence-2026.webp';
import creativaBootcampImg from '../assets/certificates/creativa-frontend-bootcamp-2026.jpg';
import genaiHackathonImg from '../assets/certificates/genai-open-agent-hackathon-2026.webp';
import itiCs50Img from '../assets/certificates/iti-cs50-2024.webp';
import ngiFlutterImg from '../assets/certificates/ngi-fl-001-flutter-internship.webp';

/**
 * Centralized certifications dataset (strict newest-first order).
 *
 * Asset conventions:
 * - PDFs live in `public/certificates/` and are referenced via `import.meta.env.BASE_URL`
 *   so they resolve cleanly under both GitHub Pages (`base: '/radwa-portfolio/'`) and Vercel (`base: '/'`).
 * - Display/preview images live in `src/assets/certificates/` and are imported as ES modules.
 *
 * Note: Zero unverified online verification URLs are included. Only details printed inside
 * each certificate (plus `CERT-2026-8JSET` noted strictly as a filename reference) are shown.
 */
const baseCertUrl = (fileName) => `${import.meta.env.BASE_URL}certificates/${fileName}`;

export const CERTIFICATIONS = [
  {
    id: 'ngi-flutter-internship',
    icon: 'fa-solid fa-mobile-screen-button',
    category: 'Internship',
    title: 'Certificate of Completion — Flutter Development Internship Program',
    shortTitle: 'Flutter Development Internship',
    issuer: 'NextGen Institute (NGI)',
    signatories: 'Signed by Mahmoud Bayoumi (Program Director) & Mohamed Islam Anwar (General Manager)',
    period: 'Oct 1, 2026 – Nov 1, 2026',
    dateBadge: 'Oct – Nov 2026',
    duration: '30 hours',
    highlight: 'ID: NGI-FL-001',
    refLabel: null,
    badges: ['30 Hours', 'Internship', 'NGI-FL-001'],
    type: 'pdf',
    url: baseCertUrl('ngi-fl-001-flutter-internship.pdf'),
    downloadName: 'Radwa-Sengr-NGI-FL-001-Flutter-Internship.pdf',
    previewImage: ngiFlutterImg,
    imageAlt:
      'NextGen Institute Certificate of Completion awarded to Radwa Usama Muhammed Sengr for the 30-hour Flutter Development Internship Program (ID: NGI-FL-001)',
    summary:
      'Completed 30 hours of practical Flutter development training covering UI/UX implementation, Dart fundamentals, and interactive mobile screen flows.',
  },
  {
    id: 'genai-open-agent-hackathon',
    icon: 'fa-solid fa-robot',
    category: 'Hackathon',
    title: 'Certificate of Participation — GenAI Open Agent Hackathon 2026 (Team ReNova)',
    shortTitle: 'GenAI Open Agent Hackathon 2026',
    issuer: 'GENAI.WORKS',
    signatories: 'Signed by Steve Nouri, CEO & Janson Lim, VP',
    period: 'Oct 22 – 27, 2026',
    dateBadge: 'Oct 2026',
    duration: null,
    highlight: 'Team ReNova · Vibe Coding',
    refLabel: 'File Ref: CERT-2026-8JSET',
    badges: ['Team ReNova', 'Vibe Coding', 'Oct 22 – 27, 2026'],
    type: 'pdf',
    url: baseCertUrl('genai-open-agent-hackathon-2026.pdf'),
    downloadName: 'Radwa-Sengr-GenAI-Open-Agent-Hackathon-2026.pdf',
    previewImage: genaiHackathonImg,
    imageAlt:
      'GENAI.WORKS Certificate of Participation awarded to Radwa Sengr (Team ReNova) for the GenAI Open Agent Hackathon, 22-27 October 2026',
    summary:
      'Participated in the GenAI Open Agent Hackathon in October 2026 with Team ReNova, exploring, experimenting, and building with AI through vibe coding.',
  },
  {
    id: 'creativa-frontend-bootcamp',
    icon: 'fa-solid fa-code',
    category: 'Bootcamp',
    title: 'Certificate of Attendance — Front-end Bootcamp',
    shortTitle: 'Front-end Bootcamp',
    issuer: 'Creativa Hub Damanhour (Operating Partner: ICEALEX · ITIDA · TIEC)',
    signatories: 'Signed by Ahmed Bastawy (Creativa Damanhour, Operating Partner: ICEALEX)',
    period: 'Sep 15 – 20, 2026',
    dateBadge: 'Sep 2026',
    duration: '35 hours',
    highlight: 'Dated Sep 20, 2026 · Ref: 0001',
    refLabel: null,
    badges: ['35 Hours', 'Bootcamp', 'Ref: 0001'],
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
    icon: 'fa-solid fa-trophy',
    category: 'Award',
    title: 'Certificate of Excellence — Best Participant Award (AI Hackathons)',
    shortTitle: 'AI Hackathons — Excellence Award',
    issuer: 'Instant Software Solutions · Orange Digital Center Egypt · Creativa Hub Damanhour · ITIDA · TIEC',
    signatories: null,
    period: 'Aug 16 – 20, 2026',
    dateBadge: 'Aug 2026',
    duration: '40 hours',
    highlight: 'Top 5 Teams · Best Participant',
    refLabel: null,
    badges: ['40 Hours', 'Top 5 Teams', 'Best Participant'],
    type: 'pdf',
    url: baseCertUrl('ai-hackathons-excellence-2026.pdf'),
    downloadName: 'Radwa-Sengr-AI-Hackathons-Excellence-2026.pdf',
    previewImage: aiHackathonsImg,
    imageAlt:
      'Certificate of Excellence awarded to Radwa Sengr for Best Participant and Top 5 teams in the 40-hour AI Hackathons at Creativa Hub Damanhour',
    summary:
      'Recognized for outstanding performance, active involvement, and exceptional contribution as Best Participant in the 40-hour AI Hackathons (Top 5 Teams).',
  },
  {
    id: 'iti-cs50',
    icon: 'fa-solid fa-certificate',
    category: 'Course',
    title: 'CS50: Introduction to Computer Science',
    shortTitle: 'CS50: Introduction to Computer Science',
    issuer: 'Information Technology Institute (ITI)',
    signatories: 'Signed by Dr. Heba Saleh, Chairman, Information Technology Institute',
    period: 'Jul 1 – Aug 16, 2024',
    dateBadge: 'Jul – Aug 2024',
    duration: '162 hours',
    highlight: '8 Modules · 162 Hours',
    refLabel: null,
    badges: ['162 Hours', '8 Modules', 'Jul – Aug 2024'],
    type: 'image',
    url: itiCs50Img,
    previewImage: itiCs50Img,
    imageOrientation: 'portrait',
    downloadName: 'Radwa-Sengr-ITI-CS50-2024.webp',
    imageAlt:
      'Information Technology Institute (ITI) portrait certificate confirming Radwa Usama Muhammed Sengr completed the 162-hour Introduction to Computer Science CS50 course from July 1 to August 16, 2024, signed by Chairman Dr. Heba Saleh',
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

export const CERTIFICATIONS_BY_ID = Object.fromEntries(
  CERTIFICATIONS.map((cert) => [cert.id, cert])
);
