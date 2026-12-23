import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  ExternalLink,
  FileText,
  X,
  CheckCircle2,
  Award,
} from 'lucide-react';
import type { PreviewDocument } from '../data/portfolioData';

interface DocumentPreviewModalProps {
  documentItem: PreviewDocument | null;
  onClose: () => void;
}

function useIsMobileOrTouch() {
  const [isMobileOrTouch, setIsMobileOrTouch] = useState(false);

  useEffect(() => {
    const check = () => {
      const narrow = window.matchMedia('(max-width: 767px)').matches;
      const ua = navigator.userAgent || '';
      const touchOS = /iPhone|iPad|iPod|Android/i.test(ua);
      setIsMobileOrTouch(narrow || touchOS);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return isMobileOrTouch;
}

export default function DocumentPreviewModal({
  documentItem,
  onClose,
}: DocumentPreviewModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const isMobileOrTouch = useIsMobileOrTouch();
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    if (!documentItem) return;
    setIframeLoaded(false);
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      dialogRef.current?.focus({ preventScroll: true });
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [documentItem, onClose]);

  const modalContent = (
    <AnimatePresence>
      {documentItem && (
        <motion.div
          key="doc-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-5"
          role="presentation"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="doc-preview-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="rounded-3xl border border-[#D7E2EA]/20 bg-[#121316] text-[#D7E2EA] shadow-[0_30px_100px_rgba(0,0,0,0.85)] outline-none"
            style={{
              width: 'min(94vw, 960px)',
              maxHeight: '90dvh',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Header — immune to mobile horizontal clipping */}
            <div
              className="border-b border-[#D7E2EA]/12 px-4 sm:px-6 py-4"
              style={{
                display: 'flex',
                width: '100%',
                minWidth: 0,
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  whiteSpace: 'normal',
                  overflowWrap: 'anywhere',
                }}
              >
                <div className="flex items-center gap-2 text-[#D7E2EA]/60 text-xs uppercase tracking-widest font-medium mb-1">
                  {documentItem.id === 'cv' ? (
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Award className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="truncate">
                    {documentItem.period ?? documentItem.duration ?? 'Document'}
                  </span>
                </div>
                <h2
                  id="doc-preview-modal-title"
                  className="text-base sm:text-xl font-semibold text-white leading-snug"
                  style={{
                    whiteSpace: 'normal',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {documentItem.heading}
                </h2>
                <p
                  className="text-xs sm:text-sm text-[#D7E2EA]/65 mt-0.5 leading-snug"
                  style={{
                    whiteSpace: 'normal',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {documentItem.issuer}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview modal"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D7E2EA]/20 bg-white/5 text-[#D7E2EA] hover:bg-white/15 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7E2EA]"
                style={{ flexShrink: 0 }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div
              className="flex-1 p-4 sm:p-6"
              style={{
                overflowY: 'auto',
                overflowX: 'hidden',
                paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
              }}
            >
              {documentItem.type === 'pdf' && !isMobileOrTouch ? (
                <div className="space-y-4">
                  <div className="relative w-full h-[60vh] min-h-[420px] rounded-2xl overflow-hidden border border-[#D7E2EA]/15 bg-[#0C0C0C]">
                    {!iframeLoaded && (
                      <div className="absolute inset-0 shimmer-bg flex items-center justify-center text-sm text-[#D7E2EA]/60">
                        Loading PDF preview…
                      </div>
                    )}
                    <iframe
                      title={documentItem.heading}
                      src={`${documentItem.url}#view=FitH&toolbar=0&navpanes=0`}
                      onLoad={() => setIframeLoaded(true)}
                      className="w-full h-full border-0 relative z-10"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-[#D7E2EA]/55">
                      If the inline viewer doesn&apos;t load in your browser, open the full PDF directly.
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={documentItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/35 px-5 py-2.5 text-xs uppercase tracking-widest font-medium text-[#D7E2EA] hover:bg-white/10 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4 shrink-0" />
                        <span>{documentItem.openLabel ?? 'Open Full PDF'}</span>
                      </a>
                      <a
                        href={documentItem.url}
                        download={documentItem.downloadName}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0C0C0C] px-5 py-2.5 text-xs uppercase tracking-widest font-semibold hover:bg-[#D7E2EA] transition-colors"
                      >
                        <Download className="w-4 h-4 shrink-0" />
                        <span>{documentItem.downloadLabel ?? 'Download'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : documentItem.type === 'image' ? (
                <div className="space-y-5">
                  <div className="w-full flex items-center justify-center rounded-2xl border border-[#D7E2EA]/15 bg-[#0C0C0C] p-2 sm:p-4 overflow-hidden">
                    <img
                      src={documentItem.previewImage ?? documentItem.url}
                      alt={documentItem.imageAlt}
                      className={`w-full h-auto object-contain rounded-xl ${
                        documentItem.imageOrientation === 'portrait'
                          ? 'max-h-[62vh] max-w-[460px]'
                          : 'max-h-[62vh]'
                      }`}
                    />
                  </div>

                  {documentItem.modules && documentItem.modules.length > 0 && (
                    <div className="rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.03] p-4 sm:p-5">
                      <h3 className="text-xs uppercase tracking-widest font-semibold text-[#D7E2EA]/75 mb-3">
                        CS50x 8-Module Breakdown (162 Hours)
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {documentItem.modules.map((mod) => (
                          <div
                            key={mod.name}
                            className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm"
                          >
                            <span className="text-[#D7E2EA]/90 leading-snug">
                              {mod.name}
                            </span>
                            <span className="shrink-0 font-semibold text-white/80">
                              {mod.hours}h
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {documentItem.signatories ? (
                      <p className="text-xs text-[#D7E2EA]/60 leading-relaxed">
                        {documentItem.signatories}
                      </p>
                    ) : (
                      <span />
                    )}
                    <a
                      href={documentItem.url}
                      download={documentItem.downloadName}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0C0C0C] px-6 py-3 min-h-[48px] text-xs uppercase tracking-widest font-semibold hover:bg-[#D7E2EA] transition-colors shrink-0"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Download Image</span>
                    </a>
                  </div>
                </div>
              ) : (
                /* Mobile / Touch PDF fallback: crisp WebP preview image OR dynamic CV summary card */
                <div className="space-y-5">
                  {documentItem.previewImage ? (
                    <div className="w-full rounded-2xl border border-[#D7E2EA]/15 bg-[#0C0C0C] p-2 overflow-hidden">
                      <img
                        src={documentItem.previewImage}
                        alt={documentItem.imageAlt}
                        className="w-full h-auto max-h-[55vh] object-contain rounded-xl mx-auto"
                      />
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] p-5 space-y-4">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/55 mb-1">
                          Curriculum Vitae Summary
                        </p>
                        <h3 className="text-lg font-semibold text-white">
                          {documentItem.heading}
                        </h3>
                        <p className="text-sm text-[#D7E2EA]/75 mt-1 leading-relaxed">
                          {documentItem.summary}
                        </p>
                      </div>
                      {documentItem.highlights && (
                        <ul className="space-y-2.5 pt-2 border-t border-[#D7E2EA]/10">
                          {documentItem.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-[#D7E2EA]/85 leading-snug"
                            >
                              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#D7E2EA]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {documentItem.signatories && (
                    <p className="text-xs text-[#D7E2EA]/60 leading-relaxed">
                      {documentItem.signatories}
                    </p>
                  )}

                  {/* Full-width stacked mobile action buttons */}
                  <div className="flex flex-col gap-3 pt-1">
                    <a
                      href={documentItem.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#D7E2EA]/40 px-5 py-3 min-h-[48px] text-xs uppercase tracking-widest font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" />
                      <span>{documentItem.openLabel ?? 'Open Full PDF'}</span>
                    </a>
                    <a
                      href={documentItem.url}
                      download={documentItem.downloadName}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0C0C0C] px-5 py-3 min-h-[48px] text-xs uppercase tracking-widest font-semibold hover:bg-[#D7E2EA] transition-colors"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>{documentItem.downloadLabel ?? 'Download'}</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
}
