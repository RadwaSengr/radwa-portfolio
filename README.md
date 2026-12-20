# Radwa Usama Sengr — Frontend Developer Portfolio

Personal portfolio of **Radwa Usama Sengr** — Frontend Developer specializing in React, Next.js, TypeScript, and JavaScript, and Business Information Systems (BIS) undergraduate (expected September 2027). Built to showcase bilingual web interfaces, full-stack booking & clinic systems, and verified technical credentials.

[![Live Demo](https://img.shields.io/badge/Live_Demo-radwa--sengr.vercel.app-9e1b32?style=for-the-badge)](https://radwa-sengr.vercel.app/)
[![React](https://img.shields.io/badge/React-19.2-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![ESLint](https://img.shields.io/badge/ESLint-10.9-4b32c3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)

[**Live Site**](https://radwa-sengr.vercel.app/) · [**GitHub**](https://github.com/RadwaSengr) · [**LinkedIn**](https://www.linkedin.com/in/radwasengr) · [**Email**](mailto:radwasengr44@gmail.com)

---

## Overview & Key Features

- **CV & Certificate Preview Modals (`<CvPreviewModal />` & `<DocumentPreviewModal />`):** React Portal modals (`document.body`) supporting inline PDF viewing (`<iframe>`) on desktop, WebP/image certificate previews, mobile-native summary/thumbnail fallbacks with full-width **Open** & **Download** CTAs, `Escape` / backdrop dismissal, scroll locking, and focus restoration.
- **Project Case-Study Modals:** Interactive project cards paired with a native accessible `<dialog>` Case-Study modal detailing role, problem statement, key features, tech stack, and verified GitHub / Live Demo links.
- **Persistent Light & Dark Theme:** System-aware color scheme (`prefers-color-scheme`) with a navbar toggle persisted in `localStorage`, synced across tabs, and guarded against flash of unstyled content (FOUC) via an inline head script.
- **Sticky Navigation & Active Section Tracking:** Responsive Bootstrap navbar with `IntersectionObserver`-based active section highlighting, mobile menu, and `Escape` key dismissal.
- **Optimized Media & Accessibility:** WebP project/certificate visuals, physically cropped portrait with EXIF stripped and anti-drag/long-press shield, semantic landmarks, skip-to-content link, `prefers-reduced-motion` support, SEO/Open Graph/JSON-LD metadata, and transparent EmailJS/`mailto:` contact flow with one-click email copy.

---

## Featured Projects

| Project | Focus & Highlights | Tech Stack | Links |
| :--- | :--- | :--- | :--- |
| **Nabd AI — Clinic Management System** *(2026–2027)* | Graduation project: Split an oncology & women's-health clinic system into role-based views, BI dashboards, and RAG-assisted clinical guidance. | Next.js, React, TypeScript, Tailwind CSS | [GitHub](https://github.com/iamahmedsalah/NABD) *(branch `RADWA-FRONTEND`)* |
| **TERHAL — Hotel & Tourism Management System** *(Nov 2026)* | Bilingual AR/EN booking platform with JWT auth, bcrypt, live EGP pricing, server-validated promo codes, QR e-vouchers, 48-hour auto-cancellation, and admin console (43-check automated test script). | Node.js, Express, SQLite | [Live Demo](https://terhal-hotel-and-tourism-system.vercel.app) · [GitHub](https://github.com/RadwaSengr/TERHAL-Hotel-and-Tourism-System) |
| **GenAI Open Agent Hackathon — Team ReNova** *(Oct 2026)* | Led Team ReNova (22–27 Oct 2026): built the frontend of the team's healthcare RAG system, owned UI/UX, and worked the retrieval side for patient-care workflows. | Team Lead, Frontend, UI/UX | — |
| **Wonder Land Restaurant** *(Sep–Dec 2026)* | Restaurant site covering menu, gallery, cart & checkout, order tracking, table reservations, and staff admin interface, documented with UML diagrams. | HTML, CSS, JavaScript | [Live Demo](https://wonder-land-restaurant.vercel.app) · [GitHub](https://github.com/RadwaSengr/wonder-land-restaurant) |
| **SAKINA — Natural-Stone Storefront** *(Sep 2026)* | Bilingual Arabic/English storefront with RTL layouts: collection and stone-detail pages, shopping bag, checkout, and owner order-management interface. | React, TypeScript, Vite | [Live Demo](https://sakina-naturalstones.vercel.app) · [GitHub](https://github.com/RadwaSengr/SAKINA-NaturalStones) |
| **BreastCancerCare-AI** *(Aug 2026)* | Top 5 Finalist, National AI Hackathon: Bilingual frontend built against the team's Express/tRPC backend and retrieval workflow. | React, TypeScript, Vite | [Live Demo](https://breast-cancer-care-ai.vercel.app) · [GitHub](https://github.com/RadwaSengr/breast-cancer-care-ai) |

---

## Credentials & Certifications

*(Ordered newest-first, matching `src/data/certifications.js`)*

1. **Certificate of Completion — Flutter Development Internship Program** *(Oct 1 – Nov 1, 2026 · 30 hours)* — NextGen Institute (NGI) · `ID: NGI-FL-001`
2. **Certificate of Participation — GenAI Open Agent Hackathon 2026 (Team ReNova)** *(Oct 22 – 27, 2026)* — GENAI.WORKS · `File Ref: CERT-2026-8JSET`
3. **Certificate of Attendance — Front-end Bootcamp** *(Sep 15 – 20, 2026 · 35 hours)* — Creativa Hub Damanhour (ICEALEX · ITIDA · TIEC) · `Ref: 0001`
4. **Certificate of Excellence — Best Participant Award (AI Hackathons)** *(Aug 16 – 20, 2026 · 40 hours)* — Instant Software Solutions · Orange Digital Center Egypt · Creativa Hub Damanhour · ITIDA · TIEC · `Top 5 Teams`
5. **CS50: Introduction to Computer Science** *(Jul 1 – Aug 16, 2024 · 162 hours)* — Information Technology Institute (ITI)

---

## Project Structure

```text
radwa-portfolio/
├── public/
│   ├── certificates/                    # Downloadable & previewable certificate PDFs
│   ├── favicon.png                      # Site favicon
│   └── Radwa-Sengr-CV.pdf               # Downloadable resume (single source of truth)
├── src/
│   ├── assets/
│   │   ├── certificates/                # WebP/JPG certificate preview images
│   │   ├── projects/                    # Nabd AI, Team ReNova & TERHAL visuals (WebP)
│   │   └── *.webp                       # Cropped portrait & project screenshots
│   ├── components/
│   │   ├── CvPreviewModal.jsx           # CV preview modal wrapper
│   │   └── DocumentPreviewModal.jsx     # Shared accessible PDF/image preview modal
│   ├── data/
│   │   ├── certifications.js            # Centralized certifications data & preview imports
│   │   └── profile.js                   # Centralized profile info, CV_URL & CV_META
│   ├── About.jsx
│   ├── App.jsx
│   ├── Certificates.jsx
│   ├── Contact.jsx
│   ├── Education.jsx
│   ├── Experience.jsx
│   ├── Footer.jsx
│   ├── Home.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── ScrollToTop.jsx
│   ├── Skills.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Getting Started (Local Setup)

```bash
git clone https://github.com/RadwaSengr/radwa-portfolio.git
cd radwa-portfolio
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run deploy` | Run `predeploy` (`npm run build`) and publish `dist/` to GitHub Pages |

---

## How to Update the CV

1. Replace `public/Radwa-Sengr-CV.pdf` keeping the **exact same filename**.
2. Update `CV_META` (`pages`, `updated`) in `src/data/profile.js` if needed.
3. Run `npm run deploy` (or push to `main` for Vercel) to publish.

---

## Deployment (GitHub Pages)

Configured in `vite.config.js` with `base: process.env.VERCEL ? '/' : '/radwa-portfolio/'`:

```bash
npm run deploy
```

This runs `predeploy` (`npm run build`) and publishes `dist/` to the `gh-pages` branch for `https://radwasengr.github.io/radwa-portfolio/`.

---

## Contact

- **Portfolio:** [radwa-sengr.vercel.app](https://radwa-sengr.vercel.app/)
- **GitHub:** [github.com/RadwaSengr](https://github.com/RadwaSengr)
- **LinkedIn:** [linkedin.com/in/radwasengr](https://www.linkedin.com/in/radwasengr)
- **Email:** [radwasengr44@gmail.com](mailto:radwasengr44@gmail.com)
