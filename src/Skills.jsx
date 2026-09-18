import React, { useState } from 'react';

function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = {
    languages: {
      title: 'Programming Languages',
      icon: 'fa-code',
      items: [
        ['JavaScript', 'fa-brands fa-js text-warning'],
        ['TypeScript', 'fa-solid fa-code text-info'],
        ['C#', 'fa-solid fa-hashtag text-purple'],
        ['C++', 'fa-solid fa-c text-primary'],
        ['Java', 'fa-brands fa-java text-danger'],
        ['Python', 'fa-brands fa-python text-warning'],
      ]
    },
    frontend: {
      title: 'Frontend Basics & Frameworks',
      icon: 'fa-laptop-code',
      items: [
        ['HTML5', 'fa-brands fa-html5 text-danger'],
        ['CSS3', 'fa-brands fa-css3-alt text-primary'],
        ['React', 'fa-brands fa-react text-info'],
        ['Next.js', 'fa-solid fa-n text-body'],
        ['Bootstrap', 'fa-brands fa-bootstrap text-purple'],
        ['Responsive Web Design', 'fa-solid fa-mobile-screen text-success'],
        ['Web Development', 'fa-solid fa-globe text-primary'],
      ]
    },
    backend: {
      title: 'Backend & DB',
      icon: 'fa-server',
      items: [
        ['REST APIs', 'fa-solid fa-gears text-warning'],
        ['.NET Basics', 'fa-solid fa-network-wired text-primary'],
        ['MS SQL Server', 'fa-solid fa-database text-danger'],
        ['MySQL', 'fa-solid fa-database text-info'],
      ]
    },
    tools: {
      title: 'Tools & Concepts',
      icon: 'fa-wrench',
      items: [
        ['Git & GitHub', 'fa-brands fa-github text-body'],
        ['VS Code', 'fa-solid fa-code text-primary'],
        ['Postman', 'fa-solid fa-paper-plane text-warning'],
        ['OOP', 'fa-solid fa-cubes-stacked text-success'],
      ]
    },
    soft: {
      title: 'Soft Skills',
      icon: 'fa-users',
      items: [
        ['Problem Solving', 'fa-solid fa-puzzle-piece text-warning'],
        ['Teamwork', 'fa-solid fa-people-group text-info'],
        ['Communication', 'fa-solid fa-comments text-success'],
        ['Adaptability', 'fa-solid fa-sliders text-primary'],
        ['Fast Learning', 'fa-solid fa-bolt text-warning'],
        ['Work Ethic', 'fa-solid fa-briefcase text-secondary'],
        ['Time Management', 'fa-solid fa-clock text-danger'],
        ['Presentation', 'fa-solid fa-display text-primary']
      ]
    }
  };

  const getAllSkills = () => {
    let all = [];
    Object.values(categories).forEach(cat => {
      all = [...all, ...cat.items];
    });
    return all;
  };

  const getDisplayedSkills = () => {
    if (activeTab === 'all') return getAllSkills();
    return categories[activeTab] ? categories[activeTab].items : [];
  };

  return (
    <section id="skills" className="py-5 my-5">
      <div className="container">
        
        {/* Header Section */}
        <div className="text-center mb-5">
          <span 
            className="badge fw-semibold px-3 py-2 rounded-pill mb-2"
            style={{ backgroundColor: 'var(--accent-bg)', color: 'var(--accent)' }}
          >
            My Expertise
          </span>
          <h2 className="fw-bold display-6" style={{ color: 'var(--text-h)' }}>Skills & Technologies</h2>
          <p style={{ color: 'var(--text)', maxWidth: '600px' }} className="mx-auto">
            A overview of the technical tools, frameworks, and personal skills I use to build web applications.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
          <button
            onClick={() => setActiveTab('all')}
            className={`btn btn-sm px-3 py-2 rounded-pill fw-bold ${
              activeTab === 'all' ? 'btn-primary' : 'btn-outline-primary'
            }`}
          >
            <i className="fa-solid fa-border-all me-2"></i>All Skills
          </button>

          {Object.keys(categories).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`btn btn-sm px-3 py-2 rounded-pill fw-bold ${
                activeTab === key ? 'btn-primary' : 'btn-outline-primary'
              }`}
            >
              <i className={`fa-solid ${categories[key].icon} me-2`}></i>
              {categories[key].title}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="row g-3 justify-content-center">
          {getDisplayedSkills().map(([name, iconClass], index) => (
            <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={index}>
              <div 
                className="card skill-card card-hover border rounded-4 p-3 text-center d-flex flex-column align-items-center justify-content-center h-100"
                style={{ 
                  backgroundColor: 'var(--code-bg)', 
                  borderColor: 'var(--border)' 
                }}
              >
                <i className={`${iconClass} fs-1 mb-2`} aria-hidden="true"></i>
                <span className="fw-bold text-center" style={{ color: 'var(--text-h)', fontSize: '0.95rem' }}>
                  {name}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .text-purple {
          color: #6f42c1 !important;
        }
      `}</style>
    </section>
  );
}

export default Skills;