import { CERTIFICATIONS } from './data/certifications';

function Certificates({ onOpenCertificate }) {
  return (
    <section id="certificates" className="portfolio-section">
      <div className="section-header text-center">
        <span className="section-eyebrow">Certifications &amp; Training</span>
        <h2 className="section-title">Credentials &amp; Hackathons</h2>
        <p className="section-subtitle">
          Verified technical training, computer science foundations, and national hackathon awards.
        </p>
      </div>

      <div className="row g-4">
        {CERTIFICATIONS.map((item) => {
          const isPdf = item.type === 'pdf';
          const isImage = item.type === 'image';

          return (
            <div className="col-md-6" key={item.id}>
              <article className="surface-card surface-card--interactive cert-card h-100 d-flex flex-column overflow-hidden">
                {/* Thumbnail / Styled PDF Preview Banner */}
                <button
                  type="button"
                  className="cert-thumb-trigger"
                  onClick={() => onOpenCertificate?.(item)}
                  aria-label={`Preview ${item.title}`}
                >
                  {isImage || item.previewImage ? (
                    <div className="cert-thumb-frame">
                      <img
                        src={item.previewImage || item.url}
                        alt={item.imageAlt || `${item.title} preview`}
                        className="cert-thumb-img"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  ) : (
                    <div className="cert-thumb-frame cert-thumb-frame--pdf">
                      <div className="cert-pdf-banner">
                        <div className="d-flex align-items-center justify-content-between gap-2 w-100">
                          <span className="cert-pdf-tag">
                            <i className="fa-regular fa-file-pdf me-1" aria-hidden="true"></i>
                            PDF Certificate
                          </span>
                          <span className="cert-pdf-category">{item.category}</span>
                        </div>
                        <div className="cert-pdf-emblem" aria-hidden="true">
                          <i className={item.icon}></i>
                        </div>
                        <div className="cert-pdf-caption">
                          <span className="cert-pdf-title">{item.shortTitle}</span>
                          {item.highlight && (
                            <span className="cert-pdf-highlight">{item.highlight}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </button>

                {/* Card Body */}
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-2">
                    <span className="small text-primary fw-semibold d-inline-flex align-items-center gap-1">
                      <i className={item.icon} aria-hidden="true"></i>
                      {item.duration || item.category}
                    </span>
                    <span className="timeline-badge flex-shrink-0">{item.dateBadge}</span>
                  </div>

                  <h3 className="h5 mb-1">{item.title}</h3>
                  <p className="small fw-semibold text-body-secondary mb-2">{item.issuer}</p>

                  {item.highlight && (
                    <p className="small text-primary mb-2">{item.highlight}</p>
                  )}

                  {item.refLabel && (
                    <p className="small text-body-secondary mb-3">{item.refLabel}</p>
                  )}

                  <div className="d-flex align-items-center gap-2 mt-auto pt-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-primary flex-grow-1"
                      onClick={() => onOpenCertificate?.(item)}
                    >
                      <i
                        className={`me-1 ${isPdf ? 'fa-regular fa-file-pdf' : 'fa-regular fa-eye'}`}
                        aria-hidden="true"
                      ></i>
                      View Certificate
                    </button>
                    <a
                      href={item.url}
                      download={item.downloadName}
                      className="btn btn-sm btn-outline-primary"
                      aria-label={`Download ${item.title}`}
                      title="Download certificate"
                    >
                      <i className="fa-solid fa-download" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Certificates;
