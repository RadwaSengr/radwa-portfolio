import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { CV_FILE_NAME, CV_URL, PROFILE } from './data/profile';

const SOCIAL_LINKS = [
  {
    label: 'Email',
    href: `mailto:${PROFILE.email}`,
    icon: 'fa-solid fa-envelope',
    external: false,
  },
  {
    label: 'LinkedIn',
    href: PROFILE.linkedin,
    icon: 'fa-brands fa-linkedin-in',
    external: true,
  },
  {
    label: 'GitHub',
    href: PROFILE.github,
    icon: 'fa-brands fa-github',
    external: true,
  },
];

function Contact({ onOpenCv }) {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ user_name: '', user_email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const isEmailJsConfigured = Boolean(
    serviceId &&
      templateId &&
      publicKey &&
      serviceId !== 'YOUR_SERVICE_ID' &&
      templateId !== 'YOUR_TEMPLATE_ID' &&
      publicKey !== 'YOUR_PUBLIC_KEY'
  );

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (form && !form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!isEmailJsConfigured) {
      const subject = encodeURIComponent(
        `Portfolio Inquiry from ${formData.user_name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.user_name.trim()}\nEmail: ${formData.user_email.trim()}\n\n${formData.message.trim()}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: 'info',
        message: `Opening your email client to send this message to ${PROFILE.email}. You can also copy the email address above.`,
      });
      return;
    }

    setLoading(true);
    setStatus({ type: 'idle', message: '' });

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setStatus({
          type: 'success',
          message: `Thank you, ${formData.user_name || 'Friend'}! Your message has been sent.`,
        });
        setFormData({ user_name: '', user_email: '', message: '' });
        setLoading(false);
      })
      .catch(() => {
        setStatus({
          type: 'error',
          message: `Could not send via form right now. Please email me directly at ${PROFILE.email}.`,
        });
        setLoading(false);
      });
  };

  return (
    <section id="contact" className="portfolio-section">
      <div className="surface-card p-4 p-md-5">
        <div className="section-header text-center mb-4">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            {PROFILE.location} · Open to frontend developer roles, internships, and collaborative web
            projects.
          </p>
        </div>

        <div
          className="contact-socials d-flex flex-wrap justify-content-center gap-2 mb-4"
          aria-label="Contact and social links"
        >
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noreferrer' : undefined}
              className="btn btn-sm btn-outline-primary rounded-pill px-3 py-2"
            >
              <i className={`${link.icon} me-2`} aria-hidden="true"></i>
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenCv}
            className="btn btn-sm btn-outline-primary rounded-pill px-3 py-2"
          >
            <i className="fa-regular fa-eye me-2" aria-hidden="true"></i>
            View CV
          </button>

          <a
            href={CV_URL}
            download={CV_FILE_NAME}
            className="btn btn-sm btn-outline-primary rounded-pill px-3 py-2"
          >
            <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
            Download CV
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="btn btn-sm btn-navy rounded-pill px-3 py-2"
            aria-live="polite"
          >
            <i
              className={`fa-solid ${copied ? 'fa-check' : 'fa-copy'} me-2`}
              aria-hidden="true"
            ></i>
            {copied ? 'Email Copied!' : `Copy ${PROFILE.email}`}
          </button>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="col-lg-8 mx-auto p-4 rounded-4 border"
          style={{ backgroundColor: 'var(--surface-subtle)', borderColor: 'var(--border)' }}
        >
          {status.type === 'success' && (
            <div className="alert alert-success mb-3" role="status">
              {status.message}
            </div>
          )}
          {status.type === 'info' && (
            <div className="alert alert-info mb-3" role="status">
              {status.message}
            </div>
          )}
          {status.type === 'error' && (
            <div className="alert alert-danger mb-3" role="alert">
              {status.message}
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="contact-name" className="form-label fw-semibold">
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="user_name"
              autoComplete="name"
              className="form-control"
              placeholder="Enter your name"
              value={formData.user_name}
              onChange={handleChange}
              minLength={2}
              required
            />
            <div className="field-error">Please enter your name (at least 2 characters).</div>
          </div>

          <div className="mb-3">
            <label htmlFor="contact-email" className="form-label fw-semibold">
              Your Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="user_email"
              autoComplete="email"
              className="form-control"
              placeholder="name@example.com"
              value={formData.user_email}
              onChange={handleChange}
              required
            />
            <div className="field-error">Please enter a valid email address (e.g. you@example.com).</div>
          </div>

          <div className="mb-4">
            <label htmlFor="contact-message" className="form-label fw-semibold">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="form-control"
              rows="4"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              minLength={10}
              required
            ></textarea>
            <div className="field-error">Please enter a message (at least 10 characters).</div>
          </div>

          <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
            {loading ? (
              'Sending...'
            ) : isEmailJsConfigured ? (
              <>
                <i className="fa-solid fa-paper-plane me-2" aria-hidden="true"></i>
                Send Message
              </>
            ) : (
              <>
                <i className="fa-solid fa-envelope-open-text me-2" aria-hidden="true"></i>
                Compose Email
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
