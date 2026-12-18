import { useState } from 'react';

const SKILL_CATEGORIES = {
  frontend: {
    title: 'Front-End',
    icon: 'fa-laptop-code',
    items: [
      { name: 'HTML5', icon: 'fa-brands fa-html5 text-danger' },
      { name: 'CSS3', icon: 'fa-brands fa-css3-alt text-primary' },
      { name: 'JavaScript (ES6+)', icon: 'fa-brands fa-js text-warning' },
      { name: 'TypeScript', icon: 'fa-solid fa-code text-info' },
      { name: 'React', icon: 'fa-brands fa-react text-info' },
      { name: 'Next.js', icon: 'fa-solid fa-n' },
      { name: 'Vite', icon: 'fa-solid fa-bolt text-warning' },
      { name: 'Tailwind CSS', icon: 'fa-solid fa-wind text-info' },
      { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap text-primary' },
    ],
  },
  mobileAndLanguages: {
    title: 'Mobile & Languages',
    icon: 'fa-code',
    items: [
      { name: 'Flutter', icon: 'fa-solid fa-mobile-screen-button text-info' },
      { name: 'Dart', icon: 'fa-solid fa-bullseye text-primary' },
      { name: 'Python', icon: 'fa-brands fa-python text-warning' },
      { name: 'C++', icon: 'fa-solid fa-c text-primary' },
      { name: 'C#', icon: 'fa-solid fa-hashtag text-primary' },
      { name: 'Java', icon: 'fa-brands fa-java text-danger' },
      { name: 'SQL', icon: 'fa-solid fa-database text-info' },
    ],
  },
  dataDesignTools: {
    title: 'Data, Design & Tools',
    icon: 'fa-screwdriver-wrench',
    items: [
      { name: 'Power BI', icon: 'fa-solid fa-chart-column text-warning' },
      { name: 'Git', icon: 'fa-brands fa-git-alt text-danger' },
      { name: 'GitHub', icon: 'fa-brands fa-github' },
      { name: 'Figma', icon: 'fa-brands fa-figma text-primary' },
      { name: 'Systems Analysis (ERD, DFD, UML)', icon: 'fa-solid fa-diagram-project text-success' },
    ],
  },
};

function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const displayedGroups =
    activeTab === 'all'
      ? Object.entries(SKILL_CATEGORIES)
      : [[activeTab, SKILL_CATEGORIES[activeTab]]];

  return (
    <section id="skills" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Technical Stack</span>
        <h2 className="section-title">Skills &amp; Technologies</h2>
        <p className="section-subtitle">
          Production front-end frameworks, mobile &amp; systems languages, and BI/design tooling.
        </p>
      </div>

      <div
        className="d-flex justify-content-center flex-wrap gap-2 mb-4"
        role="tablist"
        aria-label="Filter skills by category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'all'}
          onClick={() => setActiveTab('all')}
          className={`btn btn-sm px-3 py-2 rounded-pill ${
            activeTab === 'all' ? 'btn-primary' : 'btn-outline-primary'
          }`}
        >
          <i className="fa-solid fa-border-all me-2" aria-hidden="true"></i>
          All Categories
        </button>

        {Object.entries(SKILL_CATEGORIES).map(([key, category]) => (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === key}
            key={key}
            onClick={() => setActiveTab(key)}
            className={`btn btn-sm px-3 py-2 rounded-pill ${
              activeTab === key ? 'btn-primary' : 'btn-outline-primary'
            }`}
          >
            <i className={`fa-solid ${category.icon} me-2`} aria-hidden="true"></i>
            {category.title}
          </button>
        ))}
      </div>

      <div className="d-flex flex-column gap-4">
        {displayedGroups.map(([key, group]) => (
          <div className="surface-card p-4" key={key}>
            <h3 className="h6 text-uppercase fw-bold text-primary mb-3 d-flex align-items-center gap-2">
              <i className={`fa-solid ${group.icon}`} aria-hidden="true"></i>
              <span>{group.title}</span>
            </h3>
            <div className="row g-3">
              {group.items.map((skill) => (
                <div className="col-6 col-md-4 col-lg-3" key={skill.name}>
                  <div className="skill-chip h-100">
                    <i className={skill.icon} aria-hidden="true"></i>
                    <span>{skill.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
