function About() {
  const focusAreas = [
    'Production React & Next.js UI Architecture',
    'TypeScript & Component Design Systems',
    'Enterprise Dashboards & Workflow Automation',
    'Accessible, Mobile-First Web Experiences',
  ];

  return (
    <section id="about" className="portfolio-section">
      <div className="surface-card p-4 p-md-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">
              Engineering interfaces that simplify real-world operations
            </h2>
            <p className="mb-3">
              I&apos;m <strong>Radwa Usama Sengr</strong>, a Front-End Software Engineer and
              Business Information Systems (BIS) senior (Class of 2027). I combine software
              engineering with systems analysis to build structured, maintainable web applications.
            </p>
            <p className="mb-0">
              From replacing manual spreadsheets with internal operations platforms to shipping
              hackathon-winning AI healthcare apps and BI-driven tourism systems, I focus on clean
              architecture, responsive layouts, and measurable usability.
            </p>
          </div>

          <div className="col-lg-5">
            <div
              className="p-4 rounded-4 border h-100"
              style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
            >
              <h3 className="h6 text-uppercase fw-bold text-primary mb-3">Core Engineering Focus</h3>
              <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
                {focusAreas.map((item) => (
                  <li key={item} className="d-flex align-items-start gap-2">
                    <i
                      className="fa-solid fa-circle-check text-primary mt-1"
                      aria-hidden="true"
                    ></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="d-flex flex-wrap gap-2">
                <a
                  href="https://github.com/RadwaSengr"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-brands fa-github me-2" aria-hidden="true"></i>
                  GitHub Profile
                </a>
                <a
                  href="https://www.linkedin.com/in/radwa-s-2b4079306"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-brands fa-linkedin-in me-2" aria-hidden="true"></i>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
