import { useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, X } from 'lucide-react';
import type { PortfolioProject } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { DisciplineInteractiveModule } from './InteractiveDemos';

interface CaseStudyDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject: (id: string) => void;
  visibleProjects: PortfolioProject[];
  onNotify: (msg: string) => void;
  onSetBackdrop?: (index: number) => void;
  activeBackdropIndex?: number;
}

export function CaseStudyDrawer({
  project,
  onClose,
  onSelectProject,
  visibleProjects,
  onNotify,
  onSetBackdrop,
  activeBackdropIndex,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const currentIdx = visibleProjects.findIndex((p) => p.id === project.id);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && visibleProjects.length > 1) {
        const next = visibleProjects[(currentIdx + 1) % visibleProjects.length];
        onSelectProject(next.id);
      } else if (e.key === 'ArrowLeft' && visibleProjects.length > 1) {
        const prev =
          visibleProjects[(currentIdx - 1 + visibleProjects.length) % visibleProjects.length];
        onSelectProject(prev.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, visibleProjects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIdx = visibleProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    visibleProjects.length > 1
      ? visibleProjects[(currentIdx - 1 + visibleProjects.length) % visibleProjects.length]
      : null;
  const nextProject =
    visibleProjects.length > 1
      ? visibleProjects[(currentIdx + 1) % visibleProjects.length]
      : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex justify-end bg-[#0C0938]/82 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 36, opacity: 0.85 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-full w-full max-w-3xl flex-col bg-[#1A146B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="flex items-center justify-between gap-4 bg-[#16115E] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-[#B9B2DF]">
            <span className="font-medium text-[#FFC85C]">{project.disciplineLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.client}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 items-center justify-center bg-[#221C7F] text-[#CBC6E8] transition-colors hover:bg-[#3730AA] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-8 space-y-7">
          {/* Header Lockup */}
          <div>
            <h2
              id="case-study-title"
              className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#FAF7F2]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#C4BEE6]">
              {project.subtitle}
            </p>
          </div>

          {/* Primary Visual / Interactive Publication Reader / Embedded Game / Screenshot Walkthrough / 3D Render Viewer */}
          {project.discipline === 'graphic' ||
          project.discipline === 'renders' ||
          Boolean(project.gameDetails?.embedUrl) ||
          Boolean(project.codingDetails?.screenshots?.length) ? (
            <DisciplineInteractiveModule
              key={project.id}
              project={project}
              onNotify={onNotify}
              onSetBackdrop={onSetBackdrop}
              activeBackdropIndex={activeBackdropIndex}
            />
          ) : (
            <ProjectArtwork
              project={project}
              className="aspect-[16/10] w-full"
            />
          )}

          {/* Concise Summary & Technologies Used */}
          <div className="space-y-5 bg-[#16115E]/70 p-5 sm:p-6">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#FFC85C]">Summary</h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#E6E2F5]">
                {project.summary}
              </p>
            </div>

            <div className="pt-2">
              <h3 className="font-display text-sm font-semibold text-[#FFC85C]">
                Technologies Used
              </h3>
              <p className="mt-1.5 text-sm text-[#C4BEE6]">{project.tools.join(' · ')}</p>
            </div>
          </div>

          {/* Discipline-Specific Interactive Module (UI/UX, Canvas Games, Code-only) */}
          {project.discipline !== 'graphic' &&
            project.discipline !== 'renders' &&
            !project.gameDetails?.embedUrl &&
            !project.codingDetails?.screenshots?.length && (
              <DisciplineInteractiveModule
                key={project.id}
                project={project}
                onNotify={onNotify}
              />
            )}

          {/* External / PDF Action Links */}
          {project.links.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.download ? undefined : '_blank'}
                  rel={link.download ? undefined : 'noopener noreferrer'}
                  download={link.download}
                  onClick={
                    link.download
                      ? () => onNotify(`Downloading ${link.download}`)
                      : undefined
                  }
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    link.kind === 'primary'
                      ? 'bg-[#FFC85C] text-[#16115E] hover:bg-[#FFD580]'
                      : 'bg-[#221C7F] text-[#FFC85C] hover:bg-[#3730AA]'
                  }`}
                >
                  {link.label}
                  {link.download ? (
                    <Download className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer: Prev / Next Stepping */}
        {prevProject && nextProject && (
          <div className="flex items-center justify-between gap-4 bg-[#16115E] px-6 py-4 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="group inline-flex items-center gap-2 text-left text-xs text-[#B9B2DF] transition-colors hover:text-[#FFC85C] cursor-pointer min-w-0"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              <span className="truncate max-w-[160px] sm:max-w-[220px]">{prevProject.title}</span>
            </button>

            <span className="font-mono text-[11px] text-[#A69ED6] tabular-nums shrink-0">
              {currentIdx + 1} / {visibleProjects.length}
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="group inline-flex items-center gap-2 text-right text-xs text-[#B9B2DF] transition-colors hover:text-[#FFC85C] cursor-pointer min-w-0"
            >
              <span className="truncate max-w-[160px] sm:max-w-[220px]">{nextProject.title}</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
