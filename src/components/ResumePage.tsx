import {
  ArrowLeft,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  MapPin,
  Printer,
  Store,
} from "lucide-react";
import { motion } from "motion/react";

interface ResumePageProps {
  onBack: () => void;
  onSelectProject: (slug: string) => void;
}

export default function ResumePage({ onBack, onSelectProject }: ResumePageProps) {
  const handleDownloadPdf = () => {
    const link = document.createElement("a");
    link.href = "/Abdul-Samad-Resume.pdf";
    link.download = "Abdul-Samad-Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="w-full py-10 sm:py-14 lg:py-16">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-hairline no-print">
          <button
            type="button"
            onClick={onBack}
            className="self-start min-h-[42px] inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="text-accent" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-primary text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer size={15} className="text-[var(--secondary-bright)]" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="min-h-[42px] px-5 py-2 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer whitespace-nowrap"
            >
              <Download size={15} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Full-Page Resume Document */}
        <motion.div
          id="printable-resume"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-hairline bg-surface/92 backdrop-blur-sm p-6 sm:p-10 lg:p-12 space-y-10"
        >
          {/* Resume Header */}
          <header className="pb-8 border-b border-hairline space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[var(--secondary-bright)] font-medium mb-2">
                  Open to Remote &amp; On-Site Software Engineering Roles
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                  Abdul Samad
                </h1>
                <p className="text-base text-accent font-semibold mt-1.5">
                  Backend-Focused Full-Stack Software Engineer · Node.js, TypeScript, PERN/MERN &amp; Cloud
                </p>
              </div>

              <div className="text-xs font-mono text-secondary space-y-1.5 sm:text-right">
                <p className="inline-flex items-center gap-1.5 sm:justify-end">
                  <MapPin size={13} className="text-[var(--secondary-bright)] shrink-0" />
                  <span>Karachi, Pakistan (Remote &amp; On-Site)</span>
                </p>
                <p className="text-muted">abdsamad.online</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-secondary">
              <a
                href="https://github.com/ABDLSamaD"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <Github size={14} className="text-accent" />
                <span>github.com/ABDLSamaD</span>
                <ExternalLink size={11} className="text-muted" />
              </a>
              <a
                href="https://www.linkedin.com/in/abdul-samad-421793309"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
              >
                <Linkedin size={14} className="text-accent" />
                <span>linkedin.com/in/abdul-samad-421793309</span>
                <ExternalLink size={11} className="text-muted" />
              </a>
            </div>
          </header>

          {/* Professional Summary */}
          <section className="space-y-3">
            <h2 className="text-xs font-mono font-semibold text-[var(--secondary-bright)] uppercase tracking-wider">
              Professional Summary
            </h2>
            <p className="text-sm sm:text-[15px] text-secondary leading-relaxed">
              Backend-focused Full-Stack Software Engineer with{" "}
              <strong className="text-primary font-semibold">1.7+ years</strong> of production experience building
              JavaScript &amp; TypeScript applications with{" "}
              <strong className="text-primary font-semibold">
                Node.js, Express, React, Next.js, PostgreSQL, MongoDB, Firestore, and Google Cloud Platform
              </strong>
              , alongside live Shopify production apps and Liquid storefront customizations. Focused on API
              architecture, p95/p99 latency debugging, database indexing, authentication, and reliable cloud
              deployments.
            </p>
          </section>

          {/* Work Experience */}
          <section className="space-y-4">
            <h2 className="text-xs font-mono font-semibold text-[var(--secondary-bright)] uppercase tracking-wider">
              Work Experience
            </h2>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="font-display text-lg font-bold text-primary">
                    Software Engineer — Glacier Agency
                  </h3>
                  <p className="text-xs text-secondary">Toronto, Canada (Remote)</p>
                </div>
                <span className="text-xs font-mono text-accent tabular-nums">May 2025 – Present</span>
              </div>

              <ul className="list-disc list-outside ml-5 space-y-2.5 text-sm text-secondary leading-relaxed">
                <li>
                  Develop and maintain backend-focused full-stack JavaScript &amp; TypeScript applications using
                  Node.js, Express, React, PostgreSQL, MongoDB, and Google Cloud Platform.
                </li>
                <li>
                  Build and ship live Shopify applications (<strong className="text-primary">Presia</strong> and{" "}
                  <strong className="text-primary">Varia</strong>) and contribute to{" "}
                  <strong className="text-primary">Alira</strong> — covering GraphQL Admin &amp; Billing APIs, Cart
                  Transform pricing, webhooks, Liquid templates, and React App Bridge dashboards.
                </li>
                <li>
                  Diagnose p95/p99 latency spikes in production APIs: trace slow endpoints, remove in-loop DB
                  reads/writes and repeated queries, and add missing PostgreSQL/MongoDB indexes and caching.
                </li>
                <li>
                  Implement OAuth 2.0, JWT, and HttpOnly session authentication flows alongside Google Cloud App Engine,
                  Cloud SQL, and Cloud Storage pipelines.
                </li>
              </ul>
            </div>
          </section>

          {/* Selected Production Apps */}
          <section className="space-y-4">
            <h2 className="text-xs font-mono font-semibold text-[var(--secondary-bright)] uppercase tracking-wider">
              Selected Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-hairline bg-elevated/50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject("presia")}
                    className="font-display font-bold text-primary hover:text-accent transition-colors cursor-pointer text-left"
                  >
                    Presia · Shopify App
                  </button>
                  <a
                    href="https://apps.shopify.com/presia"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1 no-print"
                  >
                    <Store size={12} />
                    <span>App Store</span>
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Built &amp; Shipped (Agency) · Prescription eyewear &amp; lens customization app with upload
                  workflows, conditional lens pricing, and checkout order sync.
                </p>
              </div>

              <div className="rounded-xl border border-hairline bg-elevated/50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject("varia")}
                    className="font-display font-bold text-primary hover:text-accent transition-colors cursor-pointer text-left"
                  >
                    Varia · Shopify App
                  </button>
                  <a
                    href="https://apps.shopify.com/varia"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1 no-print"
                  >
                    <Store size={12} />
                    <span>App Store</span>
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Built &amp; Shipped (Agency) · Product options &amp; personalization app with conditional logic,
                  widgets, and Shopify Cart Transform add-on pricing.
                </p>
              </div>

              <div className="rounded-xl border border-hairline bg-elevated/50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject("alira")}
                    className="font-display font-bold text-primary hover:text-accent transition-colors cursor-pointer text-left"
                  >
                    Alira · Shopify App
                  </button>
                  <a
                    href="https://kordesc.com/alira"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-accent hover:underline inline-flex items-center gap-1 no-print"
                  >
                    <ExternalLink size={12} />
                    <span>Kordesc</span>
                  </a>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Core Contributor (Agency) · Privacy-first storefront face measurement app capturing 8 optical sizing
                  metrics with Firestore configs &amp; Billing GraphQL.
                </p>
              </div>

              <div className="rounded-xl border border-hairline bg-elevated/50 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject("forge")}
                    className="font-display font-bold text-primary hover:text-accent transition-colors cursor-pointer text-left"
                  >
                    Forge · Desktop App
                  </button>
                  <span className="text-xs font-mono text-secondary">v3.0.2</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Personal Project · Offline-first Electron + Vite desktop workspace built with React, TypeScript,
                  typed IPC bridge, and local JSON storage.
                </p>
              </div>
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-4">
            <h2 className="text-xs font-mono font-semibold text-[var(--secondary-bright)] uppercase tracking-wider">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="font-semibold text-primary">Backend &amp; APIs</p>
                <p className="text-xs text-secondary leading-relaxed">
                  Node.js, Express.js, REST &amp; GraphQL APIs, p95/p99 Latency Profiling &amp; Caching, Socket.io,
                  OAuth 2.0 &amp; JWT
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-primary">Databases &amp; Cloud</p>
                <p className="text-xs text-secondary leading-relaxed">
                  PostgreSQL &amp; Query Indexing, MongoDB, Firestore, Google Cloud Platform (App Engine, Cloud SQL,
                  Cloud Storage), Docker
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-primary">JavaScript &amp; Frontend</p>
                <p className="text-xs text-secondary leading-relaxed">
                  JavaScript (ES6+), TypeScript, React.js, Next.js, Tailwind CSS, Vite, Electron
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-primary">Shopify Ecosystem</p>
                <p className="text-xs text-secondary leading-relaxed">
                  GraphQL Admin &amp; Billing APIs, Webhooks, Cart Transform, App Bridge, Liquid Templates
                </p>
              </div>
            </div>
          </section>

          {/* Education & Certifications */}
          <section className="pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-semibold text-[var(--secondary-bright)] uppercase tracking-wider mb-2">
                Education
              </h2>
              <p className="font-display font-bold text-primary">BS in Computer Science</p>
              <p className="text-sm text-secondary">University of Sindh, Jamshoro</p>
              <p className="text-xs font-mono text-secondary tabular-nums">Jan 2020 – Dec 2023</p>
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xs font-mono font-semibold text-[var(--secondary-bright)] uppercase tracking-wider mb-2">
                Certification &amp; Languages
              </h2>
              <p className="text-sm text-secondary">
                <strong className="text-primary font-semibold">MERN Stack Certified</strong> — Hazza Institute of
                Technology (2023)
              </p>
              <p className="text-xs font-mono text-secondary pt-1">English (Professional) · Urdu (Native)</p>
            </div>
          </section>
        </motion.div>
      </div>
    </section>
  );
}
