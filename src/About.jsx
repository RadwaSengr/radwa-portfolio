import { CV_FILE_NAME, CV_URL, PROFILE } from './data/profile';

function About({ onOpenCv }) {
  const focusAreas = [
    'Bilingual (AR/EN) & RTL Layouts in React, Next.js & TypeScript',
    'Modular Role-Based Dashboards & Validated Workflow Forms',
    'Full-Stack Integration with JWT Auth, Express APIs & SQLite',
    'Responsive UI/UX from Figma Prototypes & Systems Analysis',
  ];

  return (
    <section id="about" className="portfolio-section">
      <div className="surface-card p-4 p-md-5">
        <div className="row g-4 align-items-center">
          <div className="col-lg-7">
            <span className="section-eyebrow">About Me</span>
            <h2 className="section-title">
              Building bilingual, responsive web interfaces &amp; real-world systems
            </h2>
            <p className="mb-3">
              I&apos;m <strong>{PROFILE.name}</strong>, a {PROFILE.title} based in{' '}
              <strong>{PROFILE.location}</strong> and a Business Information Systems undergraduate
              (graduating September 2027).
            </p>
            <p className="mb-0">
              I build bilingual, responsive interfaces in React, Next.js, TypeScript, and
              JavaScript, and go beyond the interface with JWT authentication, Express APIs, and
              SQLite schemas. I placed in the Top 5 of a national AI hackathon and led Team ReNova
              in the GenAI Open Agent Hackathon.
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
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-brands fa-github me-2" aria-hidden="true"></i>
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-brands fa-linkedin-in me-2" aria-hidden="true"></i>
                  LinkedIn
                </a>
                <button type="button" onClick={onOpenCv} className="btn btn-sm btn-navy">
                  <i className="fa-regular fa-eye me-2" aria-hidden="true"></i>
                  View CV
                </button>
                <a href={CV_URL} download={CV_FILE_NAME} className="btn btn-sm btn-outline-primary">
                  <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
                  Download CV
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
