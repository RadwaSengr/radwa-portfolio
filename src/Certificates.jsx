const CERTIFICATIONS = [
  {
    icon: 'fa-solid fa-trophy',
    title: 'Certificate of Excellence | Best Participant | AI Hackathons (Top 5 Teams)',
    issuer: 'Instant Software Solutions',
    date: 'Aug 2026',
  },
  {
    icon: 'fa-solid fa-code',
    title: 'Front-end Bootcamp (35 hours)',
    issuer: 'Creativa Hub Damanhour',
    date: 'Sep 2026',
  },
  {
    icon: 'fa-solid fa-robot',
    title: 'Certificate of Participation | GenAI Open Agent Hackathon 2026 (Team ReNova)',
    issuer: 'GenAI.Works',
    date: 'Oct 2026',
  },
  {
    icon: 'fa-solid fa-certificate',
    title: 'CS50x: Introduction to Computer Science (162 hours)',
    issuer: 'Harvard University / ITI',
    date: 'Jul – Aug 2024',
  },
];

function Certificates() {
  return (
    <section id="certificates" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Certifications &amp; Training</span>
        <h2 className="section-title">Credentials &amp; Hackathons</h2>
        <p className="section-subtitle">
          Verified technical training, computer science foundations, and national hackathon awards.
        </p>
      </div>

      <div className="row g-4">
        {CERTIFICATIONS.map((item) => (
          <div className="col-md-6" key={item.title}>
            <article className="surface-card surface-card--interactive p-4 h-100 d-flex align-items-start justify-content-between gap-3">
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
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
