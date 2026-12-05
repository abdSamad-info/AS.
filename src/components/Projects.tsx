import { ArrowUpRight, ExternalLink, Github, Layers, Store } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import type { ProjectItem } from "../data/projects";
import ProjectArchitectureDiagram from "./ProjectArchitectureDiagram";

interface ProjectsProps {
  projects: ProjectItem[];
  onSelectProject: (slug: string) => void;
}

export default function Projects({ projects, onSelectProject }: ProjectsProps) {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full py-16 sm:py-24 border-b border-hairline"
    >
      {/* Full Desktop Width max-w-7xl Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-mono font-semibold text-[var(--secondary-bright)] mb-2">
              01. Featured Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-primary"
            >
              Production Apps &amp; Projects
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-base text-secondary leading-relaxed">
            Backend-focused full-stack web apps, live Shopify agency applications, and personal desktop tools deployed
            in production. Click any project to open its showcase page.
          </p>
        </div>

        {/* Full-Width 3-Column Separated Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {projects.map((project, index) => {
            const indexNum = String(index + 1).padStart(2, "0");
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject(project.slug)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project.slug);
                  }
                }}
                aria-label={`Open ${project.title} project page`}
                className="group min-w-0 rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm hover:border-strong transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-600/10 flex flex-col overflow-hidden cursor-pointer focus-visible:ring-2 focus-visible:ring-accent"
              >
                {/* Preview Media */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-elevated border-b border-hairline">
                  {project.diagramVariant ? (
                    <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]">
                      <ProjectArchitectureDiagram variant={project.diagramVariant} compact />
                    </div>
                  ) : project.image && !failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt || `${project.title} — ${project.subtitle}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (project.image && project.image.startsWith("/api/images/") && !target.dataset.retried) {
                          target.dataset.retried = "true";
                          target.src = `/images/${project.image.replace("/api/images/", "")}`;
                        } else {
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }));
                        }
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-elevated">
                      <Layers size={22} className="text-accent mb-2" />
                      <span className="font-display text-sm font-semibold text-primary">{project.title}</span>
                      <span className="text-xs text-muted mt-0.5">{project.category}</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5 min-w-0">
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted mb-3">
                      <span className="tabular-nums truncate">
                        <span className="text-accent font-semibold">{indexNum}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </span>
                      <span className="text-xs font-medium text-[var(--secondary-bright)] truncate shrink-0">
                        {project.ownershipType === "agency-lead"
                          ? "Built · Live"
                          : project.ownershipType === "contributor"
                          ? "Contributor"
                          : "Personal"}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-primary group-hover:text-accent transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-secondary mt-1 mb-3">{project.subtitle}</p>
                    <p className="text-sm text-secondary leading-relaxed line-clamp-3">{project.summary}</p>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-hairline">
                    <p className="text-xs font-mono text-muted truncate">
                      {project.tech.slice(0, 4).join(" · ")}
                    </p>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        {project.shopifyUrl && (
                          <a
                            href={project.shopifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="View on Shopify App Store"
                            aria-label={`${project.title} on Shopify App Store`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-accent transition-colors py-1"
                          >
                            <Store size={14} />
                            <span>Shopify</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="Open Live Website"
                            aria-label={`${project.title} Live Website`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-accent transition-colors py-1"
                          >
                            <ExternalLink size={14} />
                            <span>Live</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            title="View Source on GitHub"
                            aria-label={`${project.title} GitHub`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-accent transition-colors py-1"
                          >
                            <Github size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                        <span>View Project</span>
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
