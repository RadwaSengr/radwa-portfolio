import { useEffect, useRef, useState } from 'react';
import breastCancerImg from './assets/breast-cancer.webp';
import nabdLogoLight from './assets/projects/nabd-logo-light.webp';
import renovaLogo from './assets/projects/renova-logo.webp';
import terhalPreview from './assets/projects/terhal-preview.webp';
import sakinaImg from './assets/sakina.webp';
import wonderlandImg from './assets/wonderland.webp';

const PROJECTS = [
  {
    id: 'nabd-ai',
    name: 'Nabd AI — Clinic Management System',
    subtitle: "Oncology & Women's-Health Clinic System",
    period: '2026 – 2027',
    statusBadge: 'Graduation Project · In Progress',
    category: 'Healthcare · Next.js & BI',
    role: 'Frontend Developer (Branch: RADWA-FRONTEND)',
    problem:
      "Oncology and women's-health clinics need role-specific operational views and clear analytics to coordinate patient flow and clinical workflows.",
    summary:
      "Split an oncology and women's-health clinic system (graduation project) into role-based views for clinicians, admins, and support staff, with BI dashboards for patient flow and clinic metrics.",
    features: [
      "Split an oncology and women's-health clinic system (graduation project) into role-based views for clinicians, admins, and support staff, with BI dashboards for patient flow and clinic metrics.",
      'Built in Next.js, TypeScript, and Tailwind CSS with RAG-assisted clinical guidance (branch RADWA-FRONTEND).',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'BI Dashboards', 'RAG'],
    repo: 'https://github.com/iamahmedsalah/NABD',
    repoNote: 'Contributions on branch RADWA-FRONTEND',
    demo: null,
    image: nabdLogoLight,
    isLogo: true,
    imageAlt:
      "Nabd AI logo featuring a pink awareness ribbon forming cradling hands and a heart symbolizing oncology and women's health care",
  },
  {
    id: 'terhal',
    name: 'TERHAL — Hotel & Tourism Management System',
    subtitle: 'Bilingual Booking Platform & Admin Console',
    period: 'Nov 2026',
    category: 'Full-Stack · Node.js & SQLite',
    role: 'Full-Stack Developer',
    problem:
      'Tourism platforms require role-enforced booking, dynamic promo validation, inventory release rules, and administrative revenue visibility.',
    summary:
      'Opened a single bilingual Arabic/English booking platform to guests, customers, and admins, with live EGP pricing, QR e-vouchers, a 48-hour auto-cancellation rule, and an admin console backed by a 43-check automated test script.',
    features: [
      'Opened a single bilingual Arabic/English booking platform to guests, customers, and admins, with roles enforced through JWT authentication and bcrypt-hashed passwords.',
      'Made booking self-service end to end: live EGP pricing, server-validated promo codes, QR e-vouchers, and a 48-hour cancellation rule that releases room inventory automatically.',
      'Added an admin console with revenue analytics and an audit trail, backed by a 43-check automated test script.',
    ],
    tech: ['Node.js', 'Express', 'SQLite', 'JWT Auth', 'bcrypt', 'Bilingual AR/EN'],
    repo: 'https://github.com/RadwaSengr/TERHAL-Hotel-and-Tourism-System',
    demo: 'https://terhal-hotel-and-tourism-system.vercel.app',
    image: terhalPreview,
    imageContain: true,
    imageAlt:
      'TERHAL Hotel and Tourism Management System Arabic hero interface showing destination search bar, Egypt coastal backdrop, and login controls',
  },
  {
    id: 'genai-renova',
    name: 'GenAI Open Agent Hackathon — Team ReNova',
    subtitle: 'Healthcare RAG System',
    period: 'Oct 2026',
    statusBadge: 'Team Lead · Frontend · UI/UX',
    category: 'GenAI Hackathon · RAG',
    role: 'Team Lead, Frontend & UI/UX',
    problem:
      'Patient-care workflows require clear, intuitive interfaces paired with accurate retrieval-augmented generation.',
    summary:
      "Led team ReNova through the GenAI Open Agent Hackathon (22–27 October 2026): built the frontend of the team's healthcare RAG system, owned UI/UX, and worked the retrieval side for patient-care workflows.",
    features: [
      "Led team ReNova through the GenAI Open Agent Hackathon (22–27 October 2026): built the frontend of the team's healthcare RAG system, owned UI/UX, and worked the retrieval side for patient-care workflows.",
    ],
    tech: ['Team Lead', 'Frontend', 'UI/UX', 'Healthcare RAG'],
    repo: null,
    demo: null,
    certificateId: 'genai-open-agent-hackathon',
    image: renovaLogo,
    isRenovaBanner: true,
    imageAlt:
      'Team ReNova logo in pink featuring a breast cancer awareness ribbon forming the letter O',
  },
  {
    id: 'wonderland',
    name: 'Wonder Land Restaurant',
    subtitle: 'Ordering, Reservations & Staff Admin Site',
    period: 'Sep 2026 – Dec 2026',
    category: 'Web & UML Systems',
    role: 'Frontend Developer & Systems Analyst',
    problem:
      'Restaurants need an integrated web experience for menu browsing, reservations, order tracking, and staff management.',
    summary:
      'Delivered a restaurant site covering menu, gallery, cart and checkout, order tracking and table reservations, plus a staff admin interface, documented with UML use-case, class, and sequence diagrams.',
    features: [
      'Delivered a restaurant site covering menu, gallery, cart and checkout, order tracking and table reservations, plus a staff admin interface, documented with UML use-case, class, and sequence diagrams.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'UML Diagrams'],
    repo: 'https://github.com/RadwaSengr/wonder-land-restaurant',
    demo: 'https://wonder-land-restaurant.vercel.app',
    image: wonderlandImg,
    imageAlt: 'Wonder Land Restaurant website preview',
  },
  {
    id: 'sakina',
    name: 'SAKINA — Natural-Stone Storefront',
    subtitle: 'Bilingual Arabic/English RTL E-Commerce',
    period: 'Sep 2026',
    category: 'E-Commerce · RTL',
    role: 'Frontend Developer & UI Designer',
    problem:
      'Artisanal natural-stone storefronts need seamless Arabic/English RTL layouts, smooth shopping flows, and clear owner order management.',
    summary:
      'Shipped a bilingual Arabic/English storefront with RTL layouts: collection and stone-detail pages, shopping bag, checkout, and the owner order-management interface.',
    features: [
      'Shipped a bilingual Arabic/English storefront with RTL layouts: collection and stone-detail pages, shopping bag, checkout, and the owner order-management interface.',
      'Owned the responsive layouts and visual design across desktop and mobile.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'RTL Layouts', 'Responsive UI'],
    repo: 'https://github.com/RadwaSengr/SAKINA-NaturalStones',
    demo: 'https://sakina-naturalstones.vercel.app',
    image: sakinaImg,
    imageAlt: 'SAKINA Natural-Stone Storefront bilingual e-commerce preview',
  },
  {
    id: 'breast-cancer-care-ai',
    name: 'BreastCancerCare-AI',
    subtitle: 'Top 5 Finalist, National AI Hackathon',
    period: 'Aug 2026',
    statusBadge: 'Top 5 Finalist',
    category: 'AI Healthcare · Bilingual',
    role: 'Frontend Developer',
    problem:
      'Patients need accessible, trustworthy bilingual breast-cancer educational guidance delivered cleanly on any device.',
    summary:
      "Shipped the bilingual frontend behind the team's Top 5 finish in a national AI hackathon, built against the team's Express/tRPC backend and retrieval workflow.",
    features: [
      "Shipped the bilingual frontend behind the team's Top 5 finish in a national AI hackathon, built against the team's Express/tRPC backend and retrieval workflow.",
      'Team placed in the Top 5 of a national hackathon organized by ITIDA, TIEC, Orange Digital Center Egypt, Creativa Innovation Hubs, and Instant Software Solutions.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Express / tRPC', 'RAG Workflow'],
    repo: 'https://github.com/RadwaSengr/breast-cancer-care-ai',
    demo: 'https://breast-cancer-care-ai.vercel.app',
    certificateId: 'ai-hackathons-excellence',
    image: breastCancerImg,
    imageAlt: 'BreastCancerCare-AI bilingual patient education web application preview',
  },
];

function Projects({ onOpenCertificate }) {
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
        <span className="section-eyebrow">Projects</span>
        <h2 className="section-title">Featured Projects &amp; Case Studies</h2>
        <p className="section-subtitle">
          Bilingual web applications, hackathon builds, and full-stack booking &amp; clinic
          management systems.
        </p>
      </div>

      <div className="row g-4">
        {PROJECTS.map((project) => (
          <div className="col-md-6 col-lg-4" key={project.id}>
            <article className="surface-card surface-card--interactive p-3 h-100 d-flex flex-column">
              {project.image ? (
                <div
                  className={`project-media mb-3 ${
                    project.isRenovaBanner
                      ? 'project-media--renova'
                      : project.isLogo
                      ? 'project-media--logo'
                      : project.imageContain
                      ? 'project-media--contain'
                      : ''
                  }`}
                >
                  {project.isRenovaBanner ? (
                    <>
                      <span className="renova-badge">{project.category}</span>
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="377"
                        height="144"
                        loading="lazy"
                        decoding="async"
                        className="renova-logo-img"
                      />
                    </>
                  ) : project.isLogo ? (
                    <div className="logo-emblem-card">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        width="400"
                        height="400"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width="480"
                      height="300"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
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
                <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-1">
                  <span className="small text-primary fw-semibold">{project.period}</span>
                  {project.statusBadge && (
                    <span className="timeline-badge">{project.statusBadge}</span>
                  )}
                </div>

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

                  {project.certificateId && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onOpenCertificate?.(project.certificateId)}
                      aria-label={`View certificate for ${project.name}`}
                    >
                      <i className="fa-solid fa-certificate me-1" aria-hidden="true"></i>
                      Certificate
                    </button>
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
                  {selectedProject.name}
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
                <div
                  className={`dialog-preview-media ${
                    selectedProject.isRenovaBanner
                      ? 'dialog-preview-media--renova'
                      : selectedProject.isLogo
                      ? 'dialog-preview-media--logo'
                      : ''
                  }`}
                >
                  {selectedProject.isRenovaBanner ? (
                    <>
                      <span className="renova-badge">{selectedProject.category}</span>
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.imageAlt}
                        width="377"
                        height="144"
                        loading="lazy"
                        decoding="async"
                        className="renova-logo-img"
                      />
                    </>
                  ) : selectedProject.isLogo ? (
                    <div className="logo-emblem-card">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.imageAlt}
                        width="400"
                        height="400"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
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
              {selectedProject.certificateId && (
                <button
                  type="button"
                  className="btn btn-sm btn-outline-primary"
                  onClick={() => {
                    const certId = selectedProject.certificateId;
                    dialogRef.current?.close();
                    onOpenCertificate?.(certId);
                  }}
                >
                  <i className="fa-solid fa-certificate me-1" aria-hidden="true"></i>
                  Certificate
                </button>
              )}
              {selectedProject.repo && (
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-brands fa-github me-1" aria-hidden="true"></i>
                  GitHub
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
                  Live Demo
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
