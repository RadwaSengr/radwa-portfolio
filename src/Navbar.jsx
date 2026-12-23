import { useEffect, useState } from 'react';
import rsLogo from './assets/rs-logo.png';

const NAV_LINKS = [
  ['about', 'About'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['certificates', 'Credentials'],
  ['contact', 'Contact'],
];

function Navbar({ toggleTheme, theme }) {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const closeNav = () => setIsNavOpen(false);

  useEffect(() => {
    const sectionIds = ['home', ...NAV_LINKS.map(([id]) => id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNavOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsNavOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isNavOpen]);

  return (
    <header className="sticky-top">
      <nav className="navbar navbar-expand-lg site-navbar py-2" aria-label="Primary navigation">
        <div className="container" style={{ maxWidth: '1160px' }}>
          <a
            className="navbar-brand brand-mark"
            href="#home"
            onClick={closeNav}
            aria-label="Radwa Sengr - Back to top"
          >
            <span className="brand-mark__badge" aria-hidden="true">
              <img src={rsLogo} alt="" width="36" height="36" decoding="async" />
            </span>
            <span>Radwa Sengr</span>
          </a>

          <div className="d-flex align-items-center gap-2 ms-auto order-lg-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={theme === 'dark'}
            >
              <i
                className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}
                aria-hidden="true"
              ></i>
            </button>

            <button
              className="navbar-toggler border-0 shadow-none"
              type="button"
              onClick={() => setIsNavOpen((open) => !open)}
              aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isNavOpen}
              aria-controls="primary-nav-menu"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>

          <div
            id="primary-nav-menu"
            className={`collapse navbar-collapse order-lg-2 ${isNavOpen ? 'show' : ''}`}
          >
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
              {NAV_LINKS.map(([id, label]) => {
                const isActive = activeSection === id;
                return (
                  <li className="nav-item" key={id}>
                    <a
                      className={`nav-link site-nav-link ${isActive ? 'is-active' : ''}`}
                      href={`#${id}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={closeNav}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
