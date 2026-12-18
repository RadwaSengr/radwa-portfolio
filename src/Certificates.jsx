const CREDENTIALS = [
  {
    icon: 'fa-solid fa-trophy',
    title: '4th Place — AI Hackathon (Out of 25 Teams)',
    issuer: 'Instant Software Solutions, Orange Digital Center Egypt, Creativa, ITIDA & TIEC',
    date: 'August 2026',
    detail:
      'Awarded 4th place as part of Team ReNova for designing and building the bilingual BreastCancerCare AI web application.',
  },
  {
    icon: 'fa-solid fa-mobile-screen-button',
    title: 'Flutter Mobile Development Internship',
    issuer: 'NEXTGEN Institute',
    date: 'November 2026',
    detail:
      'Completed practical training in cross-platform mobile development using Flutter and Dart.',
  },
  {
    icon: 'fa-solid fa-laptop-code',
    title: 'CS50: Introduction to Computer Science',
    issuer: 'Harvard University',
    date: '2024',
    detail:
      'Foundational computer science coursework covering algorithms, data structures, C, Python, SQL, and web development.',
  },
  {
    icon: 'fa-solid fa-certificate',
    title: 'Introduction of Computer Science',
    issuer: 'ITI — Information Technology Institute',
    date: 'Summer 2024',
    detail:
      'Intensive summer program covering programming fundamentals and software problem solving.',
  },
];

function Certificates() {
  return (
    <section id="certificates" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Credentials &amp; Awards</span>
        <h2 className="section-title">Certificates &amp; Recognition</h2>
        <p className="section-subtitle">
          Verified training programs, computer science foundations, and competition awards.
        </p>
      </div>

      <div className="row g-4">
        {CREDENTIALS.map((item) => (
          <div className="col-md-6" key={item.title}>
            <article className="surface-card surface-card--interactive p-4 h-100 d-flex flex-column">
              <div className="d-flex align-items-start justify-content-between gap-3 mb-2">
                <div className="d-flex align-items-start gap-3">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                    style={{
                      width: '2.5rem',
                      height: '2.5rem',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                    aria-hidden="true"
                  >
                    <i className={item.icon}></i>
                  </div>
                  <div>
                    <h3 className="h5 mb-1">{item.title}</h3>
                    <p className="text-primary fw-semibold small mb-0">{item.issuer}</p>
                  </div>
                </div>
                <span className="timeline-badge flex-shrink-0">{item.date}</span>
              </div>
              <p className="small mb-0 mt-2">{item.detail}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
