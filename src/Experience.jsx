const EXPERIENCE_ITEMS = [
  {
    id: 'frontend-dev',
    role: 'Frontend Developer',
    organization: 'Internal Web Management System',
    period: '2026 – Present',
    icon: 'fa-solid fa-laptop-code',
    highlights: [
      'Moved operational tracking and financial workflows into one modular system with role-based views per team.',
      'Replaced error-prone spreadsheet entry with structured, validated web forms and searchable data tables.',
    ],
  },
  {
    id: 'nextgen-flutter',
    role: 'Flutter Development Internship',
    organization: 'NextGen Institute',
    period: 'Oct – Nov 2026',
    icon: 'fa-solid fa-mobile-screen-button',
    certificateId: 'ngi-flutter-internship',
    highlights: [
      'Delivered a working four-screen food-delivery app in Flutter, designed in Figma: onboarding, login, a home dashboard with food categories and popular items, and item pages with add-to-cart.',
      'Owned the UI and UX across all four screens, keeping the flow consistent in Dart and Flutter.',
    ],
  },
];

function Experience({ onOpenCertificate }) {
  return (
    <section id="experience" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Engineering &amp; Internship Experience</h2>
        <p className="section-subtitle">
          Production web management interfaces and cross-platform mobile UI/UX delivery.
        </p>
      </div>

      <div className="row g-4">
        {EXPERIENCE_ITEMS.map((item) => (
          <div className="col-lg-6" key={item.id}>
            <article className="surface-card surface-card--interactive timeline-item h-100 d-flex flex-column">
              <div className="d-flex align-items-start justify-content-between gap-3 mb-3 flex-wrap">
                <div className="d-flex align-items-center gap-3">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                    style={{
                      width: '2.75rem',
                      height: '2.75rem',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                    aria-hidden="true"
                  >
                    <i className={`${item.icon} fs-5`}></i>
                  </div>
                  <div>
                    <h3 className="h5 mb-1">{item.role}</h3>
                    <div className="fw-semibold text-primary small">{item.organization}</div>
                  </div>
                </div>
                <span className="timeline-badge">{item.period}</span>
              </div>

              <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
                {item.highlights.map((point) => (
                  <li key={point} className="d-flex align-items-start gap-2">
                    <i
                      className="fa-solid fa-angle-right text-primary mt-1"
                      aria-hidden="true"
                    ></i>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {item.certificateId && (
                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => onOpenCertificate?.(item.certificateId)}
                  >
                    <i className="fa-solid fa-certificate me-1" aria-hidden="true"></i>
                    Certificate
                  </button>
                </div>
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
