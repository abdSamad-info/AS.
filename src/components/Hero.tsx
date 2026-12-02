import { ArrowDownRight, Github, Linkedin, Sun, Moon, Mail } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const heroMetrics = [
  {
    label: "Shopify Apps Live",
    mobileLabel: "Shopify Live",
    value: "3 Apps",
    detail: "Presia · Varia · Alira",
    accent: true,
  },
  {
    label: "Query Latency Cut",
    mobileLabel: "Query Latency",
    value: "30%+ Cut",
    detail: "Indexed Pipelines",
    accent: false,
  },
  {
    label: "Core Focus",
    mobileLabel: "Core Focus",
    value: "p95/p99 APIs",
    detail: "Node · TS · Postgres",
    accent: false,
  },
  {
    label: "Current Role",
    mobileLabel: "Current Role",
    value: "Glacier Agency",
    detail: "Toronto · Remote",
    accent: false,
  },
];

export default function Hero() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <section className="pt-4 pb-8 sm:pt-8 sm:pb-10 border-b border-hairline bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top Swiss Utility Strip — Compact & Clean on Mobile */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 pb-3.5 sm:pb-4 text-[11px] sm:text-xs font-mono text-muted">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            <span className="text-primary font-semibold">Software Engineer</span>
            <span aria-hidden="true">·</span>
            <span className="hidden sm:inline">Full Stack &amp; Backend</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>Karachi, PK</span>
            <span aria-hidden="true">·</span>
            <span className="text-accent font-semibold">Remote &amp; On-Site Ready</span>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 pt-1 sm:pt-0 border-t border-hairline sm:border-t-0">
            <div className="flex items-center gap-3.5">
              <a
                href="https://github.com/ABDLSamaD"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/abdul-samad-421793309"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-hairline bg-surface hover:border-strong text-primary transition-colors cursor-pointer shrink-0"
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={13} className="text-accent" /> : <Moon size={13} className="text-accent" />}
              <span>{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>

        {/* Compact Swiss Technical Grid Intro Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-surface/95 overflow-hidden">
          {/* Left 8 Columns: Editorial Headline & Mobile-Ready Actions */}
          <div className="lg:col-span-8 min-w-0 p-5 sm:p-8 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="min-w-0">
              <p className="sm:hidden text-[11px] font-mono uppercase tracking-wider text-accent font-semibold mb-2">
                Backend · APIs · Shopify Systems
              </p>
              <h1 className="text-[1.65rem] sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.16] sm:leading-[1.12] text-primary max-w-2xl text-balance mb-3">
                Building reliable backend systems, APIs, and Shopify apps.
              </h1>
              <p className="text-[13.5px] sm:text-[15px] text-secondary leading-relaxed max-w-2xl">
                I diagnose p95/p99 latency spikes, eliminate N+1 database queries, and ship production Shopify merchant apps and PostgreSQL backends with Node.js, TypeScript, and Google Cloud.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold transition-colors"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight size={15} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-semibold transition-colors"
              >
                <Mail size={14} className="text-accent" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* Right 4 Columns: Responsive 2x2 Swiss Grid on Mobile/Tablet -> 4-Row Ledger on Desktop */}
          <div className="lg:col-span-4 min-w-0 border-t lg:border-t-0 lg:border-l border-hairline bg-elevated/45 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-4">
            {heroMetrics.map((metric, idx) => {
              const isLeftMobileCol = idx % 2 === 0;
              const isTopMobileRow = idx < 2;
              return (
                <div
                  key={metric.label}
                  className={`min-w-0 px-4 py-3.5 sm:px-5 sm:py-4 lg:py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1 lg:gap-3 ${
                    isLeftMobileCol ? "border-r lg:border-r-0 border-hairline" : ""
                  } ${
                    isTopMobileRow ? "border-b border-hairline" : idx < 3 ? "lg:border-b border-hairline" : ""
                  }`}
                >
                  <span className="text-[10px] sm:text-[11px] lg:text-xs font-mono uppercase lg:normal-case tracking-wider lg:tracking-normal text-muted truncate">
                    <span className="lg:hidden">{metric.mobileLabel}</span>
                    <span className="hidden lg:inline">{metric.label}</span>
                  </span>

                  <div className="min-w-0 lg:text-right">
                    <p
                      className={`text-sm sm:text-base lg:text-sm font-bold font-mono tabular-nums leading-tight ${
                        metric.accent ? "text-accent" : "text-primary"
                      }`}
                    >
                      {metric.value}
                    </p>
                    <p className="text-[11px] font-mono text-secondary leading-snug mt-0.5 break-words">
                      {metric.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
