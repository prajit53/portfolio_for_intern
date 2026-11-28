import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, FileText, LayoutList, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  PROFILE,
  RESUME_DATA,
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
  RESUME_PREVIEW_IMAGE,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function ResumeModal({ isOpen, onClose, onNotify }: ResumeModalProps) {
  const [viewMode, setViewMode] = useState<'document' | 'structured'>('document');
  const [zoomed, setZoomed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(RESUME_PDF_URL);
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = RESUME_PDF_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      onNotify(`Downloading ${RESUME_PDF_FILENAME}`);
    } catch {
      const link = document.createElement('a');
      link.href = RESUME_PDF_URL;
      link.download = RESUME_PDF_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onNotify(`Downloading ${RESUME_PDF_FILENAME}`);
    } finally {
      setDownloading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0938]/85 p-3 sm:p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden bg-[#1A146B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#221C7F] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-[#FFC85C]" />
            <h2
              id="resume-modal-title"
              className="font-display text-sm sm:text-base font-semibold text-[#FAF7F2]"
            >
              {PROFILE.name} — Resume
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Switch between Original Document Page and Structured Quick Read */}
            <div className="inline-flex items-center gap-1 bg-[#16115E] p-1">
              <button
                type="button"
                onClick={() => setViewMode('document')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'document'
                    ? 'bg-[#FFC85C] text-[#16115E]'
                    : 'text-[#B9B2DF] hover:text-[#FAF7F2]'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Original Document
              </button>
              <button
                type="button"
                onClick={() => setViewMode('structured')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'structured'
                    ? 'bg-[#FFC85C] text-[#16115E]'
                    : 'text-[#B9B2DF] hover:text-[#FAF7F2]'
                }`}
              >
                <LayoutList className="h-3.5 w-3.5" />
                Quick Read
              </button>
            </div>

            {viewMode === 'document' && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 bg-[#16115E] px-3 py-2 text-xs font-medium text-[#FFC85C] transition-colors hover:bg-[#3730AA] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                {zoomed ? 'Fit Width' : 'Zoom In'}
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center gap-2 bg-[#FFC85C] px-4 py-2 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              {downloading ? 'Preparing…' : 'Download PDF'}
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center bg-[#16115E] text-[#B9B2DF] transition-colors hover:bg-[#3730AA] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        {viewMode === 'document' ? (
          <div className="flex-1 overflow-auto bg-[#16115E] p-4 sm:p-7">
            <div
              className={`mx-auto transition-all duration-200 ${
                zoomed ? 'max-w-[1120px]' : 'max-w-[760px]'
              }`}
            >
              <img
                src={RESUME_PREVIEW_IMAGE}
                alt="Prajit R Resume — Original Document"
                referrerPolicy="no-referrer"
                onClick={() => setZoomed((z) => !z)}
                className={`w-full bg-white shadow-2xl ${
                  zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto bg-[#16115E] p-4 sm:p-8">
            <article className="mx-auto max-w-[760px] bg-[#221C7F] p-6 sm:p-10 text-[#FAF7F2]">
              <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {PROFILE.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#FFC85C]">{PROFILE.role}</p>
                </div>
                <div className="space-y-1 font-mono text-xs sm:text-right text-[#C4BEE6]">
                  <div>{PROFILE.email}</div>
                  <div>{PROFILE.phone}</div>
                  <div>{PROFILE.location}</div>
                </div>
              </header>

              <section className="mt-6">
                <h4 className="pb-1.5 font-display text-xs font-bold tracking-wide text-[#FFC85C]">
                  Profile Summary
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#E6E2F5]">{RESUME_DATA.summary}</p>
              </section>

              <section className="mt-7">
                <h4 className="pb-1.5 font-display text-xs font-bold tracking-wide text-[#FFC85C]">
                  Education
                </h4>
                <div className="mt-3 space-y-4">
                  {RESUME_DATA.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                    >
                      <div>
                        <div className="font-display text-sm sm:text-base font-semibold text-white">
                          {edu.institution}
                        </div>
                        <div className="text-xs sm:text-sm text-[#C4BEE6]">{edu.degree}</div>
                      </div>
                      <span className="font-mono text-xs text-[#FFC85C] tabular-nums">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-7">
                <h4 className="pb-1.5 font-display text-xs font-bold tracking-wide text-[#FFC85C]">
                  Skills
                </h4>
                <div className="mt-3 space-y-2.5 text-xs sm:text-sm">
                  {RESUME_DATA.skillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-4"
                    >
                      <span className="font-semibold text-white">{group.category}</span>
                      <span className="text-[#D8D3EE]">{group.items.join(' · ')}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-7">
                <h4 className="pb-1.5 font-display text-xs font-bold tracking-wide text-[#FFC85C]">
                  Projects
                </h4>
                <div className="mt-3 space-y-5">
                  {RESUME_DATA.resumeProjects.map((proj) => (
                    <div key={proj.title}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h5 className="font-display text-sm sm:text-base font-semibold text-white">
                          {proj.title}
                        </h5>
                        <span className="font-mono text-xs text-[#B0A8DA]">{proj.tech}</span>
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#E6E2F5]">
                        {proj.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </article>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
