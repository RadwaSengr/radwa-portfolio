import profilePic from './assets/Radwa-Sengr.jpeg';

const CV_HREF = `${import.meta.env.BASE_URL}Radwa%20Usama%20Sengr%20-%20CV%20(1).pdf`;

function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-card p-4 p-md-5">
        <div className="row align-items-center g-4 flex-column-reverse flex-lg-row">
          <div className="col-lg-7 text-center text-lg-start">
            <div className="hero-role-pill">
              <span className="hero-role-pill__dot" aria-hidden="true"></span>
              <span>Front-End Software Engineer · BIS Senior (Class of 2027)</span>
            </div>

            <h1 className="hero-title">
              Radwa <span className="hero-title__accent">Sengr</span>
            </h1>

            <p className="hero-lead mx-auto mx-lg-0">
              Building real-world web systems with <strong>React</strong>, <strong>Next.js</strong>,
              and <strong>TypeScript</strong> — turning complex operational workflows, BI
              dashboards, and AI-powered tools into fast, accessible user interfaces.
            </p>

            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
              <a href="#projects" className="btn btn-primary px-4 py-2">
                <i className="fa-solid fa-layer-group me-2" aria-hidden="true"></i>
                View Projects
              </a>
              <a
                href={CV_HREF}
                download="Radwa_Usama_Sengr_CV.pdf"
                className="btn btn-navy px-4 py-2"
              >
                <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
                Download CV
              </a>
              <a href="#contact" className="btn btn-outline-primary px-4 py-2">
                <i className="fa-regular fa-envelope me-2" aria-hidden="true"></i>
                Contact Me
              </a>
            </div>

            <div className="hero-metrics text-start">
              <div>
                <div className="hero-metric__value">React · Next.js · TS</div>
                <div className="hero-metric__label">Core Front-End Stack</div>
              </div>
              <div>
                <div className="hero-metric__value">4th / 25 Teams</div>
                <div className="hero-metric__label">AI Hackathon 2026</div>
              </div>
              <div>
                <div className="hero-metric__value">BIS Class of 2027</div>
                <div className="hero-metric__label">Systems &amp; Engineering</div>
              </div>
            </div>
          </div>

          <div className="col-lg-5 text-center">
            <div className="profile-frame">
              <img
                src={profilePic}
                alt="Portrait of Radwa Usama Sengr, Front-End Software Engineer"
                width="260"
                height="260"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
