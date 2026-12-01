import { useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Download,
  FileText,
  Mail,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  CheckCircle2,
  Layers,
  Terminal,
  Cpu,
  GraduationCap,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Abdul-Samad-Resume.pdf";
    link.download = "Abdul-Samad-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {typeof document !== "undefined" &&
        createPortal(
          isOpen && (
            <div className="fixed inset-0 z-[9999] overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
              <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

              <div
                ref={modalRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="resume-modal-title"
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl my-auto bg-surface border border-hairline rounded-md shadow-2xl z-10 flex flex-col max-h-[88vh] overflow-hidden"
              >
                {/* Modal Header */}
                <div className="sticky top-0 z-20 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-hairline bg-surface shrink-0 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-sm bg-accent-soft border border-accent/25 flex items-center justify-center text-accent shrink-0">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h3 id="resume-modal-title" className="text-base font-bold text-primary">
                        Abdul Samad
                      </h3>
                      <p className="text-xs font-mono text-muted">Software Engineer · Production Resume</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Download size={14} />
                      <span>Download PDF</span>
                    </button>

                    <button
                      ref={closeButtonRef}
                      type="button"
                      onClick={onClose}
                      className="w-9 h-9 rounded-sm border border-hairline bg-elevated hover:border-strong flex items-center justify-center text-primary transition-colors cursor-pointer"
                      aria-label="Close resume modal"
                    >
                      <X size={17} />
                    </button>
                  </div>
                </div>

                {/* Modal Body */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  <div id="printable-resume" className="bg-canvas border border-hairline p-5 sm:p-8 text-secondary space-y-7">
                    {/* Top CV Header */}
                    <div className="border-b border-hairline pb-6">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-mono text-accent font-medium mb-1">
                            Open to Remote &amp; On-Site Software Engineering Roles
                          </p>
                          <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                            Abdul Samad
                          </h1>
                          <p className="text-sm font-medium text-secondary mt-1">
                            Software Engineer · Full Stack · Node.js · TypeScript · PostgreSQL · GCP
                          </p>
                        </div>

                        <div className="text-xs text-secondary space-y-1.5 font-mono sm:text-right">
                          <p className="flex items-center sm:justify-end gap-2">
                            <MapPin size={13} className="text-accent shrink-0" /> Karachi, PK (Remote &amp; On-Site)
                          </p>
                          <p className="flex items-center sm:justify-end gap-2">
                            <Mail size={13} className="text-accent shrink-0" /> Contact via Portfolio Form / PDF
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-hairline text-xs font-medium">
                        <a
                          href="https://github.com/ABDLSamaD"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-hairline bg-surface hover:border-strong text-primary transition-colors"
                        >
                          <Github size={13} className="text-accent" />
                          <span>github.com/ABDLSamaD</span>
                          <ExternalLink size={11} className="text-muted" />
                        </a>
                        <a
                          href="https://linkedin.com/in/abdul-samad-421793309"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-hairline bg-surface hover:border-strong text-primary transition-colors"
                        >
                          <Linkedin size={13} className="text-accent" />
                          <span>linkedin.com/in/abdul-samad</span>
                          <ExternalLink size={11} className="text-muted" />
                        </a>
                      </div>
                    </div>

                    {/* Professional Summary */}
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <Terminal size={15} className="text-accent" />
                        <h2 className="text-xs font-mono font-semibold text-accent">Professional Summary</h2>
                      </div>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed border border-hairline bg-surface p-4">
                        Software Engineer building production web applications and Shopify merchant backends using{" "}
                        <strong className="text-primary">Node.js, Express.js, TypeScript, React, Next.js, PostgreSQL, MongoDB, and Google Cloud Platform</strong>. Diagnoses p95/p99 API latency spikes, removes in-loop DB queries, adds missing indexes and caching, and ships live Shopify applications (Presia, Varia, Alira) at Glacier Agency.
                      </p>
                    </div>

                    {/* Technical Skills */}
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <Cpu size={15} className="text-accent" />
                        <h2 className="text-xs font-mono font-semibold text-accent">Technical Skills</h2>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 border border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline bg-surface text-xs">
                        <div className="divide-y divide-hairline">
                          <div className="p-3.5 space-y-1">
                            <span className="font-bold text-primary block">Programming &amp; Core</span>
                            <span className="text-secondary leading-relaxed">TypeScript, JavaScript (ES6+), HTML5, CSS3, Data Structures &amp; Algorithms</span>
                          </div>
                          <div className="p-3.5 space-y-1">
                            <span className="font-bold text-primary block">Backend &amp; APIs</span>
                            <span className="text-secondary leading-relaxed">Node.js, Express.js, RESTful APIs, GraphQL Admin APIs, Latency Profiling, JWT, OAuth 2.0, Webhooks</span>
                          </div>
                        </div>
                        <div className="divide-y divide-hairline">
                          <div className="p-3.5 space-y-1">
                            <span className="font-bold text-primary block">Databases &amp; Cloud</span>
                            <span className="text-secondary leading-relaxed">PostgreSQL, MongoDB, Firestore, Query Indexing, Connection Pooling, GCP (App Engine, Cloud Storage, Secret Manager)</span>
                          </div>
                          <div className="p-3.5 space-y-1">
                            <span className="font-bold text-primary block">Frontend &amp; Tools</span>
                            <span className="text-secondary leading-relaxed">React.js, Next.js, Vite, Tailwind CSS, Material UI, Component Architecture, Git &amp; GitHub</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Work Experience */}
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <Layers size={15} className="text-accent" />
                        <h2 className="text-xs font-mono font-semibold text-accent">Work Experience</h2>
                      </div>
                      <div className="p-4 sm:p-5 border border-hairline bg-surface space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-hairline">
                          <div>
                            <h3 className="text-sm font-bold text-primary">Software Engineer — Glacier Agency</h3>
                            <p className="text-xs text-muted">Toronto, Canada (Remote)</p>
                          </div>
                          <span className="text-xs text-accent font-mono">May 2025 – Present</span>
                        </div>
                        <ul className="list-disc list-outside ml-4 space-y-1.5 text-xs text-secondary leading-relaxed">
                          <li>Diagnose p95/p99 latency spikes in production REST &amp; GraphQL APIs: trace slow endpoints, remove in-loop DB reads/writes and repeated queries, and add missing PostgreSQL/MongoDB indexes and caching.</li>
                          <li>Own and ship live Shopify apps (Presia, Varia) and contribute to Alira — building App Bridge embedded dashboards, optical pricing engines, Billing GraphQL quotas, and HMAC-verified webhook pipelines.</li>
                          <li>Optimize PostgreSQL &amp; MongoDB schemas with composite indexing and connection pooling (30%+ faster availability queries on concurrent booking workloads).</li>
                          <li>Architect OAuth 2.0, JWT, and HttpOnly session authentication flows alongside Google Cloud Storage upload pipelines and App Engine deployments.</li>
                        </ul>
                      </div>
                    </div>

                    {/* Education & Certifications */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 border border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline bg-surface">
                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <GraduationCap size={15} className="text-accent" />
                          <h2 className="text-xs font-mono font-semibold text-accent">Education</h2>
                        </div>
                        <div className="text-xs space-y-1">
                          <p className="font-bold text-primary">BS in Computer Science</p>
                          <p className="text-secondary">University of Sindh Jamshoro, Sindh</p>
                          <p className="text-muted font-mono">Jan 2020 – Dec 2023</p>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <CheckCircle2 size={15} className="text-accent" />
                          <h2 className="text-xs font-mono font-semibold text-accent">Certifications &amp; Languages</h2>
                        </div>
                        <div className="text-xs space-y-1">
                          <p className="text-secondary"><strong className="text-primary">MERN Stack Certified:</strong> Hazza Institute (2023)</p>
                          <p className="text-secondary"><strong className="text-primary">Writing Machine Exhibition:</strong> Univ. of Sindh (2022)</p>
                          <p className="text-muted pt-1 font-mono">Languages: English (Professional), Urdu (Native)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ),
          document.body
        )}
    </>
  );
}
