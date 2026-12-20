import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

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

/**
 * Shared, accessible document preview modal supporting both PDFs and images.
 *
 * Expected `documentItem` shape:
 * - title: string
 * - type: 'pdf' | 'image'
 * - url: string
 * - downloadName?: string
 * - meta?: string (single-line header metadata fallback)
 * - badges?: string[] (compact metadata pills in toolbar / mobile card)
 * - previewImage?: string | null (optional WebP/JPG preview for PDF mobile fallback)
 * - imageAlt?: string
 * - issuer?: string
 * - signatories?: string | null
 * - period?: string
 * - refLabel?: string | null
 * - summary?: string
 * - highlights?: string[]
 * - modules?: { name: string, hours: number }[]
 * - totalHours?: number
 * - icon?: string
 * - openLabel?: string
 * - downloadLabel?: string
 */
function DocumentPreviewModal({ isOpen, onClose, documentItem }) {
  const [isMobileFallback, setIsMobileFallback] = useState(detectMobileOrTouchPdfFallback);
  const [loadedUrl, setLoadedUrl] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const updateViewportMode = () => {
      setIsMobileFallback(detectMobileOrTouchPdfFallback());
    };
    window.addEventListener('resize', updateViewportMode);
    return () => window.removeEventListener('resize', updateViewportMode);
  }, []);

  useEffect(() => {
    if (!isOpen || !documentItem) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = requestAnimationFrame(() => {
      try {
        dialogRef.current?.focus({ preventScroll: true });
      } catch {
        dialogRef.current?.focus();
      }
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
  }, [isOpen, documentItem, onClose]);

  if (!isOpen || !documentItem || typeof document === 'undefined') return null;

  const isPdf = documentItem.type === 'pdf';
  const isImage = documentItem.type === 'image';
  const isIframeLoading = isPdf && !isMobileFallback && loadedUrl !== documentItem.url;
  const downloadLabel =
    documentItem.downloadLabel || (isPdf ? 'Download PDF' : 'Download Image');
  const openLabel = documentItem.openLabel || (isPdf ? 'Open Full PDF' : 'Open Full Image');
  const headerIcon =
    documentItem.icon || (isPdf ? 'fa-regular fa-file-pdf' : 'fa-regular fa-image');
  const badges = Array.isArray(documentItem.badges) ? documentItem.badges : [];
  const totalModuleHours = Array.isArray(documentItem.modules)
    ? documentItem.modules.reduce((sum, mod) => sum + mod.hours, 0)
    : 0;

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
        ref={dialogRef}
        tabIndex={-1}
        className={`cv-modal-shell ${isPdf && isMobileFallback ? 'cv-modal-shell--mobile' : ''} ${
          isImage ? 'cv-modal-shell--image' : ''
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        {/* Header Toolbar */}
        <div className="cv-modal-header">
          <div className="cv-modal-header__main">
            <div className="cv-modal-icon" aria-hidden="true">
              <i className={headerIcon}></i>
            </div>
            <div className="cv-modal-title-wrap">
              <h2 id={titleId} className="cv-modal-title h6 mb-0 fw-bold">
                {documentItem.title}
              </h2>
              {badges.length > 0 ? (
                <div className="cv-modal-badges d-flex align-items-center flex-wrap gap-1 mt-1">
                  {badges.map((badge) => (
                    <span key={badge} className="doc-modal-badge">
                      {badge}
                    </span>
                  ))}
                </div>
              ) : documentItem.meta ? (
                <div className="cv-modal-meta">{documentItem.meta}</div>
              ) : null}
            </div>
          </div>

          <div className="cv-modal-header__actions d-flex align-items-center gap-2 flex-shrink-0">
            {!(isPdf && isMobileFallback) && (
              <>
                <a
                  href={documentItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-sm btn-outline-primary d-none d-sm-inline-flex align-items-center"
                >
                  <i
                    className="fa-solid fa-arrow-up-right-from-square me-1"
                    aria-hidden="true"
                  ></i>
                  <span className="d-none d-md-inline">{openLabel}</span>
                  <span className="d-md-none">Open</span>
                </a>
                <a
                  href={documentItem.url}
                  download={documentItem.downloadName || true}
                  className="btn btn-sm btn-primary d-none d-sm-inline-flex align-items-center"
                >
                  <i className="fa-solid fa-file-arrow-down me-1" aria-hidden="true"></i>
                  <span className="d-none d-md-inline">Download</span>
                  <span className="d-md-none">Save</span>
                </a>
              </>
            )}

            <button
              ref={closeButtonRef}
              type="button"
              className="cv-modal-close"
              onClick={onClose}
              aria-label={`Close preview for ${documentItem.title}`}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
        </div>

        {/* Body */}
        {isPdf && !isMobileFallback && (
          <>
            <div className="cv-modal-iframe-wrap">
              {isIframeLoading && (
                <div className="cv-modal-shimmer" aria-live="polite">
                  <div
                    className="spinner-border text-primary spinner-border-sm me-2"
                    role="status"
                  >
                    <span className="visually-hidden">Loading PDF preview...</span>
                  </div>
                  <span>Loading document preview...</span>
                </div>
              )}
              <iframe
                key={documentItem.url}
                src={`${documentItem.url}#view=FitH&toolbar=0&navpanes=0`}
                title={`${documentItem.title} PDF Preview`}
                className="cv-modal-iframe"
                onLoad={() => setLoadedUrl(documentItem.url)}
              />
            </div>

            <div className="cv-modal-footer">
              <span className="small">
                {documentItem.refLabel ? (
                  <>
                    <span className="fw-semibold text-body">{documentItem.refLabel}</span>
                    {' · '}
                  </>
                ) : null}
                Can&apos;t see the preview?{' '}
                <a
                  href={documentItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fw-semibold"
                >
                  Open PDF in a new tab
                </a>{' '}
                or{' '}
                <a
                  href={documentItem.url}
                  download={documentItem.downloadName || true}
                  className="fw-semibold"
                >
                  download it directly
                </a>
                .
              </span>
            </div>
          </>
        )}

        {isPdf && isMobileFallback && (
          <div className="cv-mobile-body">
            {documentItem.previewImage ? (
              <a
                href={documentItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cv-mobile-thumb-link"
                aria-label={`${openLabel} — ${documentItem.title}`}
              >
                <img
                  src={documentItem.previewImage}
                  alt={documentItem.imageAlt || `Preview thumbnail of ${documentItem.title}`}
                  className="cv-mobile-thumb"
                />
              </a>
            ) : (
              <div className="cv-mobile-summary-card">
                {documentItem.period && (
                  <div className="mb-2">
                    <span className="timeline-badge">{documentItem.period}</span>
                  </div>
                )}
                <h3 className="h5 mb-1">{documentItem.heading || documentItem.title}</h3>
                {documentItem.issuer && (
                  <p className="small fw-semibold text-primary mb-2">{documentItem.issuer}</p>
                )}
                {documentItem.location && (
                  <p className="small mb-2">
                    <i className="fa-solid fa-location-dot me-1 text-primary" aria-hidden="true"></i>
                    {documentItem.location}
                  </p>
                )}
                {documentItem.refLabel && (
                  <p className="small text-body-secondary mb-2">
                    <i className="fa-solid fa-hashtag me-1 text-primary" aria-hidden="true"></i>
                    {documentItem.refLabel}
                  </p>
                )}
                {documentItem.summary && (
                  <p className="small mb-2">{documentItem.summary}</p>
                )}
                {documentItem.signatories && (
                  <p className="small text-body-secondary mb-0">{documentItem.signatories}</p>
                )}
                {Array.isArray(documentItem.highlights) && documentItem.highlights.length > 0 && (
                  <ul className="list-unstyled small mb-0 mt-2 d-flex flex-column gap-2">
                    {documentItem.highlights.map((item) => (
                      <li key={item} className="d-flex align-items-start gap-2">
                        <i
                          className="fa-solid fa-circle-check text-primary mt-1"
                          aria-hidden="true"
                        ></i>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="cv-mobile-actions">
              <a
                href={documentItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-100 cv-mobile-cta"
              >
                <i className="fa-solid fa-arrow-up-right-from-square me-2" aria-hidden="true"></i>
                {openLabel}
              </a>
              <a
                href={documentItem.url}
                download={documentItem.downloadName || true}
                className="btn btn-navy w-100 cv-mobile-cta"
              >
                <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
                {downloadLabel}
              </a>
            </div>
          </div>
        )}

        {isImage && (
          <>
            <div className="doc-modal-image-body">
              <div className="doc-modal-image-frame">
                <img
                  src={documentItem.url}
                  alt={documentItem.imageAlt || documentItem.title}
                  className="doc-modal-image"
                />
              </div>

              {(documentItem.issuer || documentItem.signatories || documentItem.refLabel) && (
                <div className="doc-modal-details-meta">
                  {documentItem.issuer && (
                    <div className="small fw-semibold text-primary">{documentItem.issuer}</div>
                  )}
                  <div className="small text-body-secondary d-flex flex-wrap gap-2 mt-1">
                    {documentItem.period && <span>{documentItem.period}</span>}
                    {documentItem.refLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{documentItem.refLabel}</span>
                      </>
                    )}
                    {documentItem.signatories && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{documentItem.signatories}</span>
                      </>
                    )}
                  </div>
                </div>
              )}

              {Array.isArray(documentItem.modules) && documentItem.modules.length > 0 && (
                <details className="doc-modal-modules mt-3">
                  <summary className="doc-modal-modules-summary">
                    <span>
                      <i className="fa-solid fa-list-check me-2 text-primary" aria-hidden="true"></i>
                      Course Module Breakdown ({documentItem.modules.length} modules ·{' '}
                      {totalModuleHours} hours)
                    </span>
                    <i className="fa-solid fa-chevron-down doc-modal-chevron" aria-hidden="true"></i>
                  </summary>
                  <div className="table-responsive mt-2">
                    <table className="table table-sm mb-0 doc-modal-modules-table">
                      <thead>
                        <tr>
                          <th scope="col">Course Title</th>
                          <th scope="col" className="text-end">
                            Hours
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {documentItem.modules.map((mod) => (
                          <tr key={mod.name}>
                            <td>{mod.name}</td>
                            <td className="text-end fw-semibold">{mod.hours}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr>
                          <th scope="row">Total</th>
                          <th className="text-end">{totalModuleHours}</th>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </details>
              )}

              <div className="cv-mobile-actions d-sm-none mt-3">
                <a
                  href={documentItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-100 cv-mobile-cta"
                >
                  <i
                    className="fa-solid fa-arrow-up-right-from-square me-2"
                    aria-hidden="true"
                  ></i>
                  {openLabel}
                </a>
                <a
                  href={documentItem.url}
                  download={documentItem.downloadName || true}
                  className="btn btn-navy w-100 cv-mobile-cta"
                >
                  <i className="fa-solid fa-file-arrow-down me-2" aria-hidden="true"></i>
                  {downloadLabel}
                </a>
              </div>
            </div>

            <div className="cv-modal-footer d-none d-sm-block">
              <span className="small">
                Viewing full uncropped certificate ·{' '}
                <a
                  href={documentItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fw-semibold"
                >
                  Open full image
                </a>{' '}
                or{' '}
                <a
                  href={documentItem.url}
                  download={documentItem.downloadName || true}
                  className="fw-semibold"
                >
                  download it directly
                </a>
                .
              </span>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}

export default DocumentPreviewModal;
