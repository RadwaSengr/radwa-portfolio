import { PROFILE } from './data/profile';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="py-4 border-top mt-auto"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div
        className="container d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 text-center text-sm-start"
        style={{ maxWidth: '1160px' }}
      >
        <p className="mb-0 small">
          © {currentYear} <strong>{PROFILE.name}</strong>. All rights reserved.
        </p>
        <p className="mb-0 small text-primary fw-semibold">
          {PROFILE.title} · {PROFILE.stackSubtitle}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
