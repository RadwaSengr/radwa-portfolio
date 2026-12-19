import profilePic from './assets/radwa-sengr.webp';
import { CV_FILE_NAME, CV_URL, PROFILE } from './data/profile';

function Home({ onOpenCv }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-card p-4 p-md-5">
        <div className="row align-items-center g-4 flex-column-reverse flex-lg-row">
          <div className="col-lg-7 text-center text-lg-start">
            <div className="hero-role-pill">
              <span className="hero-role-pill__dot" aria-hidden="true"></span>
              <span>
                {PROFILE.title} · {PROFILE.stackSubtitle} · BIS (Sep 2027)
              </span>
            </div>

            <h1 className="hero-title">
              Radwa Usama <span className="hero-title__accent">Sengr</span>
            </h1>

            <p className="hero-lead mx-auto mx-lg-0">
              Frontend developer and Business Information Systems undergraduate (graduating
              September 2027) building bilingual, responsive interfaces in <strong>React</strong>,{' '}
              <strong>Next.js</strong>, <strong>TypeScript</strong>, and <strong>JavaScript</strong>
              . Top 5 finalist in a national AI hackathon, and team lead of ReNova in the GenAI Open
              Agent Hackathon.
            </p>

            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-2 gap-sm-3">
              <a href="#projects" className="btn btn-primary px-4 py-2">
                <i className="fa-solid fa-layer-group me-2" aria-hidden="true"></i>
                View Projects
              </a>
              <button type="button" onClick={onOpenCv} className="btn btn-navy px-4 py-2">
                <i className="fa-regular fa-eye me-2" aria-hidden="true"></i>
                View CV
              </button>
              <a
                href={CV_URL}
                download={CV_FILE_NAME}
                className="btn btn-outline-primary px-3 py-2"
                aria-label="Download CV PDF"
                title="Download CV PDF"
              >
                <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
                Download CV
              </a>
              <a href="#contact" className="btn btn-outline-primary px-3 py-2">
                <i className="fa-regular fa-envelope me-2" aria-hidden="true"></i>
                Contact Me
              </a>
            </div>

            <div className="hero-metrics text-start">
              <div>
                <div className="hero-metric__value">React · Next.js · TS</div>
                <div className="hero-metric__label">Bilingual &amp; RTL Interfaces</div>
              </div>
              <div>
                <div className="hero-metric__value">Top 5 Finalist</div>
                <div className="hero-metric__label">National AI Hackathon &amp; ReNova Lead</div>
              </div>
              <div>
                <div className="hero-metric__value">JWT · Express · SQLite</div>
                <div className="hero-metric__label">Full-Stack Integration</div>
              </div>
            </div>
          </div>

          <div className="col-lg-5 text-center">
            <div
              className="profile-frame"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
            >
              <img
                src={profilePic}
                alt="Portrait of Radwa Usama Sengr, Frontend Developer"
                width="260"
                height="260"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                draggable={false}
              />
              <span className="profile-frame__shield" aria-hidden="true"></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
