import { useEffect, useMemo, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Menu,
  X,
} from 'lucide-react';
import {
  DISCIPLINE_FILTERS,
  HERO_IMAGE,
  PROFILE,
  PROJECTS,
  RESUME_DATA,
  RESUME_PDF_FILENAME,
  RESUME_PDF_URL,
  type FilterDiscipline,
} from './data/portfolioData';
import { ProjectArtwork } from './components/ProjectArtwork';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { ResumeModal } from './components/ResumeModal';
import { BACKGROUND_SLIDES, BackgroundSlideshow } from './components/BackgroundSlideshow';
import { ToolLogoMarquee } from './components/ToolLogoMarquee';

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
type ConnectActionId = 'email' | 'copy' | 'linkedin' | 'github' | 'resume';

export default function App() {
  const [activeDiscipline, setActiveDiscipline] = useState<FilterDiscipline>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [bgSlideIndex, setBgSlideIndex] = useState(0);
  const [bgPaused, setBgPaused] = useState(false);
  const [selectedConnect, setSelectedConnect] = useState<ConnectActionId | null>(null);
  const [hoveredConnect, setHoveredConnect] = useState<ConnectActionId | null>(null);

  const activeConnect = hoveredConnect ?? selectedConnect;
  const getConnectButtonClass = (id: ConnectActionId) =>
    `inline-flex items-center gap-2 px-5 py-3 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
      activeConnect === id
        ? 'bg-[#FFC85C] font-semibold text-[#16115E]'
        : 'bg-[#3730AA]/80 font-medium text-[#FAF7F2] hover:bg-[#FFC85C] hover:text-[#16115E]'
    }`;
  const getConnectIconClass = (id: ConnectActionId) =>
    activeConnect === id ? 'h-4 w-4 text-[#16115E]' : 'h-4 w-4 text-[#FFC85C]';

  useEffect(() => {
    if (bgPaused) return;
    const timer = window.setInterval(() => {
      setBgSlideIndex((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [bgPaused]);

  const notify = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const visibleProjects = useMemo(() => {
    if (activeDiscipline === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.discipline === activeDiscipline);
  }, [activeDiscipline]);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const disciplineCounts = useMemo(() => {
    const counts: Record<FilterDiscipline, number> = {
      all: PROJECTS.length,
      graphic: 0,
      uiux: 0,
      games: 0,
      coding: 0,
      renders: 0,
    };
    for (const p of PROJECTS) {
      counts[p.discipline] += 1;
    }
    return counts;
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    notify(`Copied ${PROFILE.email}`);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleDirectPdfDownload = async () => {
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
      notify(`Downloading ${RESUME_PDF_FILENAME}`);
    } catch {
      const link = document.createElement('a');
      link.href = RESUME_PDF_URL;
      link.download = RESUME_PDF_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      notify(`Downloading ${RESUME_PDF_FILENAME}`);
    }
  };

  const handleFilterAndScroll = (discipline: FilterDiscipline) => {
    setActiveDiscipline(discipline);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="relative min-h-screen text-[#FAF7F2] overflow-x-clip">
        {/* Full-Site Ambient 3D Render Background Slideshow */}
        <BackgroundSlideshow activeIndex={bgSlideIndex} />

        {/* Foreground Content Layer */}
        <div className="relative z-10">
        {/* Simple Transparent Header */}
        <header className="relative z-40">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
            {/* Zone 1: Wordmark */}
            <a
              href="#top"
              className="font-display text-base font-bold tracking-tight text-[#FAF7F2] drop-shadow-[0_2px_8px_rgba(22,17,94,0.85)] transition-colors hover:text-[#FFC85C] whitespace-nowrap shrink-0"
            >
              {PROFILE.name}
            </a>

            {/* Zone 2: Clean Text Nav Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-7 text-sm font-medium text-[#E6E2F5] drop-shadow-[0_2px_8px_rgba(22,17,94,0.85)]"
            >
              <a
                href="#about"
                className="transition-colors hover:text-[#FFC85C] whitespace-nowrap shrink-0"
              >
                About
              </a>
              <a
                href="#projects"
                className="transition-colors hover:text-[#FFC85C] whitespace-nowrap shrink-0"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="transition-colors hover:text-[#FFC85C] whitespace-nowrap shrink-0"
              >
                Contact
              </a>
            </nav>

            {/* Zone 3: Single Primary Action */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="bg-[#FFC85C] px-3.5 py-1.5 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Resume
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex h-8 w-8 items-center justify-center bg-[#16115E]/80 text-[#FAF7F2] md:hidden hover:bg-[#3730AA] cursor-pointer"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="bg-[#16115E]/95 px-5 py-3 md:hidden"
            >
              <div className="flex flex-col gap-2.5 text-sm font-medium text-[#C4BEE6]">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#FFC85C]">
                  About
                </a>
                <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#FFC85C]">
                  Projects
                </a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-1 hover:text-[#FFC85C]">
                  Contact
                </a>
              </div>
            </nav>
          )}
        </header>

        <main>
          {/* Hero Section: Centered Display Name + Tool Logo Marquee */}
          <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24">
            <div className="mx-auto max-w-[1040px] px-5 text-center sm:px-8">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: REVEAL_EASE }}
                className="text-xs sm:text-sm font-medium text-[#E6E2F5] drop-shadow-[0_2px_10px_rgba(22,17,94,0.88)]"
              >
                <span>Graphic Design</span>
                <span className="mx-2 text-[#FFC85C]" aria-hidden="true">·</span>
                <span>UI/UX Design</span>
                <span className="mx-2 text-[#FFC85C]" aria-hidden="true">·</span>
                <span>Indie Games</span>
                <span className="mx-2 text-[#FFC85C]" aria-hidden="true">·</span>
                <span>Coding Projects</span>
                <span className="mx-2 text-[#FFC85C]" aria-hidden="true">·</span>
                <span className="text-[#FFC85C]">3D Renders</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.05, ease: REVEAL_EASE }}
                className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.75rem,6.8vw,5.4rem)] font-bold leading-[1.08] tracking-[0.01em] text-[#FFC85C] drop-shadow-[0_6px_24px_rgba(22,17,94,0.8)]"
              >
                {PROFILE.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: REVEAL_EASE }}
                className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F1EDF9] drop-shadow-[0_2px_12px_rgba(22,17,94,0.92)]"
              >
                {PROFILE.lead}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18, ease: REVEAL_EASE }}
                className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
              >
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-[#FFC85C] px-6 py-3 text-sm font-semibold text-[#16115E] transition-transform duration-200 hover:scale-[1.02] hover:bg-[#FFD580] whitespace-nowrap shrink-0"
                >
                  See All Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="btn-studio-glass inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-[#FAF7F2] transition-transform duration-200 hover:scale-[1.02] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4 text-[#FFC85C]" />
                  Preview &amp; Download Resume
                </button>
              </motion.div>
            </div>

            {/* Sliding Tool & Technology Logo Marquee Below Hero Fold */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: REVEAL_EASE }}
            >
              <ToolLogoMarquee onSelectDiscipline={handleFilterAndScroll} />
            </motion.div>

            {/* Full-Width 4-Column Academic & Discipline Metrics Strip */}
            <div className="mx-auto mt-14 max-w-[1200px] px-5 sm:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
                {PROFILE.metrics.map((metric) => (
                  <div key={metric.label} className="text-center sm:text-left">
                    <div className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-[#FFC85C] tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-[#B9B2DF]">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 2: Profile Summary & Education */}
          <section id="about" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: REVEAL_EASE }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-medium text-[#FF653F]">Profile Summary</p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[0.01em] text-[#FAF7F2]">
                {PROFILE.name}, Designer &amp; Developer
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#C4BEE6]">
                Computer Science and Design student combining software engineering, game development, and visual design.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
              className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {/* Left Studio Identity Card */}
              <div className="lg:col-span-5 flex flex-col justify-between overflow-hidden bg-[#16115E]/66 backdrop-blur-md p-5 sm:p-6">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#16115E]">
                    {!heroImgError ? (
                      <img
                        src={HERO_IMAGE}
                        alt="Prajit R creative technology and design studio workspace"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-end bg-[#221C7F] p-6">
                        <span className="font-display text-xl font-semibold text-[#FAF7F2]">
                          {PROFILE.name}
                        </span>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#16115E]/85 px-4 py-2.5">
                      <p className="text-xs text-[#FFC85C]">Open to Software &amp; Creative Tech Internships</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#FAF7F2]">
                      Hello, I am {PROFILE.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C4BEE6]">
                      {PROFILE.role} · {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-5 pt-5">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#C4BEE6]">
                    {PROFILE.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 transition-colors hover:text-[#FFC85C]"
                      >
                        {social.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setIsResumeOpen(true)}
                      className="btn-studio-glass inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-[#FAF7F2] whitespace-nowrap cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#FFC85C]" />
                      Preview Resume
                    </button>
                    <button
                      type="button"
                      onClick={handleDirectPdfDownload}
                      className="inline-flex flex-1 items-center justify-center gap-2 bg-[#FFC85C] px-4 py-2.5 text-xs font-semibold text-[#16115E] transition-colors hover:bg-[#FFD580] whitespace-nowrap cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Bio, Skills & Education Table Card */}
              <div className="lg:col-span-7 flex flex-col justify-between bg-[#16115E]/66 backdrop-blur-md p-6 sm:p-8">
                <div>
                  <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#E6E2F5]">
                    {PROFILE.aboutParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  {/* Clean Borderless Technical & Design Skills Summary */}
                  <div className="mt-6 space-y-2 bg-[#1D1773]/65 px-4 py-4 text-xs sm:text-sm">
                    {RESUME_DATA.skillGroups.slice(0, 4).map((group) => (
                      <div key={group.category} className="grid grid-cols-1 sm:grid-cols-[148px_1fr] gap-0.5 sm:gap-3">
                        <span className="font-medium text-[#FFC85C]">{group.category}</span>
                        <span className="text-[#C4BEE6]">{group.items.join(' · ')}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Education Rows */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs text-[#A69ED6] pb-3">
                    <span>Education</span>
                    <span>Academic Record</span>
                  </div>
                  <div className="space-y-2.5">
                    {RESUME_DATA.education.map((edu) => (
                      <div
                        key={edu.degree}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 bg-[#1D1773]/45 px-4 py-3.5"
                      >
                        <div>
                          <div className="font-display text-sm sm:text-base font-semibold text-[#FAF7F2]">
                            {edu.institution}
                          </div>
                          <div className="text-xs sm:text-sm text-[#C4BEE6]">
                            {edu.degree}
                          </div>
                        </div>
                        <div className="font-mono text-xs text-[#FFC85C] tabular-nums whitespace-nowrap shrink-0">
                          {edu.period}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Section 3: Compact Soft Skills Strip */}
          <section id="skills" className="mx-auto max-w-[1200px] px-5 py-6 sm:px-8 lg:py-8 scroll-mt-24">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: REVEAL_EASE }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#16115E]/66 backdrop-blur-md px-6 py-5 sm:px-8"
            >
              <div className="shrink-0">
                <h2 className="font-display text-lg sm:text-xl font-semibold tracking-[0.01em] text-[#FAF7F2]">
                  Soft Skills
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#FFC85C]">
                {(
                  RESUME_DATA.skillGroups.find((g) => g.category === 'Soft Skills')?.items ?? []
                ).map((skill, idx, arr) => (
                  <span key={skill} className="inline-flex items-center gap-3">
                    <span>{skill}</span>
                    {idx < arr.length - 1 && (
                      <span className="text-[#FF653F]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Section 4: Selected Projects — Filterable Gallery + Interactive Case-Study Drawers */}
          <section id="projects" className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: REVEAL_EASE }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-medium text-[#FF653F]">Selected Works</p>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[0.01em] text-[#FAF7F2]">
                Recent Projects
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#C4BEE6]">
                Filter across graphic design, UI/UX, games, coding builds, and 3D renders—click any piece to inspect it up close.
              </p>
            </motion.div>

            {/* Interactive Segmented Discipline Filter Bar */}
            <div className="mt-9 flex justify-center">
              <div
                role="tablist"
                aria-label="Filter projects by discipline"
                className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-[#1D1773] p-1.5"
              >
                {DISCIPLINE_FILTERS.map((tab) => {
                  const isActive = activeDiscipline === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveDiscipline(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FFC85C] text-[#16115E] font-semibold'
                          : 'text-[#C4BEE6] hover:bg-[#3730AA]/75 hover:text-[#FAF7F2]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isActive ? 'text-[#3730AA]' : 'text-[#A69ED6]'
                        }`}
                      >
                        {disciplineCounts[tab.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project Showcase Grid */}
            <div
              className={`mt-10 grid grid-cols-1 gap-6 ${
                activeDiscipline === 'all' || activeDiscipline === 'renders'
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'md:grid-cols-2'
              }`}
            >
              {visibleProjects.map((project) => {
                const isWideBento = activeDiscipline === 'all' && project.featuredSpan;
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.4, ease: REVEAL_EASE }}
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProjectId(project.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Inspect case study: ${project.title}`}
                    className={`group flex flex-col overflow-hidden bg-[#16115E]/68 backdrop-blur-md transition-colors duration-200 hover:bg-[#1E1875]/86 cursor-pointer ${
                      isWideBento ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                    }`}
                  >
                    <ProjectArtwork
                      project={project}
                      className={`w-full ${
                        isWideBento
                          ? 'aspect-[16/9]'
                          : activeDiscipline === 'all'
                            ? 'aspect-[4/3]'
                            : 'aspect-[16/10]'
                      }`}
                    />

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#B9B2DF]">
                          <span className="font-medium text-[#FFC85C]">{project.disciplineLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{project.role}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF7F2] transition-colors group-hover:text-[#FFC85C]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#C4BEE6]">
                          {project.subtitle}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between pt-4 text-xs">
                        <span className="truncate text-[#A69ED6]">
                          {project.tools.slice(0, 3).join(' · ')}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-[#FFC85C] transition-colors group-hover:text-white whitespace-nowrap shrink-0 ml-4">
                          {project.gameDetails?.embedUrl
                            ? 'Play Game'
                            : project.discipline === 'renders'
                              ? 'Inspect Render'
                              : 'More Details...'}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </section>

          {/* Section 6: "Let's Build Together" Closing Monolith */}
          <section id="contact" className="mx-auto max-w-[1200px] px-5 pt-8 pb-20 sm:px-8 lg:pb-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: REVEAL_EASE }}
              className="relative overflow-hidden bg-[#16115E]/74 backdrop-blur-md px-6 py-14 sm:px-12 sm:py-20 text-center"
            >
              <p className="text-xs font-medium text-[#FF653F]">Let&apos;s Connect</p>
              <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl sm:text-5xl font-bold tracking-[0.01em] text-[#FFC85C]">
                Let&apos;s Build Together
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#C4BEE6]">
                Seeking internship opportunities in software development, game design, UI/UX, and creative technology. Based in {PROFILE.location}.
              </p>

              {/* 3 Quiet Capability Highlights Inside Monolith */}
              <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 sm:grid-cols-3 gap-6 bg-[#1D1773]/55 px-6 py-7 text-left">
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFC85C]">Graphic &amp; Editorial</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C4BEE6]">
                    Editorial magazines, illustrated children’s books, and vector compositions crafted in Photoshop and Illustrator.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFC85C]">UI/UX &amp; Product</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C4BEE6]">
                    Intuitive, user-focused prototypes and responsive interface flows designed in Figma.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#FFC85C]">Games &amp; Code</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#C4BEE6]">
                    Playable 2D games in Unity 6 &amp; Python alongside structured PHP/MySQL web systems.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  onMouseEnter={() => setHoveredConnect('email')}
                  onMouseLeave={() => setHoveredConnect(null)}
                  onFocus={() => setHoveredConnect('email')}
                  onBlur={() => setHoveredConnect(null)}
                  onClick={() => setSelectedConnect('email')}
                  className={getConnectButtonClass('email')}
                >
                  {PROFILE.email}
                  <ArrowUpRight className={getConnectIconClass('email')} />
                </a>

                <button
                  type="button"
                  onMouseEnter={() => setHoveredConnect('copy')}
                  onMouseLeave={() => setHoveredConnect(null)}
                  onFocus={() => setHoveredConnect('copy')}
                  onBlur={() => setHoveredConnect(null)}
                  onClick={() => {
                    setSelectedConnect('copy');
                    handleCopyEmail();
                  }}
                  className={getConnectButtonClass('copy')}
                >
                  {copiedEmail ? (
                    <>
                      <Check className={getConnectIconClass('copy')} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className={getConnectIconClass('copy')} />
                      Copy Email
                    </>
                  )}
                </button>

                <a
                  href={
                    PROFILE.socials.find((s) => s.label === 'LinkedIn')?.href ??
                    'https://www.linkedin.com/in/prajit-r-810794386/'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredConnect('linkedin')}
                  onMouseLeave={() => setHoveredConnect(null)}
                  onFocus={() => setHoveredConnect('linkedin')}
                  onBlur={() => setHoveredConnect(null)}
                  onClick={() => setSelectedConnect('linkedin')}
                  className={getConnectButtonClass('linkedin')}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className={getConnectIconClass('linkedin')}
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  LinkedIn
                  <ArrowUpRight className={getConnectIconClass('linkedin')} />
                </a>

                <a
                  href={
                    PROFILE.socials.find((s) => s.label === 'GitHub')?.href ??
                    'https://github.com/prajit53'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredConnect('github')}
                  onMouseLeave={() => setHoveredConnect(null)}
                  onFocus={() => setHoveredConnect('github')}
                  onBlur={() => setHoveredConnect(null)}
                  onClick={() => setSelectedConnect('github')}
                  className={getConnectButtonClass('github')}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className={getConnectIconClass('github')}
                  >
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                  GitHub
                  <ArrowUpRight className={getConnectIconClass('github')} />
                </a>

                <button
                  type="button"
                  onMouseEnter={() => setHoveredConnect('resume')}
                  onMouseLeave={() => setHoveredConnect(null)}
                  onFocus={() => setHoveredConnect('resume')}
                  onBlur={() => setHoveredConnect(null)}
                  onClick={() => {
                    setSelectedConnect('resume');
                    handleDirectPdfDownload();
                  }}
                  className={getConnectButtonClass('resume')}
                >
                  <Download className={getConnectIconClass('resume')} />
                  Download Resume PDF
                </button>
              </div>
            </motion.div>
          </section>
        </main>
        </div>

        {/* Case-Study Slide-Over Drawer */}
        <CaseStudyDrawer
          project={selectedProject}
          onClose={() => setSelectedProjectId(null)}
          onSelectProject={(id) => setSelectedProjectId(id)}
          visibleProjects={visibleProjects}
          onNotify={notify}
          onSetBackdrop={(idx) => {
            setBgSlideIndex(idx);
            setBgPaused(true);
          }}
          activeBackdropIndex={bgSlideIndex}
        />

        {/* Interactive Resume Preview Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
          onNotify={notify}
        />

        {/* Quiet Confirmation Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 bg-[#221C7F]/95 px-4 py-2.5 text-xs font-medium text-[#FAF7F2] shadow-2xl backdrop-blur-md"
          >
            <Check className="h-3.5 w-3.5 text-[#FFC85C]" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
