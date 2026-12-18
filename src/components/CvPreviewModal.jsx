import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CV_FILE_NAME, CV_META, CV_URL, PROFILE } from '../data/profile';

const cvPreviewAssets = import.meta.glob('../assets/cv-preview.{png,webp,jpg,jpeg}', {
  eager: true,
  import: 'default',
});
const optionalPreviewImage = Object.values(cvPreviewAssets)[0] ?? null;

function detectMobileOrTouchPdfFallback() {
  if (typeof window === 'undefined') return false;
  const isSmallViewport = window.matchMedia('(max-width: 767.98px)').matches;
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '';
  const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
  const isIpadOs =
    typeof navigator !== 'undefined' &&
    navigator.platform === 'MacIntel' &&
    navigator.maxTouchPoints > 1;
  return isSmallViewport || isMobileUa || isIpadOs;
}

function CvPreviewModal({ isOpen, onClose }) {
  const [isMobileFallback, setIsMobileFallback] = useState(detectMobileOrTouchPdfFallback);
  const [isIframeLoading, setIsIframeLoading] = useState(true);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    const updateViewportMode = () => {
      setIsMobileFallback(detectMobileOrTouchPdfFallback());
    };
    window.addEventListener('resize', updateViewportMode);
    return () => window.removeEventListener('resize', updateViewportMode);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className="cv-modal-backdrop"
      role="presentation"
      onClick={handleBackdropClick}
    >
      <div
        className={`cv-modal-shell ${isMobileFallback ? 'cv-modal-shell--mobile' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-preview-title"
      >
        {/* Header Toolbar */}
        <div className="cv-modal-header">
          <div className="d-flex align-items-center gap-2 gap-sm-3 min-w-0">
            <div className="cv-modal-icon" aria-hidden="true">
              <i className="fa-regular fa-file-pdf"></i>
            </div>
            <div className="min-w-0">
              <h2 id="cv-preview-title" className="h6 mb-0 text-truncate fw-bold">
                {PROFILE.shortName} — CV
              </h2>
              <div className="cv-modal-meta">
                {CV_META.format} · {CV_META.pages} · {CV_META.updated}
              </div>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 flex-shrink-0">
            {!isMobileFallback && (
              <>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-primary"
                >
                  <i className="fa-solid fa-arrow-up-right-from-square me-1" aria-hidden="true"></i>
                  <span className="d-none d-md-inline">Open in New Tab</span>
                  <span className="d-md-none">Open</span>
                </a>
                <a
                  href={CV_URL}
                  download={CV_FILE_NAME}
                  className="btn btn-sm btn-primary"
                >
                  <i className="fa-solid fa-file-arrow-down me-1" aria-hidden="true"></i>
                  <span className="d-none d-md-inline">Download CV</span>
                  <span className="d-md-none">Save</span>
                </a>
              </>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              className="cv-modal-close"
              onClick={onClose}
              aria-label="Close CV preview"
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        {/* Body: Desktop PDF iframe vs Mobile Native Resume Card */}
        {!isMobileFallback ? (
          <>
            <div className="cv-modal-iframe-wrap">
              {isIframeLoading && (
                <div className="cv-modal-shimmer" aria-live="polite">
                  <div className="spinner-border text-primary spinner-border-sm me-2" role="status">
                    <span className="visually-hidden">Loading PDF preview...</span>
                  </div>
                  <span>Loading resume preview...</span>
                </div>
              )}
              <iframe
                src={`${CV_URL}#view=FitH&toolbar=0&navpanes=0`}
                title="Radwa Usama Sengr Resume PDF Preview"
                className="cv-modal-iframe"
                onLoad={() => setIsIframeLoading(false)}
              />
            </div>

            <div className="cv-modal-footer">
              <span className="small">
                Can&apos;t see the preview?{' '}
                <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="fw-semibold">
                  Open PDF in a new tab
                </a>{' '}
                or{' '}
                <a href={CV_URL} download={CV_FILE_NAME} className="fw-semibold">
                  download it directly
                </a>
                .
              </span>
            </div>
          </>
        ) : (
          <div className="cv-mobile-body">
            {optionalPreviewImage ? (
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-mobile-thumb-link"
              >
                <img
                  src={optionalPreviewImage}
                  alt="Preview thumbnail of Radwa Usama Sengr's resume"
                  className="cv-mobile-thumb"
                />
                <span className="cv-mobile-thumb-cue">
                  <i className="fa-solid fa-magnifying-glass-plus me-1" aria-hidden="true"></i>
                  Tap to open full PDF
                </span>
              </a>
            ) : (
              <div className="cv-mobile-summary-card">
                <div className="d-flex align-items-center justify-content-between gap-2 mb-2 flex-wrap">
                  <span className="timeline-badge">
                    {CV_META.format} · {CV_META.pages} · Updated {CV_META.updated}
                  </span>
                </div>
                <h3 className="h5 mb-1">{PROFILE.name}</h3>
                <p className="small fw-semibold text-primary mb-2">{CV_META.role}</p>
                <p className="small mb-3">
                  <i className="fa-solid fa-location-dot me-1 text-primary" aria-hidden="true"></i>
                  {PROFILE.location}
                </p>
                <ul className="list-unstyled small mb-0 d-flex flex-column gap-2">
                  {PROFILE.highlights.map((item) => (
                    <li key={item} className="d-flex align-items-start gap-2">
                      <i
                        className="fa-solid fa-circle-check text-primary mt-1"
                        aria-hidden="true"
                      ></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="cv-mobile-actions">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-100 cv-mobile-cta"
              >
                <i className="fa-solid fa-arrow-up-right-from-square me-2" aria-hidden="true"></i>
                Open Full PDF
              </a>
              <a
                href={CV_URL}
                download={CV_FILE_NAME}
                className="btn btn-navy w-100 cv-mobile-cta"
              >
                <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
                Download CV
              </a>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default CvPreviewModal;
