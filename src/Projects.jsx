import { useEffect, useRef, useState } from 'react';
import breastCancerImg from './assets/breast-cancer.jpg';
import terhalPreview from './assets/projects/terhal-preview.jpg';
import sakinaImg from './assets/sakina.jpg';
import wonderlandImg from './assets/wonderland.jpg';

const PROJECTS = [
  {
    id: 'nabd-ai',
    name: 'Nabd AI',
    subtitle: "Oncology & Women's Health Clinic Management System",
    period: '2026 — 2027 · Graduation Project',
    category: 'Healthcare · AI & BI',
    role: 'Front-End Software Engineer (Branch: RADWA-FRONTEND)',
    problem:
      'Oncology and women’s health clinics struggle with fragmented patient records, manual appointment triage, and lack of role-specific clinical analytics.',
    summary:
      'Enterprise clinic management platform featuring role-based access control (RBAC), interactive BI dashboards, and RAG-assisted clinical support.',
    features: [
      'Role-Based Access Control (RBAC) views for clinicians, admins, and support staff.',
      'Interactive Business Intelligence dashboards for patient flow and clinic metrics.',
      'RAG (Retrieval-Augmented Generation) integration for structured clinical guidance.',
      'Modular Next.js & TypeScript front-end architecture with Tailwind CSS.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'RBAC', 'BI Dashboards', 'RAG'],
    repo: 'https://github.com/iamahmedsalah/NABD',
    repoNote: 'See branch RADWA-FRONTEND for front-end contributions',
    demo: null,
    image: null,
    placeholderIcon: 'fa-solid fa-heart-pulse',
  },
  {
    id: 'terhal',
    name: 'TERHAL (ترحال)',
    subtitle: 'Hotel & Tourism Management System',
    period: 'December 2026 · Enterprise IS Project',
    category: 'Enterprise IS · BI',
    role: 'Full-Stack & Front-End Systems Developer',
    problem:
      'Tourism operators need a unified booking and voucher verification workflow that supports promotional campaigns and real-time revenue visibility.',
    summary:
      'Full-stack enterprise Information Systems project featuring QR E-vouchers, interactive BI charts, promo code engine, and an admin management dashboard.',
    features: [
      'Automated QR E-voucher generation and verification for hotel & tour bookings.',
      'Admin dashboard with Business Intelligence charts for bookings and occupancy.',
      'Promo code validation and discount management workflow.',
    ],
    tech: ['React', 'JavaScript', 'BI Charts', 'QR E-Vouchers', 'Admin Dashboard'],
    repo: null,
    demo: 'https://radwasengr.github.io/TERHAL-Hotel-and-Tourism-System/',
    image: terhalPreview,
    imageContain: true,
    imageAlt:
      'TERHAL Hotel and Tourism Management System Arabic hero interface showing destination search bar, Egypt coastal backdrop, and login controls',
  },
  {
    id: 'breast-cancer-care-ai',
    name: 'BreastCancerCare AI',
    subtitle: 'Bilingual RAG-Based Patient Education Web App',
    period: 'August 2026 · 4th Place AI Hackathon',
    category: 'AI Healthcare · Bilingual',
    role: 'Front-End Developer (Team ReNova)',
    problem:
      'Patients seeking breast cancer guidance often face complex medical jargon and a lack of trustworthy, accessible Arabic and English educational resources.',
    summary:
      'Ranked 4th out of 25 teams at the AI Hackathon. Bilingual (Arabic/English) RAG-powered patient education web application built for clarity and empathy.',
    features: [
      'Bilingual Arabic & English interface tailored for patient accessibility.',
      'RAG-grounded Q&A experience connecting users with curated medical guidance.',
      'Responsive React & TypeScript UI built with Bootstrap.',
    ],
    tech: ['React', 'TypeScript', 'Bootstrap', 'HTML5', 'CSS3', 'RAG Integration'],
    repo: 'https://github.com/RadwaSengr/BreastCancerCare-AI',
    demo: 'https://radwasengr.github.io/breast-cancer-care-ai/',
    image: breastCancerImg,
    imageAlt: 'BreastCancerCare AI bilingual patient education web application preview',
  },
  {
    id: 'sakina',
    name: 'SAKINA',
    subtitle: 'Gemstones & Prayer Beads E-Commerce Platform',
    period: 'August 2026 · E-Commerce & Systems Analysis',
    category: 'E-Commerce · UI/UX',
    role: 'Front-End Developer & Systems Analyst',
    problem:
      'Artisanal gemstone and prayer bead sellers need a calm, trustworthy digital storefront backed by structured inventory and order flows.',
    summary:
      'Responsive e-commerce web application for natural gemstones and prayer beads, backed by full systems analysis (ERD, DFD, UML) and Figma prototypes.',
    features: [
      'Catalog browsing and product presentation designed from Figma prototypes.',
      'Backed by formal systems analysis documentation (ERD, DFD, UML).',
      'Responsive React & TypeScript storefront optimized for mobile shoppers.',
    ],
    tech: ['React', 'TypeScript', 'HTML5', 'CSS3', 'Figma', 'Systems Analysis'],
    repo: 'https://github.com/RadwaSengr/SAKINA',
    demo: 'https://radwasengr.github.io/SAKINA-NaturalStones/',
    image: sakinaImg,
    imageAlt: 'SAKINA gemstones and prayer beads e-commerce web application preview',
  },
  {
    id: 'wonderland',
    name: 'Wonderland Restaurant',
    subtitle: 'Responsive Restaurant Web Experience',
    period: 'August 2026 · Static Web',
    category: 'Web Design · Static',
    role: 'Front-End Developer',
    problem:
      'Local restaurants need a fast-loading, mobile-friendly digital menu and brand showcase without heavy framework overhead.',
    summary:
      'Responsive static HTML & CSS restaurant website featuring structured menu sections, visual dish highlights, and clean mobile navigation.',
    features: [
      'Pure semantic HTML5 and modern CSS3 responsive grid layout.',
      'Fast initial load with zero heavy runtime dependencies.',
      'Interactive menu presentation across desktop and mobile viewports.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
    repo: 'https://github.com/RadwaSengr/Wonderland-Restaurant',
    demo: 'https://radwasengr.github.io/wonder-land-restaurant/',
    image: wonderlandImg,
    imageAlt: 'Wonderland Restaurant responsive website preview',
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const pointerStartedOutsideRef = useRef(false);

  const openCaseStudy = (project) => {
    setSelectedProject(project);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const isOutsideDialog = (e, dialog) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handleDialogPointerDown = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    pointerStartedOutsideRef.current = isOutsideDialog(e, dialog);
  };

  const handleDialogPointerUp = (e) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (
      !('closedBy' in HTMLDialogElement.prototype) &&
      pointerStartedOutsideRef.current &&
      isOutsideDialog(e, dialog)
    ) {
      dialog.close();
    }
    pointerStartedOutsideRef.current = false;
  };

  return (
    <section id="projects" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Featured Work</span>
        <h2 className="section-title">Projects &amp; Case Studies</h2>
        <p className="section-subtitle">
          Selected systems and web applications spanning healthcare AI, enterprise BI, e-commerce,
          and responsive front-end engineering.
        </p>
      </div>

      <div className="row g-4">
        {PROJECTS.map((project) => (
          <div className="col-md-6 col-lg-4" key={project.id}>
            <article className="surface-card surface-card--interactive p-3 h-100 d-flex flex-column">
              {project.image ? (
                <div
                  className={`project-media mb-3 ${
                    project.imageContain ? 'project-media--contain' : ''
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width="480"
                    height="300"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="project-media project-media--placeholder mb-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="placeholder-tag">{project.category}</span>
                    <i className={`${project.placeholderIcon} fs-4 opacity-75`} aria-hidden="true"></i>
                  </div>
                  <div>
                    <div className="placeholder-title">{project.name}</div>
                    <div className="small opacity-75">{project.subtitle}</div>
                  </div>
                </div>
              )}

              <div className="d-flex flex-column flex-grow-1 px-1">
                <div className="small text-primary fw-semibold mb-1">{project.period}</div>
                <h3 className="h5 mb-1">{project.name}</h3>
                <p className="small text-body-secondary mb-3 flex-grow-1">{project.summary}</p>

                <div className="d-flex flex-wrap gap-1 mb-3">
                  {project.tech.slice(0, 5).map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="d-flex flex-wrap gap-2 mt-auto">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project)}
                    className="btn btn-sm btn-primary flex-grow-1"
                  >
                    <i className="fa-regular fa-file-lines me-1" aria-hidden="true"></i>
                    Case Study
                  </button>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-primary"
                      aria-label={`Live Demo for ${project.name}`}
                    >
                      <i className="fa-solid fa-arrow-up-right-from-square me-1" aria-hidden="true"></i>
                      Live Demo
                    </a>
                  )}

                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-primary"
                      aria-label={`GitHub repository for ${project.name}`}
                      title="View Source on GitHub"
                    >
                      <i className="fa-brands fa-github" aria-hidden="true"></i>
                    </a>
                  )}
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Native Accessible Case-Study Dialog */}
      <dialog
        ref={dialogRef}
        className="case-study-dialog"
        closedby="any"
        aria-labelledby="case-study-title"
        onClose={() => setSelectedProject(null)}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
      >
        {selectedProject && (
          <>
            <div className="dialog-header">
              <div>
                <div className="small fw-semibold text-primary mb-1">{selectedProject.period}</div>
                <h2 id="case-study-title" className="h4 mb-0">
                  {selectedProject.name} — {selectedProject.subtitle}
                </h2>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-primary rounded-3"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close case study"
                autoFocus
              >
                <i className="fa-solid fa-xmark" aria-hidden="true"></i>
              </button>
            </div>

            <div className="dialog-body">
              {selectedProject.image && (
                <div className="dialog-preview-media">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}

              <div className="mb-3">
                <div className="small text-uppercase fw-bold text-primary mb-1">My Role</div>
                <p className="mb-0 fw-semibold">{selectedProject.role}</p>
                {selectedProject.repoNote && (
                  <p className="small text-body-secondary mb-0 mt-1">{selectedProject.repoNote}</p>
                )}
              </div>

              <div className="mb-3">
                <div className="small text-uppercase fw-bold text-primary mb-1">Problem</div>
                <p className="mb-0">{selectedProject.problem}</p>
              </div>

              <div className="mb-3">
                <div className="small text-uppercase fw-bold text-primary mb-1">Key Features</div>
                <ul className="mb-0 ps-3 d-flex flex-column gap-1">
                  {selectedProject.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="small text-uppercase fw-bold text-primary mb-2">Tech Stack</div>
                <div className="d-flex flex-wrap gap-2">
                  {selectedProject.tech.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="dialog-footer">
              {selectedProject.repo && (
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-brands fa-github me-1" aria-hidden="true"></i>
                  View Repository
                </a>
              )}
              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-primary"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square me-1" aria-hidden="true"></i>
                  Open Live Demo
                </a>
              )}
              <button
                type="button"
                className="btn btn-sm btn-navy"
                onClick={() => dialogRef.current?.close()}
              >
                Close
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

export default Projects;
