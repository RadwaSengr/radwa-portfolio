# Radwa Sengr — Front-End Developer Portfolio

Personal portfolio of **Radwa Usama Sengr** — Front-End Software Engineer specializing in React, Next.js, and TypeScript, and Business Information Systems (BIS) Senior (Class of 2027). Built to showcase real-world web systems, BI dashboards, and accessible user interfaces.

[![Live Demo](https://img.shields.io/badge/Live_Demo-radwasengr.github.io-9e1b32?style=for-the-badge)](https://radwasengr.github.io/radwa-portfolio/)
[![React](https://img.shields.io/badge/React-19.2-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952b3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![ESLint](https://img.shields.io/badge/ESLint-10.9-4b32c3?style=for-the-badge&logo=eslint&logoColor=white)](https://eslint.org/)

[**Live Site**](https://radwasengr.github.io/radwa-portfolio/) · [**GitHub Profile**](https://github.com/RadwaSengr) · [**Contact**](mailto:radwasengr44@gmail.com)

---

## Preview

<!--
Add desktop and mobile screenshots to docs/screenshots/ and uncomment below:
<p align="center">
  <img src="docs/screenshots/desktop.png" alt="Radwa Sengr Portfolio — Desktop View" width="72%" />
  <img src="docs/screenshots/mobile.png" alt="Radwa Sengr Portfolio — Mobile View" width="24%" />
</p>
-->

> Screenshots are not yet committed. Recommended captures: `docs/screenshots/desktop.png` (1280×800) and `docs/screenshots/mobile.png` (375×812).

---

## Overview & Key Features

- **Recruiter-Focused Case Studies:** Interactive project cards paired with a native accessible `<dialog>` Case-Study modal detailing role, problem statement, key features, tech stack, and verified repository/demo links.
- **Persistent Light & Dark Theme:** System-aware color scheme (`prefers-color-scheme`) with a navbar toggle persisted in `localStorage`, synced across tabs, and guarded against flash of unstyled content (FOUC) via an inline head script.
- **Sticky Navigation & Active Section Tracking:** Responsive Bootstrap navbar with `IntersectionObserver`-based active section highlighting, mobile drawer, and `Escape` key dismissal.
- **SEO & Social Metadata:** Canonical URL, meta description, Open Graph and Twitter Card tags, plus JSON-LD `Person` structured data in `index.html`.
- **Accessibility & Performance:** Skip-to-content link, semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), `prefers-reduced-motion` support, `fetchPriority="high"` on the hero portrait, and `loading="lazy"` on below-the-fold project previews.
- **Transparent Contact Flow:** One-click email copy action, `:user-invalid` / `:user-valid` field validation, optional EmailJS integration (via `VITE_EMAILJS_*` environment variables), and a pre-filled `mailto:` fallback.

---

## Featured Projects

| Project | Focus / Description | Tech Stack | Links |
| :--- | :--- | :--- | :--- |
| **Nabd AI** *(2026–2027)* | Graduation project: Oncology & women's-health clinic management system with role-based views, BI dashboards, and RAG-assisted clinical guidance. | Next.js, React, TypeScript, Tailwind CSS | [GitHub](https://github.com/iamahmedsalah/NABD) *(branch `RADWA-FRONTEND`)* |
| **TERHAL** *(Nov 2026)* | Bilingual AR/EN hotel & tourism booking platform with JWT auth, bcrypt, live EGP pricing, promo codes, QR e-vouchers, 48-hour auto-cancellation, and admin console (43-check test script). | Node.js, Express, SQLite | [Live Demo](https://radwasengr.github.io/TERHAL-Hotel-and-Tourism-System) · [GitHub](https://github.com/RadwaSengr/TERHAL-Hotel-and-Tourism-System) |
| **BreastCancerCare-AI** *(Aug 2026)* | Top 5 Finalist, National AI Hackathon: Bilingual breast-cancer education app integrated with Express/tRPC backend and retrieval workflow. | React, TypeScript, Vite | [Live Demo](https://radwasengr.github.io/breast-cancer-care-ai) · [GitHub](https://github.com/RadwaSengr/breast-cancer-care-ai) |
| **GenAI Open Agent Hackathon — Team ReNova** *(Oct 2026)* | Led Team ReNova (22–27 Oct 2026) and built the frontend & retrieval workflows of the team's healthcare RAG system. | Team Lead, Frontend, UI/UX | — |
| **SAKINA** *(Sep 2026)* | Arabic/English natural-stone storefront with RTL layouts, stone-detail pages, shopping bag, checkout, and owner order-management interface. | React, TypeScript, Vite | [Live Demo](https://radwasengr.github.io/SAKINA-NaturalStones) · [GitHub](https://github.com/RadwaSengr/SAKINA-NaturalStones) |
| **Wonder Land Restaurant** *(Sep–Dec 2026)* | Restaurant site with menu, gallery, cart & checkout, order tracking, reservations, and staff admin interface, documented with UML diagrams. | HTML, CSS, JavaScript | [Live Demo](https://radwasengr.github.io/wonder-land-restaurant) · [GitHub](https://github.com/RadwaSengr/wonder-land-restaurant) |

---

## Tech Stack

- **Core Front-End:** React 19, JavaScript (ES6+), HTML5, CSS3
- **Styling & UI:** Bootstrap 5.3, custom CSS variables (burgundy/crimson & navy palette), Font Awesome 6.5, Google Fonts (`Plus Jakarta Sans`, `Inter`)
- **Integrations:** `@emailjs/browser` (optional form delivery via environment variables)
- **Build, Quality & Deployment:** Vite 8, ESLint 10 (`@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`), `gh-pages`
- **Additional Skills Showcased:** TypeScript, Next.js, Tailwind CSS, Flutter, Dart, Python, C++, C#, Java, SQL, Power BI, Git, GitHub, Figma, Systems Analysis (ERD, DFD, UML)

---

## Project Structure

```text
radwa-portfolio/
├── public/                              # Static assets served at base URL
│   ├── favicon.png                      # Site favicon
│   └── Radwa-Sengr-CV.pdf               # Downloadable resume (single source of truth)
├── src/
│   ├── assets/                          # Bundled images (portrait & project previews)
│   ├── data/
│   │   └── profile.js                   # Centralized profile info & CV_URL constant
│   ├── About.jsx                        # Summary & core engineering focus
│   ├── App.jsx                          # Root layout, theme state & section composition
│   ├── Certificates.jsx                 # Certifications & hackathon recognition
│   ├── Contact.jsx                      # Social links, copy-email & EmailJS/mailto form
│   ├── Education.jsx                    # BIS degree & relevant coursework
│   ├── Experience.jsx                   # Industry, internship & hackathon milestones
│   ├── Footer.jsx                       # Site footer
│   ├── Home.jsx                         # Hero section, CTAs & portrait
│   ├── Navbar.jsx                       # Sticky navigation, scroll spy & theme toggle
│   ├── Projects.jsx                     # Project grid & native <dialog> case-study modal
│   ├── ScrollToTop.jsx                  # Floating scroll-to-top button
│   ├── Skills.jsx                       # Filterable technical skill categories
│   ├── index.css                        # Design tokens, dark/light themes & responsive rules
│   └── main.jsx                         # React entry point & Bootstrap bundle import
├── eslint.config.js                     # Flat ESLint configuration
├── index.html                           # Document shell, SEO meta tags & JSON-LD schema
├── package.json                         # Dependencies and npm scripts
└── vite.config.js                       # Vite configuration (base: '/radwa-portfolio/')
```

---

## Getting Started

### Prerequisites

- **Node.js** compatible with Vite 8 (Node.js `20.19+` or `22.12+` recommended)
- **npm**

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/RadwaSengr/radwa-portfolio.git
cd radwa-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run deploy` | Run `predeploy` (`npm run build`) and publish `dist/` via `gh-pages` |

### How to Update CV

All Download CV and View CV links across the site read from `CV_URL` in `src/data/profile.js`. To update your resume later:

1. Replace `public/Radwa-Sengr-CV.pdf` keeping the **exact same filename**.
2. Run `npm run deploy` to rebuild and publish to GitHub Pages (no component edits needed).

### Optional EmailJS Environment Variables

To enable direct form submission via EmailJS (otherwise the form falls back to `mailto:`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## Deployment (GitHub Pages)

This project is configured for GitHub Pages in `vite.config.js`:

```js
export default defineConfig({
  plugins: [react()],
  base: '/radwa-portfolio/',
})
```

To build and deploy the `dist/` directory to the `gh-pages` branch:

```bash
npm run deploy
```

---

## Contact

- **Portfolio:** [radwasengr.github.io/radwa-portfolio](https://radwasengr.github.io/radwa-portfolio/)
- **GitHub:** [github.com/RadwaSengr](https://github.com/RadwaSengr)
- **LinkedIn:** [linkedin.com/in/radwasengr](https://www.linkedin.com/in/radwasengr)
- **Email:** [radwasengr44@gmail.com](mailto:radwasengr44@gmail.com)

---

## License

This repository is maintained as a personal portfolio showcase. All rights reserved © Radwa Usama Sengr.
