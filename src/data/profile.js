/**
 * Centralized profile & CV configuration.
 *
 * How to update the CV:
 * Replace `public/Radwa-Sengr-CV.pdf` with the new PDF using the exact same filename
 * and redeploy (`npm run deploy`). No component edits are required.
 */
export const CV_FILE_NAME = 'Radwa-Sengr-CV.pdf';
export const CV_URL = `${import.meta.env.BASE_URL}${CV_FILE_NAME}`;

export const CV_META = {
  pages: '1 page',
  format: 'PDF',
  updated: 'December 2026',
  role: 'Frontend Developer — React, Next.js & TypeScript',
};

export const PROFILE = {
  name: 'Radwa Usama Sengr',
  shortName: 'Radwa Sengr',
  title: 'Frontend Developer',
  stackSubtitle: 'React, Next.js & TypeScript',
  location: 'Damanhour, Beheira, Egypt',
  email: 'radwasengr44@gmail.com',
  linkedin: 'https://www.linkedin.com/in/radwasengr',
  github: 'https://github.com/RadwaSengr',
  portfolio: 'https://radwasengr.github.io/radwa-portfolio/',
  highlights: [
    'BIS Undergraduate at BHI (Expected Sep 2027)',
    'Frontend Developer building modular role-based web systems (2026 – Present)',
    'Top 5 Finalist — National AI Hackathon (BreastCancerCare-AI)',
    'Team Lead — GenAI Open Agent Hackathon (Team ReNova)',
    'Full-stack TERHAL booking platform (Node.js, Express, SQLite, JWT)',
  ],
};
