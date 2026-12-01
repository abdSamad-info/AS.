import { ArrowDownRight, Github, Linkedin, Sun, Moon, Mail } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Hero() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <section className="pt-6 pb-8 sm:pt-8 sm:pb-10 border-b border-hairline bg-transparent">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        {/* Top Swiss Utility Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 text-xs font-mono text-muted">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-primary font-semibold">Software Engineer</span>
            <span aria-hidden="true">·</span>
            <span>Full Stack &amp; Backend</span>
            <span aria-hidden="true">·</span>
            <span>Karachi, PK (Remote &amp; On-Site Ready)</span>
            <span aria-hidden="true">·</span>
            <span className="text-accent font-semibold">Open to Remote &amp; On-Site Roles</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/ABDLSamaD"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors whitespace-nowrap"
            >
              <Github size={14} />
              <span>GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/abdul-samad-421793309"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-secondary hover:text-primary transition-colors whitespace-nowrap"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-hairline bg-surface hover:border-strong text-primary transition-colors whitespace-nowrap cursor-pointer"
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={13} className="text-accent" /> : <Moon size={13} className="text-accent" />}
              <span>{isDark ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>

        {/* Compact Swiss Technical Grid Intro Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-surface/95">
          {/* Left 8 Columns: Concise Editorial Headline & Distinct Actions */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-[1.12] text-primary max-w-2xl text-balance mb-3">
                Building reliable backend systems, APIs, and Shopify apps.
              </h1>
              <p className="text-sm sm:text-[15px] text-secondary leading-relaxed max-w-2xl">
                I diagnose p95/p99 latency spikes, eliminate N+1 database queries, and ship production Shopify merchant apps and PostgreSQL backends with Node.js, TypeScript, and Google Cloud.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight size={15} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Mail size={14} className="text-accent" />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>

          {/* Right 4 Columns: Strictly Aligned Impact Metrics Ledger */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-hairline bg-elevated/45 grid grid-rows-4 divide-y divide-hairline">
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-muted whitespace-nowrap">Shopify Apps Live</span>
              <span className="text-sm font-bold font-mono tabular-nums text-accent text-right whitespace-nowrap">
                3 Live (Presia · Varia · Alira)
              </span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-muted whitespace-nowrap">Query Latency Cut</span>
              <span className="text-sm font-bold font-mono tabular-nums text-primary text-right whitespace-nowrap">
                30%+ (Indexed Pipelines)
              </span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-muted whitespace-nowrap">Core Focus</span>
              <span className="text-xs font-mono font-semibold text-primary text-right whitespace-nowrap">
                p95/p99 APIs · Node · Postgres
              </span>
            </div>
            <div className="px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-muted whitespace-nowrap">Current Role</span>
              <span className="text-xs font-mono font-semibold text-primary text-right truncate">
                Glacier Agency (Remote)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
