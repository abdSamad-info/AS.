import {
  ExternalLink,
  Github,
  X,
  ChevronRight,
  ChevronLeft,
  Layers,
  Server,
  CheckCircle2,
  Download,
  Laptop,
  HardDrive,
  Clock,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from "lucide-react";
import { useState, useMemo, useEffect, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import ProjectCardSkeleton from "./ProjectCardSkeleton";
import ProjectAnalytics from "./ProjectAnalytics";
import ProjectArchitectureDiagram from "./ProjectArchitectureDiagram";
import TechBadge from "./TechBadge";

export interface ProjectItem {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  badge?: string;
  ownershipLabel: string;
  impactLine: string;
  version?: string;
  image?: string;
  imageAlt?: string;
  diagramVariant?: "alira" | "cinema" | "varia";
  purpose: string;
  applicability: string;
  desc: string;
  longDesc: string;
  tech: string[];
  features: string[];
  link?: string | null;
  github?: string | null;
  isProduction?: boolean;
  downloadUrl?: string | null;
  downloadSize?: string;
  distributionType?: string;
  downloadStatus?: "in_progress" | "available" | "pending";
  downloadPendingNotice?: string;
}

export function calculateProjectReadTime(project: ProjectItem): string {
  const content = `${project.desc} ${project.purpose} ${project.longDesc || ""}`;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return `${minutes} min read`;
}

const forgeDownloadUrl = import.meta.env.VITE_FORGE_DOWNLOAD_URL || "";

const initialProjects: ProjectItem[] = [
  {
    id: 1,
    title: "Presia",
    subtitle: "Shopify Prescription Eyewear App",
    category: "Shopify",
    badge: "Lead Engineer · Live",
    ownershipLabel: "Owner · Shopify Production",
    impactLine: "Multi-tier optical pricing engine + GCS prescription upload pipeline on live stores",
    image: "/api/images/presia.png",
    imageAlt: "Presia - Shopify Prescription Eyewear App embedded admin and storefront builder interface",
    purpose:
      "Embedded Shopify prescription eyewear app integrating custom optical calculations and real-time storefront price recalculations.",
    applicability:
      "Eyewear brands, optical retail merchants, and prescription labs needing an automated storefront prescription builder with real-time lens pricing.",
    desc: "Production Shopify embedded app engineered end-to-end with Node.js, Express, React, TypeScript, and PostgreSQL.",
    longDesc:
      "Presia solves the problem of collecting medical prescription parameters within Shopify's default product schema. I built the embedded admin experience using Shopify App Bridge and OAuth 2.0 with session token authentication.\n\nThe backend runs a custom multi-tier lens pricing engine handling progressive/bifocal add-ons, tax, auto-discounts, and multi-currency overrides. High-resolution prescription uploads stream securely to Google Cloud Storage with strict access validation.",
    tech: ["TypeScript", "Node.js", "Express.js", "React", "PostgreSQL", "GCP App Engine", "Cloud SQL", "GCS", "Shopify API", "OAuth 2.0"],
    features: [
      "Owned and maintained end-to-end production Shopify application serving live eyewear merchants",
      "Shopify OAuth 2.0, App Bridge, and JWT session token authentication",
      "Dynamic pricing engine for tax, currency conversion, auto-discounts, and optical add-ons",
      "Secure prescription file upload pipeline integrated with Google Cloud Storage",
      "Profiled and indexed PostgreSQL queries to eliminate repeated reads during cart pricing",
    ],
    link: null,
    github: null,
    isProduction: true,
  },
  {
    id: 2,
    title: "Varia",
    subtitle: "Shopify Production Merchant App",
    category: "Shopify",
    badge: "Lead Engineer · Live",
    ownershipLabel: "Owner · Shopify Production",
    impactLine: "Owned production Shopify app with GraphQL Admin API sync, HMAC webhooks & PostgreSQL",
    diagramVariant: "varia",
    purpose:
      "Production Shopify embedded application architected and owned end-to-end for live storefront operations, catalog sync, and merchant configuration.",
    applicability:
      "Shopify merchants requiring reliable embedded configuration dashboards, automated webhook handling, and indexed multi-tenant store data.",
    desc: "Architected and shipped with Node.js, Express, TypeScript, React, Shopify App Bridge, GraphQL Admin API, and PostgreSQL.",
    longDesc:
      "Varia is a production Shopify app built and owned alongside Presia. I designed the PostgreSQL multi-tenant schema, Shopify OAuth 2.0 session handling, and embedded React App Bridge interface.\n\nBackend workflows process Shopify GraphQL Admin mutations and HMAC-verified lifecycle webhooks while avoiding in-loop database queries through batched reads and composite indexing.",
    tech: ["TypeScript", "Node.js", "Express.js", "React", "PostgreSQL", "Shopify App Bridge", "GraphQL Admin API", "Webhooks", "OAuth 2.0"],
    features: [
      "End-to-end ownership from PostgreSQL schema modeling to Shopify App Bridge deployment",
      "HMAC-verified webhook handlers with idempotent event processing",
      "Batched GraphQL Admin API operations removing N+1 and in-loop DB reads/writes",
      "Multi-tenant store session management with OAuth 2.0 and session tokens",
    ],
    link: null,
    github: null,
    isProduction: true,
  },
  {
    id: 3,
    title: "Alira",
    subtitle: "Shopify Face Measurement App",
    category: "Shopify",
    badge: "Contributor · Live",
    ownershipLabel: "Core Contributor · Shopify",
    impactLine: "Firestore per-shop config + Shopify Billing GraphQL quotas & cart fulfillment sync",
    diagramVariant: "alira",
    purpose:
      "AI-assisted eyewear sizing application where customers measure facial dimensions via camera or photo upload for frame size recommendations.",
    applicability:
      "Online eyewear stores reducing return rates by syncing exact customer facial dimensions directly into storefront cart orders.",
    desc: "Contributed backend and merchant admin features using Node.js, Express, React, Firestore, and Shopify Billing GraphQL APIs.",
    longDesc:
      "Alira delivers real-time optical sizing directly on merchant storefronts. As a contributor on the production app, I built backend and merchant admin features storing per-shop widget configurations in Firestore.\n\nI integrated the Shopify Billing GraphQL API for subscription plans and usage quotas, and wired computed facial measurements into cart line-item properties for seamless Shopify order fulfillment.",
    tech: ["Node.js", "Express.js", "React", "Vite", "Python", "MediaPipe", "Firestore", "Shopify Billing GraphQL"],
    features: [
      "Per-shop widget configurations and styling rules stored in Firestore",
      "Shopify Billing GraphQL API integration with subscription plans and quota tracking",
      "Facial measurement vectors synced into cart line-item properties for fulfillment",
      "Responsive merchant configuration admin dashboard built with React and Vite",
    ],
    link: null,
    github: null,
    isProduction: true,
  },
  {
    id: 4,
    title: "Forge",
    subtitle: "Electron Desktop Workspace & Task Engine",
    category: "Desktop App",
    badge: "Desktop v3.0.2",
    ownershipLabel: "Creator · Open Source",
    impactLine: "Offline-first Electron IPC workspace with debounced local JSON writes & zero cloud latency",
    version: "3.0.2",
    image: "/api/images/forge-image.png",
    imageAlt: "Forge - Modern Electron Desktop Workspace, Project Management, and Task Engine",
    purpose:
      "Electron desktop app for task, schedule, and workspace management built with React and TypeScript using a decoupled IPC bridge and offline-first JSON storage.",
    applicability:
      "Developers and technical leads needing a fast, distraction-free desktop workspace with local data ownership and instant optimistic saves.",
    desc: "Cross-platform Electron desktop productivity suite with optimistic state updates, background autosave debouncing, and local JSON persistence.",
    longDesc:
      "Forge is a desktop workspace designed for managing projects, tasks, schedules, activity logs, and settings in one fast interface.\n\nIt uses file-based JSON storage for transparent local persistence and effortless backups, backed by a decoupled Electron IPC bridge, debounced background autosave, and Windows NSIS/Portable build pipelines.",
    tech: ["Electron", "React", "TypeScript", "Tailwind CSS", "Node.js", "IPC", "Vite", "NSIS"],
    features: [
      "Unified desktop workspace managing projects, tasks, schedules, and activity logs",
      "File-based JSON persistence with debounced background autosave",
      "Instant optimistic UI updates with zero network or cloud latency",
      "Automated Windows NSIS Installer (.exe) and standalone Portable build pipeline",
    ],
    link: null,
    github: "https://github.com/ABDLSamaD",
    isProduction: true,
    downloadStatus: forgeDownloadUrl.trim() !== "" ? "available" : "in_progress",
    downloadPendingNotice: "Windows installer build (v3.0.2) is in progress and will be available shortly.",
    downloadUrl: forgeDownloadUrl.trim() !== "" ? forgeDownloadUrl : null,
    downloadSize: "74.8 MB (Windows x64 / Portable)",
    distributionType: "Windows Installer (.exe) & Portable Executable",
  },
  {
    id: 5,
    title: "Electrica",
    subtitle: "Electrical Contractor Platform",
    category: "Full Stack",
    badge: "Live Web App",
    ownershipLabel: "Full Stack · Live Demo",
    impactLine: "RBAC contractor dashboards, OTP HttpOnly cookie sessions & sub-50ms Socket.io chat",
    image: "/api/images/electrica.png",
    imageAlt: "Electrica - Electrical Contractor Management Platform Dashboard with Real-Time Communication",
    purpose:
      "Multi-user contractor management platform streamlining project phases, contracts, complaints, daily progress logs, and real-time team chat.",
    applicability:
      "Electrical contractors, field technicians, project managers, and clients coordinating multi-phase jobs and incident tickets.",
    desc: "Secure multi-user MERN platform with role-based dashboards, OTP login, HttpOnly cookie security, and Socket.io real-time messaging.",
    longDesc:
      "Electrica coordinates the full lifecycle of electrical contracts with granular role-based access controls for Admins, Contractors, and Clients.\n\nIncludes daily progress timelines, material usage reports, milestone approvals, and Socket.io WebSocket channels engineered for sub-50ms chat delivery, secured with OTP verification and HttpOnly/SameSite session cookies.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "OTP", "HttpOnly Sessions"],
    features: [
      "Role-based dashboards with strict permission guards for Admins, Contractors, and Clients",
      "Project tracking modules with daily progress logs, material usage, and milestone approvals",
      "Real-time chat and incident ticket workflows via Socket.io WebSockets",
      "OTP authentication with HttpOnly and SameSite session cookie hardening",
    ],
    link: "https://electricaapp.vercel.app",
    github: "https://github.com/ABDLSamaD",
    isProduction: false,
  },
  {
    id: 6,
    title: "Cinema Ticket System",
    subtitle: "Seat Booking & Concurrency Engine",
    category: "Backend / API",
    badge: "30%+ Faster Queries",
    ownershipLabel: "Backend Architecture",
    impactLine: "30%+ query latency cut via MongoDB compound indexes & atomic double-booking locks",
    diagramVariant: "cinema",
    purpose:
      "High-concurrency seat reservation and ticketing engine with live seat availability, atomic seat locks, and double-booking collision prevention.",
    applicability:
      "Cinemas and event venues needing conflict-free seat reservations and fast showtime availability reads under release-day traffic spikes.",
    desc: "Built with Node.js, Express, MongoDB, and React. Compound indexing and aggregation pipelines reduced query latency by 30%+.",
    longDesc:
      "Engineered to eliminate race conditions and double-bookings during concurrent seat selection bursts. Uses atomic MongoDB updates to lock seats cleanly while rejecting colliding booking attempts with 409 conflicts.\n\nReplacing multi-step reads with optimized MongoDB aggregation pipelines and compound indexes reduced seat availability query latency by over 30% under load testing.",
    tech: ["Node.js", "Express.js", "MongoDB", "Aggregation Pipelines", "REST APIs", "React", "Tailwind CSS"],
    features: [
      "Atomic seat-lock updates preventing double-booking race conditions under concurrent requests",
      "MongoDB compound indexes and aggregation pipelines cutting query latency by 30%+",
      "Live seat availability matrix with automated booking validation and digital ticket issuance",
      "Admin interface for showtimes, pricing tiers, and auditorium capacity management",
    ],
    link: null,
    github: "https://github.com/ABDLSamaD",
    isProduction: false,
  },
];

interface ProjectsProps {
  onModalStateChange?: (isOpen: boolean) => void;
}

export default function Projects({ onModalStateChange }: ProjectsProps) {
  const [projectList, setProjectList] = useState<ProjectItem[]>(initialProjects);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [expandedImage, setExpandedImage] = useState<{
    src: string;
    alt: string;
    title: string;
    subtitle: string;
    category: string;
    projectId: number;
  } | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});

  const [touchStartDist, setTouchStartDist] = useState<number | null>(null);
  const [initialTouchZoom, setInitialTouchZoom] = useState<number>(1);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  const projectsWithImages = useMemo(() => {
    return projectList.filter((p) => Boolean(p.image));
  }, [projectList]);

  const handleNavigateImage = (direction: "prev" | "next") => {
    if (!expandedImage) return;
    const currentIndex = projectsWithImages.findIndex((p) => p.id === expandedImage.projectId);
    if (currentIndex === -1) return;

    let nextIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;
    if (nextIndex < 0) nextIndex = projectsWithImages.length - 1;
    if (nextIndex >= projectsWithImages.length) nextIndex = 0;

    const nextProject = projectsWithImages[nextIndex];
    setExpandedImage({
      src: nextProject.image!,
      alt: nextProject.imageAlt || `${nextProject.title} - ${nextProject.subtitle}`,
      title: nextProject.title,
      subtitle: nextProject.subtitle,
      category: nextProject.category,
      projectId: nextProject.id,
    });
    setZoomLevel(1);
  };

  const handleTouchStart = (e: TouchEvent) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDist(dist);
      setInitialTouchZoom(zoomLevel);
    } else if (e.touches.length === 1) {
      setTouchStartX(e.touches[0].clientX);
      setTouchStartY(e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length === 2 && touchStartDist !== null) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scale = dist / touchStartDist;
      const newZoom = Math.min(3, Math.max(0.75, Number((initialTouchZoom * scale).toFixed(2))));
      setZoomLevel(newZoom);
    }
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartDist !== null) {
      setTouchStartDist(null);
    }
    if (touchStartX !== null && e.changedTouches.length === 1 && zoomLevel <= 1.1) {
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;
      const diffX = touchStartX - endX;
      const diffY = touchStartY !== null ? Math.abs(touchStartY - endY) : 0;

      if (Math.abs(diffX) > 40 && diffY < 80) {
        if (diffX > 0) {
          handleNavigateImage("next");
        } else {
          handleNavigateImage("prev");
        }
      }
      setTouchStartX(null);
      setTouchStartY(null);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 160);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let isMounted = true;
    const fetchForgeStatus = async () => {
      try {
        const res = await fetch("/api/forge/status");
        if (!res.ok) return;
        const data = await res.json();
        if (isMounted && data) {
          setProjectList((prev) =>
            prev.map((p) => {
              if (p.title.toLowerCase() === "forge") {
                const isAvailable = Boolean(data.available || forgeDownloadUrl.trim() !== "");
                return {
                  ...p,
                  downloadStatus: isAvailable ? "available" : "in_progress",
                  downloadUrl: isAvailable
                    ? data.downloadUrl || forgeDownloadUrl || "/api/forge/download"
                    : null,
                  downloadPendingNotice: isAvailable
                    ? undefined
                    : data.releaseNotes || "Windows installer build (v3.0.2) is in progress and will be available shortly.",
                  downloadSize: data.size || p.downloadSize || "74.8 MB (Windows x64 / Portable)",
                  distributionType:
                    data.distributionType || p.distributionType || "Windows Installer (.exe) & Portable Executable",
                };
              }
              return p;
            })
          );
        }
      } catch {
        // Fallback silently
      }
    };

    fetchForgeStatus();
    return () => {
      isMounted = false;
    };
  }, []);

  const selectedProject = useMemo(() => {
    if (selectedProjectId === null) return null;
    return projectList.find((p) => p.id === selectedProjectId) || null;
  }, [selectedProjectId, projectList]);

  const setSelectedProject = (proj: ProjectItem | null) => {
    setSelectedProjectId(proj ? proj.id : null);
  };

  useEffect(() => {
    if (selectedProject || expandedImage) {
      document.body.style.overflow = "hidden";
      onModalStateChange?.(true);
    } else {
      document.body.style.overflow = "unset";
      onModalStateChange?.(false);
    }
    return () => {
      document.body.style.overflow = "unset";
      onModalStateChange?.(false);
    };
  }, [selectedProject, expandedImage, onModalStateChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (expandedImage) {
          setExpandedImage(null);
          setZoomLevel(1);
        } else if (selectedProject) {
          setSelectedProject(null);
        }
      } else if (expandedImage) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          handleNavigateImage("prev");
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNavigateImage("next");
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, expandedImage, projectsWithImages]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-12 sm:py-16 border-b border-hairline bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header — Straight into 6-Project Grid (No Overkill Search/Filter) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-accent font-semibold mb-2">
              01. Featured Work · 6 Systems (3 Live Shopify Apps)
            </p>
            <h2 id="projects-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              Production Systems &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm text-secondary leading-relaxed">
            Live Shopify apps (Presia &amp; Varia owned end-to-end, Alira contributed), desktop software, and backend architectures. Click any card for system breakdown.
          </p>
        </div>

        {/* Swiss Hairline 3x2 Project Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ProjectCardSkeleton key={idx} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
            {projectList.map((project, index) => {
              const indexLabel = String(index + 1).padStart(2, "0");
              return (
                <article
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  aria-label={`View architectural details for ${project.title}: ${project.subtitle}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  className="group min-w-0 overflow-hidden border-r border-b border-hairline bg-surface/95 hover:bg-elevated/60 transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="min-w-0">
                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted mb-3">
                      <span className="tabular-nums truncate">
                        <span className="text-accent font-semibold">{indexLabel}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </span>
                      {project.badge && (
                        <span className="text-[11px] text-secondary font-medium truncate shrink-0">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors mb-0.5">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-muted mb-3.5">{project.subtitle}</p>

                    {/* Preview Frame: Real UI Screenshot OR Technical Architecture Diagram */}
                    {project.diagramVariant ? (
                      <div className="relative w-full aspect-video rounded-sm overflow-hidden mb-3.5 bg-canvas border border-hairline group-hover:border-strong transition-colors">
                        <ProjectArchitectureDiagram variant={project.diagramVariant} compact />
                      </div>
                    ) : project.image && !failedImages[project.id] ? (
                      <div
                        className="relative w-full aspect-video rounded-sm overflow-hidden mb-3.5 bg-elevated border border-hairline group-hover:border-strong transition-colors cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedImage({
                            src: project.image!,
                            alt: project.imageAlt || `${project.title} - ${project.subtitle}`,
                            title: project.title,
                            subtitle: project.subtitle,
                            category: project.category,
                            projectId: project.id,
                          });
                          setZoomLevel(1);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label={`Expand preview image for ${project.title}`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            setExpandedImage({
                              src: project.image!,
                              alt: project.imageAlt || `${project.title} - ${project.subtitle}`,
                              title: project.title,
                              subtitle: project.subtitle,
                              category: project.category,
                              projectId: project.id,
                            });
                            setZoomLevel(1);
                          }
                        }}
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt || `${project.title} - ${project.subtitle}`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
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
                      </div>
                    ) : (
                      <div className="w-full aspect-video rounded-sm mb-3.5 bg-elevated border border-hairline flex flex-col items-center justify-center p-4 text-center">
                        <Layers size={20} className="text-accent mb-2" />
                        <span className="text-xs font-mono text-primary font-medium">{project.title}</span>
                        <span className="text-[11px] text-muted">{project.category}</span>
                      </div>
                    )}

                    {/* One-Line Case Study Result Callout */}
                    <div className="border-l-2 border-accent pl-3 py-1 mb-3 bg-elevated/40">
                      <p className="text-xs font-mono font-medium text-primary leading-snug">
                        {project.impactLine}
                      </p>
                    </div>

                    {/* Concise Purpose Description */}
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed line-clamp-2">
                      {project.purpose}
                    </p>
                  </div>

                  {/* Bottom Metadata & Action Row */}
                  <div className="space-y-3">
                    <ProjectAnalytics
                      projectId={project.id}
                      projectTitle={project.title}
                      githubUrl={project.github}
                      ownershipLabel={project.ownershipLabel}
                    />

                    {/* Tech Stack Summary */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.tech.slice(0, 3).map((t) => (
                        <TechBadge key={t} tag={t} />
                      ))}
                      {project.tech.length > 3 && (
                        <span className="text-[11px] font-mono text-muted px-1">
                          +{project.tech.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Direct Links & Architecture CTA */}
                    <div className="flex items-center justify-between pt-3 border-t border-hairline">
                      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-sm border border-hairline bg-elevated text-secondary hover:text-primary hover:border-strong transition-colors"
                            title="GitHub Repository"
                            aria-label={`${project.title} GitHub Repository`}
                          >
                            <Github size={14} />
                          </a>
                        )}
                        {project.downloadStatus === "in_progress" && !project.downloadUrl ? (
                          <span className="text-[11px] font-mono text-muted flex items-center gap-1">
                            <Clock size={12} />
                            <span>Build Pending</span>
                          </span>
                        ) : project.downloadUrl ? (
                          <a
                            href={project.downloadUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-sm border border-accent bg-accent-soft text-accent hover:bg-accent-solid hover:text-accent-contrast transition-colors"
                            title="Download Software"
                            aria-label={`${project.title} Download Installer`}
                          >
                            <Download size={14} />
                          </a>
                        ) : project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-sm border border-hairline bg-elevated text-secondary hover:text-primary hover:border-strong transition-colors"
                            title="Open Live App"
                            aria-label={`${project.title} Live App`}
                          >
                            <ExternalLink size={14} />
                          </a>
                        ) : null}
                      </div>

                      <span className="text-xs font-semibold text-accent group-hover:underline inline-flex items-center gap-1">
                        <span>Case Study</span>
                        <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {typeof document !== "undefined" &&
        createPortal(
          selectedProject && (
            <div
              className="fixed inset-0 z-[9999] overflow-y-auto bg-black/80 flex items-center justify-center p-4 sm:p-6"
              onKeyDown={(e) => {
                if (e.key === "Escape") setSelectedProject(null);
              }}
            >
              <div className="fixed inset-0" onClick={() => setSelectedProject(null)} aria-hidden="true" />

              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-modal-title"
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-3xl my-auto bg-surface border border-hairline rounded-md shadow-2xl z-10 flex flex-col max-h-[86vh] overflow-hidden"
                tabIndex={-1}
              >
                {/* Header */}
                <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-hairline bg-surface shrink-0">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-sm bg-accent-soft border border-accent/30 flex items-center justify-center text-accent shrink-0">
                      {selectedProject.category === "Desktop App" ? <Laptop size={17} /> : <Layers size={17} />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 id="project-modal-title" className="text-base sm:text-lg font-bold text-primary">
                          {selectedProject.title}
                        </h3>
                        <span className="text-xs font-mono text-muted">
                          · {calculateProjectReadTime(selectedProject)}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-muted truncate">{selectedProject.subtitle}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    autoFocus
                    onClick={() => setSelectedProject(null)}
                    className="w-9 h-9 rounded-sm border border-hairline bg-elevated hover:border-strong flex items-center justify-center text-primary transition-colors cursor-pointer shrink-0"
                    aria-label="Close modal"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-sm text-secondary">
                  {selectedProject.diagramVariant ? (
                    <div className="w-full aspect-video rounded-sm overflow-hidden border border-hairline bg-canvas">
                      <ProjectArchitectureDiagram variant={selectedProject.diagramVariant} />
                    </div>
                  ) : (
                    selectedProject.image &&
                    !failedImages[selectedProject.id] && (
                      <div
                        className="w-full aspect-video rounded-sm overflow-hidden border border-hairline bg-elevated cursor-pointer"
                        onClick={() => {
                          setExpandedImage({
                            src: selectedProject.image!,
                            alt: selectedProject.imageAlt || `${selectedProject.title} - ${selectedProject.subtitle}`,
                            title: selectedProject.title,
                            subtitle: selectedProject.subtitle,
                            category: selectedProject.category,
                            projectId: selectedProject.id,
                          });
                          setZoomLevel(1);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label="View image full screen"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setExpandedImage({
                              src: selectedProject.image!,
                              alt: selectedProject.imageAlt || `${selectedProject.title} - ${selectedProject.subtitle}`,
                              title: selectedProject.title,
                              subtitle: selectedProject.subtitle,
                              category: selectedProject.category,
                              projectId: selectedProject.id,
                            });
                            setZoomLevel(1);
                          }
                        }}
                      >
                        <img
                          src={selectedProject.image}
                          alt={selectedProject.imageAlt || `${selectedProject.title} - ${selectedProject.subtitle}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )
                  )}

                  {/* Outcome Highlight Banner */}
                  <div className="border-l-2 border-accent pl-4 py-2 bg-elevated/50">
                    <p className="text-[11px] font-mono text-muted uppercase tracking-wider mb-0.5">
                      Key Engineering Outcome
                    </p>
                    <p className="text-xs sm:text-sm font-mono font-medium text-primary">
                      {selectedProject.impactLine}
                    </p>
                  </div>

                  {selectedProject.downloadSize && (
                    <div className="p-4 border border-hairline bg-elevated/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <HardDrive size={16} className="text-accent shrink-0" />
                        <div>
                          <p className="text-xs font-semibold text-primary">
                            Binary Distribution Package {selectedProject.version ? `· v${selectedProject.version}` : ""}
                          </p>
                          <p className="text-xs font-mono text-muted">
                            {selectedProject.distributionType || "Windows Installer & Portable"}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-secondary">{selectedProject.downloadSize}</span>
                    </div>
                  )}

                  {selectedProject.downloadStatus === "in_progress" && !selectedProject.downloadUrl && (
                    <div className="p-4 border border-hairline bg-elevated/40 flex items-start gap-3">
                      <Clock size={16} className="text-accent shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-primary">Download Package In Progress (v3.0.2)</p>
                        <p className="text-xs text-secondary mt-0.5 leading-relaxed">
                          {selectedProject.downloadPendingNotice || "The Windows installer package is currently pending release."}
                        </p>
                      </div>
                    </div>
                  )}

                  <ProjectAnalytics
                    projectId={selectedProject.id}
                    projectTitle={selectedProject.title}
                    githubUrl={selectedProject.github}
                    ownershipLabel={selectedProject.ownershipLabel}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 border border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline">
                    <div className="p-4">
                      <h4 className="text-xs font-mono font-semibold text-accent mb-2">Core Purpose</h4>
                      <p className="text-xs text-secondary leading-relaxed">{selectedProject.purpose}</p>
                    </div>
                    <div className="p-4">
                      <h4 className="text-xs font-mono font-semibold text-accent mb-2">Target Use Case</h4>
                      <p className="text-xs text-secondary leading-relaxed">{selectedProject.applicability}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono font-semibold text-accent mb-2 flex items-center gap-1.5">
                      <Server size={13} /> Architecture &amp; Implementation
                    </h4>
                    <div className="p-4 border border-hairline bg-elevated/30">
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed whitespace-pre-line">
                        {selectedProject.longDesc}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono font-semibold text-accent mb-2">Production Highlights</h4>
                    <ul className="border border-hairline divide-y divide-hairline">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i} className="px-4 py-3 flex items-start gap-2.5 text-xs text-secondary">
                          <CheckCircle2 size={14} className="text-accent shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono font-semibold text-accent mb-2">Technology Stack</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tech.map((t) => (
                        <TechBadge key={t} tag={t} size="md" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 z-20 px-5 sm:px-6 py-4 border-t border-hairline bg-surface flex items-center justify-between gap-3 shrink-0">
                  <div className="text-xs font-mono text-muted">
                    Role:{" "}
                    <span className="text-primary font-medium">{selectedProject.ownershipLabel}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3.5 py-2 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                    )}

                    {selectedProject.downloadUrl ? (
                      <a
                        href={selectedProject.downloadUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Download size={14} />
                        <span>Download Installer</span>
                      </a>
                    ) : selectedProject.link ? (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <ExternalLink size={14} />
                        <span>Launch App</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedProject(null)}
                        className="px-4 py-2 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-medium transition-colors cursor-pointer"
                      >
                        Close
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ),
          document.body
        )}

      {/* Fullscreen Image Lightbox */}
      {typeof document !== "undefined" &&
        createPortal(
          expandedImage && (
            <div
              className="fixed inset-0 z-[250] flex flex-col justify-between bg-black/92 p-4 sm:p-6 overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label={`${expandedImage.title} Fullscreen Preview`}
              onClick={() => {
                setExpandedImage(null);
                setZoomLevel(1);
              }}
            >
              {/* Top Controls */}
              <div
                className="relative z-10 flex items-center justify-between gap-4 pb-3 border-b border-white/15 shrink-0"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-white truncate">
                    {expandedImage.title}{" "}
                    <span className="text-xs text-slate-400 font-normal hidden sm:inline">
                      · {expandedImage.subtitle}
                    </span>
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="flex items-center bg-white/10 rounded-sm p-0.5 border border-white/15">
                    <button
                      type="button"
                      onClick={() => handleNavigateImage("prev")}
                      className="w-8 h-8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Previous project image"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-xs font-mono tabular-nums text-slate-200 px-2">
                      {projectsWithImages.findIndex((p) => p.id === expandedImage.projectId) + 1} /{" "}
                      {projectsWithImages.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleNavigateImage("next")}
                      className="w-8 h-8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Next project image"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="hidden sm:flex items-center bg-white/10 rounded-sm p-0.5 border border-white/15">
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                      className="w-8 h-8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Zoom out"
                    >
                      <ZoomOut size={15} />
                    </button>
                    <span className="text-xs font-mono tabular-nums text-slate-200 px-2">
                      {Math.round(zoomLevel * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomLevel((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                      className="w-8 h-8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
                      aria-label="Zoom in"
                    >
                      <ZoomIn size={15} />
                    </button>
                    {zoomLevel !== 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        className="w-8 h-8 hover:bg-white/15 flex items-center justify-center text-white border-l border-white/15 cursor-pointer"
                        aria-label="Reset zoom"
                      >
                        <RotateCcw size={14} />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setExpandedImage(null);
                      setZoomLevel(1);
                    }}
                    className="w-9 h-9 rounded-sm bg-accent-solid hover:bg-accent-hover text-white flex items-center justify-center cursor-pointer"
                    aria-label="Close fullscreen preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Image Viewport */}
              <div
                className="relative flex-1 flex items-center justify-center overflow-auto py-4"
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              >
                <img
                  src={expandedImage.src}
                  alt={expandedImage.alt}
                  referrerPolicy="no-referrer"
                  style={{ transform: `scale(${zoomLevel})` }}
                  className="max-w-full max-h-[75vh] object-contain rounded-sm border border-white/15 transition-transform duration-150"
                />
              </div>

              {/* Footer Hint */}
              <div className="relative z-10 text-center pt-2.5 border-t border-white/15 text-slate-400 text-xs font-mono shrink-0 flex items-center justify-between">
                <span className="hidden sm:inline">Arrow keys to navigate · Esc to close</span>
                <span className="mx-auto sm:mx-0 text-white font-medium">{expandedImage.category}</span>
              </div>
            </div>
          ),
          document.body
        )}
    </section>
  );
}
