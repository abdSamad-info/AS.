import { ArrowRight, FileText, Github, Linkedin, MapPin, Briefcase, Code2, Database, Layers } from "lucide-react";
import { useState, useCallback } from "react";
import { motion } from "motion/react";

interface HeroProps {
  onNavigateResume: () => void;
  onExploreProjects: () => void;
}

const snapshotCards = [
  { icon: Briefcase, label: "Experience", value: "1.7+ Years", sub: "Glacier Agency" },
  { icon: Code2, label: "Core Stack", value: "PERN · MERN & TS", sub: "Node · React · Next" },
  { icon: Database, label: "Data & Cloud", value: "Postgres · GCP", sub: "MongoDB · Firestore" },
  { icon: Layers, label: "Shopify Apps", value: "3 Live Apps", sub: "Built 2 · Contrib. 1" },
];

export default function Hero({ onNavigateResume, onExploreProjects }: HeroProps) {
  const [imgSrc, setImgSrc] = useState("/api/images/profile");
  const [retried, setRetried] = useState(false);

  const handleImgError = useCallback(() => {
    if (!retried) {
      setRetried(true);
      setImgSrc("/images/profiles.jpg");
    }
  }, [retried]);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative w-full pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-28 border-b border-hairline"
    >
      {/* Ambient Electric Blue & Champagne Gold Subtle Backdrop Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[28rem] h-[28rem] rounded-full opacity-20 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--palette-bright) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 w-[22rem] h-[22rem] rounded-full opacity-12 blur-3xl"
        style={{
          background: "radial-gradient(circle, var(--secondary-mid) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns: Backend-Focused Full-Stack Developer Hero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <p className="text-xs sm:text-sm font-mono font-medium text-[var(--secondary-bright)] mb-4">
              Full-Stack Software Engineer (Backend-Focused) · Remote &amp; On-Site Ready
            </p>

            <h1
              id="hero-heading"
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-primary leading-[1.1] mb-6"
            >
              Building scalable{" "}
              <span className="text-gradient-brand">Backend Systems</span> &amp; Full-Stack Web Apps.
            </h1>

            <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-2xl mb-8">
              I&apos;m <strong className="font-semibold text-primary">Abdul Samad</strong>, a backend-focused full-stack
              JavaScript &amp; TypeScript engineer with{" "}
              <strong className="font-semibold text-primary">1.7+ years</strong> of production experience across
              Node.js, Express, React, PostgreSQL, MongoDB, Google Cloud, and live Shopify apps at{" "}
              <strong className="font-semibold text-primary">Glacier Agency</strong>.
            </p>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreProjects}
                className="min-h-[46px] px-6 py-3 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold inline-flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={onNavigateResume}
                className="min-h-[46px] px-5 py-3 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-primary text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <FileText size={16} className="text-[var(--secondary-bright)]" />
                <span>View Resume</span>
              </button>

              <div className="flex items-center gap-2.5 sm:pl-2">
                <a
                  href="https://github.com/ABDLSamaD"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="w-11 h-11 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-secondary hover:text-primary flex items-center justify-center transition-colors"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/abdul-samad-421793309"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="w-11 h-11 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-secondary hover:text-primary flex items-center justify-center transition-colors"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Columns: Glass Bento Profile & Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="rounded-2xl border border-hairline bg-surface/88 backdrop-blur-md p-5 sm:p-6 shadow-xl shadow-black/20 space-y-5">
              {/* Profile Header Row */}
              <div className="flex items-center gap-4 pb-5 border-b border-hairline">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden border border-strong/60 bg-elevated shrink-0">
                  <img
                    src={imgSrc}
                    alt="Abdul Samad"
                    referrerPolicy="no-referrer"
                    onError={handleImgError}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base sm:text-lg font-bold text-primary truncate">Abdul Samad</p>
                  <p className="text-xs sm:text-sm text-accent font-medium truncate">
                    Software Engineer · Glacier Agency
                  </p>
                  <p className="text-xs text-secondary flex items-center gap-1 mt-0.5 truncate">
                    <MapPin size={12} className="text-[var(--secondary-bright)] shrink-0" />
                    <span className="truncate">Karachi, PK · Remote &amp; On-Site</span>
                  </p>
                </div>
              </div>

              {/* Clean 2x2 Responsive Metrics Grid (High Contrast, Readable Type, Zero Overflow) */}
              <div className="grid grid-cols-2 gap-3">
                {snapshotCards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="min-w-0 rounded-xl border border-hairline bg-elevated/65 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-muted truncate">{item.label}</span>
                        <Icon size={14} className="text-accent shrink-0" />
                      </div>
                      <p className="font-display text-sm sm:text-base font-bold text-primary tabular-nums truncate">
                        {item.value}
                      </p>
                      <p className="text-xs text-secondary truncate">{item.sub}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
