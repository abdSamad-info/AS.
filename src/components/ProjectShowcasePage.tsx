import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Github,
  Globe,
  HardDrive,
  Maximize2,
  Store,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import type { ProjectItem } from "../data/projects";
import { getAdjacentProjects } from "../data/projects";
import ProjectArchitectureDiagram from "./ProjectArchitectureDiagram";

interface ProjectShowcasePageProps {
  project: ProjectItem;
  allProjects: ProjectItem[];
  direction: 1 | -1 | 0;
  onBack: () => void;
  onSelectProject: (slug: string, direction: 1 | -1) => void;
}

export default function ProjectShowcasePage({
  project,
  allProjects,
  direction,
  onBack,
  onSelectProject,
}: ProjectShowcasePageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { prev, next, index } = getAdjacentProjects(allProjects, project.slug);
  const currentNum = String(index + 1).padStart(2, "0");
  const totalNum = String(allProjects.length).padStart(2, "0");

  useEffect(() => {
    setImageFailed(false);
    setLightboxOpen(false);
  }, [project.slug]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onBack();
        }
      } else if (!lightboxOpen && e.key === "ArrowRight" && next) {
        onSelectProject(next.slug, 1);
      } else if (!lightboxOpen && e.key === "ArrowLeft" && prev) {
        onSelectProject(prev.slug, -1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, next, prev, onBack, onSelectProject]);

  const initialX = direction === 0 ? 0 : direction * 24;
  const exitX = direction === 0 ? 0 : direction * -24;

  return (
    <article className="w-full py-10 sm:py-14 lg:py-16">
      {/* Full Desktop Width max-w-7xl Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Return & Quick Project Index Bar */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-hairline">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[42px] inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="text-accent" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-muted tabular-nums">
              {currentNum} / {totalNum}
            </span>
            <div className="hidden sm:flex items-center gap-1.5">
              {prev && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prev.slug, -1)}
                  aria-label={`Previous project: ${prev.title}`}
                  title={`Previous: ${prev.title}`}
                  className="w-9 h-9 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-secondary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft size={15} />
                </button>
              )}
              {next && (
                <button
                  type="button"
                  onClick={() => onSelectProject(next.slug, 1)}
                  aria-label={`Next project: ${next.title}`}
                  title={`Next: ${next.title}`}
                  className="w-9 h-9 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-secondary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Animated Project Showcase Content (Opens cleanly AFTER page is already positioned at top) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, x: initialX }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: exitX }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8 sm:space-y-12"
          >
            {/* Beat 1: Header & Action Links */}
            <motion.header
              initial={{ opacity: 0, y: direction === 0 ? 10 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.02, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
            >
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-secondary">
                  <span className="text-accent font-semibold">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--secondary-bright)] font-medium">{project.roleLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-primary leading-[1.08]">
                  {project.title}
                </h1>
                <p className="text-base sm:text-xl text-secondary leading-relaxed">{project.subtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {project.shopifyUrl && (
                  <a
                    href={project.shopifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-colors whitespace-nowrap"
                  >
                    <Store size={16} />
                    <span>Shopify App Store</span>
                    <ExternalLink size={14} />
                  </a>
                )}

                {project.productPageUrl && (
                  <a
                    href={project.productPageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl border border-hairline bg-surface/95 hover:border-accent/55 text-primary text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Globe size={15} className="text-[var(--secondary-bright)]" />
                    <span>Product Page</span>
                    <ExternalLink size={13} className="text-muted" />
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink size={15} />
                    <span>Open Live App</span>
                  </a>
                )}

                {project.downloadUrl && (
                  <a
                    href={project.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-colors whitespace-nowrap"
                  >
                    <Download size={15} />
                    <span>Download Installer</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl border border-hairline bg-surface/95 hover:border-accent/55 text-primary text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </motion.header>

            {/* Beat 2: Full-Width Showcase Visual Frame */}
            <motion.div
              initial={{ opacity: 0, y: direction === 0 ? 12 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl border border-hairline bg-surface/95 overflow-hidden shadow-2xl shadow-black/20"
            >
              {project.diagramVariant ? (
                <div className="aspect-[16/9] w-full">
                  <ProjectArchitectureDiagram variant={project.diagramVariant} />
                </div>
              ) : project.image && !imageFailed ? (
                <div className="relative group">
                  <div className="aspect-[16/9] w-full bg-elevated overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.imageAlt || `${project.title} showcase preview`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (project.image && project.image.startsWith("/api/images/") && !target.dataset.retried) {
                          target.dataset.retried = "true";
                          target.src = `/images/${project.image.replace("/api/images/", "")}`;
                        } else {
                          setImageFailed(true);
                        }
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen image preview"
                    className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 min-h-[40px] px-3.5 py-2 rounded-xl bg-canvas/90 border border-hairline text-xs font-medium text-primary hover:border-accent inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Maximize2 size={14} className="text-accent" />
                    <span>Inspect Fullscreen</span>
                  </button>
                </div>
              ) : null}
            </motion.div>

            {/* Forge Release Status Banner */}
            {project.downloadSize && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-hairline bg-surface/95 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                    {project.downloadUrl ? <HardDrive size={18} /> : <Clock size={18} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {project.distributionType || "Desktop Release"}{" "}
                      {project.version ? `· v${project.version}` : ""}
                    </p>
                    <p className="text-xs text-secondary mt-0.5">
                      {project.downloadUrl
                        ? "Ready to download for Windows x64."
                        : project.downloadPendingNotice || "Installer build is being finalized."}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono text-secondary shrink-0">{project.downloadSize}</span>
              </motion.div>
            )}

            {/* Beat 3: Case Study 12-Column Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: direction === 0 ? 12 : 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6 sm:gap-8 lg:gap-10"
            >
              <div className="lg:col-span-8 space-y-6 sm:space-y-8 min-w-0">
                <section className="rounded-2xl border border-hairline bg-surface/95 p-6 sm:p-8 space-y-4">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-primary">Overview</h2>
                  <div className="space-y-4 text-[15px] sm:text-base text-secondary leading-relaxed">
                    {project.overview.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                </section>

                <section className="rounded-2xl border border-hairline bg-surface/95 p-6 sm:p-8 space-y-4">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-primary">
                    Key Features &amp; Engineering Highlights
                  </h2>
                  <ul className="space-y-3.5">
                    {project.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="rounded-xl border border-hairline bg-elevated/55 p-4 flex items-start gap-3 text-sm text-secondary leading-relaxed"
                      >
                        <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <aside className="lg:col-span-4 space-y-6 min-w-0">
                <div className="rounded-2xl border border-hairline bg-surface/95 p-6 space-y-5">
                  <div>
                    <p className="text-xs font-mono text-[var(--secondary-bright)] mb-1">Role &amp; Ownership</p>
                    <p className="text-sm font-semibold text-primary">{project.roleLabel}</p>
                  </div>

                  <div className="pt-4 border-t border-hairline">
                    <p className="text-xs font-mono text-[var(--secondary-bright)] mb-1">Core Purpose</p>
                    <p className="text-sm text-secondary leading-relaxed">{project.purpose}</p>
                  </div>

                  <div className="pt-4 border-t border-hairline">
                    <p className="text-xs font-mono text-[var(--secondary-bright)] mb-1">Built For</p>
                    <p className="text-sm text-secondary leading-relaxed">{project.audience}</p>
                  </div>

                  <div className="pt-4 border-t border-hairline">
                    <p className="text-xs font-mono text-[var(--secondary-bright)] mb-2.5">Technologies</p>
                    <p className="text-xs font-mono text-primary/90 leading-loose">
                      {project.tech.join(" · ")}
                    </p>
                  </div>
                </div>
              </aside>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Previous / Next Project Switcher (Strictly bounded — no Previous on first, no Next on last) */}
        {(prev || next) && (
          <nav
            aria-label="Project navigation"
            className="mt-12 sm:mt-14 pt-8 sm:pt-10 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prev && (
              <button
                type="button"
                onClick={() => onSelectProject(prev.slug, -1)}
                className="project-card-frame group rounded-2xl border border-hairline bg-surface/95 hover:bg-surface hover:border-accent/55 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.2)] p-5 sm:p-6 text-left overflow-hidden cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-secondary group-hover:text-accent transition-colors mb-2">
                  <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform duration-200" />
                  <span>Previous Project</span>
                </span>
                <p className="font-display text-lg font-bold text-primary group-hover:text-accent transition-colors">
                  {prev.title}
                </p>
                <p className="text-xs text-secondary mt-0.5">{prev.subtitle}</p>
              </button>
            )}

            {next && (
              <button
                type="button"
                onClick={() => onSelectProject(next.slug, 1)}
                className={`project-card-frame group rounded-2xl border border-hairline bg-surface/95 hover:bg-surface hover:border-accent/55 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.2)] p-5 sm:p-6 text-left sm:text-right overflow-hidden cursor-pointer ${
                  !prev ? "sm:col-start-2" : ""
                }`}
              >
                <span className="inline-flex items-center sm:justify-end gap-1.5 text-xs font-mono text-secondary group-hover:text-accent transition-colors mb-2 w-full">
                  <span>Next Project</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                </span>
                <p className="font-display text-lg font-bold text-primary group-hover:text-accent transition-colors">
                  {next.title}
                </p>
                <p className="text-xs text-secondary mt-0.5">{next.subtitle}</p>
              </button>
            )}
          </nav>
        )}
      </div>

      {/* Clean Fullscreen Screenshot Lightbox */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && project.image && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} fullscreen preview`}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm p-4 sm:p-8 flex flex-col items-center justify-center"
              >
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close fullscreen preview"
                  className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
                <img
                  src={project.image}
                  alt={project.imageAlt || project.title}
                  referrerPolicy="no-referrer"
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-full max-h-[85vh] rounded-xl border border-white/15 object-contain shadow-2xl"
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </article>
  );
}
