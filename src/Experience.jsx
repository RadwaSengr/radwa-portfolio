const MILESTONES = [
  {
    id: 'al-asriya',
    role: 'Front-End Software Engineer',
    organization: 'Al-Asriya Transport & Customs Clearance',
    period: '2026 — Present',
    badge: 'Industry Experience',
    icon: 'fa-solid fa-laptop-code',
    summary:
      'Designing and building an internal web management system to replace manual Excel operations across accounting, transport contractor coordination, and customs clearance workflows.',
    highlights: [
      'Architected modular, role-friendly UI views for operational tracking and financial workflows.',
      'Replaced error-prone spreadsheet entry with structured, validated web forms and searchable tables.',
    ],
  },
  {
    id: 'nextgen',
    role: 'Flutter Mobile Development Intern',
    organization: 'NEXTGEN Institute',
    period: 'Completed Nov 2026',
    badge: 'Internship',
    icon: 'fa-solid fa-mobile-screen-button',
    summary:
      'Completed intensive hands-on mobile engineering training building cross-platform Flutter applications with Dart, responsive widget trees, and clean state management.',
    highlights: [
      'Built reusable mobile UI components and multi-screen navigation flows in Flutter & Dart.',
      'Applied responsive layout patterns and clean code structure across Android & iOS targets.',
    ],
  },
  {
    id: 'ai-hackathon',
    role: '4th Place Finalist (Out of 25 Teams)',
    organization: 'AI Hackathon — Team ReNova',
    period: 'August 2026',
    badge: 'Competition',
    icon: 'fa-solid fa-trophy',
    summary:
      'Organized by Instant Software Solutions, Orange Digital Center Egypt, Creativa, ITIDA & TIEC. Built the bilingual front-end for BreastCancerCare AI, a RAG-powered patient education platform.',
    highlights: [
      'Delivered a bilingual (Arabic/English) accessible web interface under hackathon time constraints.',
      'Ranked 4th out of 25 competing teams for technical execution and social impact.',
    ],
  },
  {
    id: 'community',
    role: 'Active Developer Community Participant',
    organization: 'DevFest & Egyptian Tech Summits',
    period: '2024 — 2026',
    badge: 'Community',
    icon: 'fa-solid fa-users',
    summary:
      'Engaged in local engineering events including DevFest and tech summits, staying current with modern front-end architecture, AI integration, and software engineering best practices.',
    highlights: [],
  },
];

function Experience() {
  return (
    <section id="experience" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Experience &amp; Milestones</span>
        <h2 className="section-title">Real-world engineering &amp; impact</h2>
        <p className="section-subtitle">
          Production web systems, mobile engineering training, and competitive hackathon delivery.
        </p>
      </div>

      <div className="row g-4">
        {MILESTONES.map((item) => (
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

              <p className="mb-3">{item.summary}</p>

              {item.highlights.length > 0 && (
                <ul className="list-unstyled small mb-0 mt-auto d-flex flex-column gap-1">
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
              )}
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
