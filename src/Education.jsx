function Education() {
  return (
    <section id="education" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Education</span>
        <h2 className="section-title">Academic Background</h2>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-9">
          <article className="surface-card surface-card--interactive p-4 p-md-5">
            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3">
              <div className="d-flex align-items-center gap-3">
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                  style={{
                    width: '3rem',
                    height: '3rem',
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                  }}
                  aria-hidden="true"
                >
                  <i className="fa-solid fa-graduation-cap fs-4"></i>
                </div>
                <div>
                  <h3 className="h4 mb-1">Bachelor of Business Information Systems (BIS)</h3>
                  <p className="mb-0 fw-semibold text-primary">
                    High Institute of Engineering and Technology (BHI), El Beheira, Egypt
                  </p>
                </div>
              </div>
              <span className="timeline-badge align-self-start align-self-md-center">
                Sep 2024 – Sep 2027 (expected)
              </span>
            </div>

            <div className="d-flex flex-wrap gap-2 mt-3">
              {[
                'Web Technologies',
                'Systems Analysis (ERD, DFD, UML)',
                'Object-Oriented Programming',
                'Database Systems (SQL)',
                'Business Intelligence',
              ].map((course) => (
                <span key={course} className="tech-pill">
                  {course}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Education;
