import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

interface ExperienceConfig {
  experienceYears?: string;
  currentRole?: string;
  currentCompany?: string;
  location?: string;
  period?: string;
  experienceBullets?: string[];
  education?: {
    degree?: string;
    period?: string;
    institution?: string;
  };
}

const DEFAULT_BULLETS = [
  "Develop and maintain backend-focused full-stack JavaScript & TypeScript applications (Node.js, Express, React, PostgreSQL, MongoDB) from API architecture through production deployment on Google Cloud Platform.",
  "Build and ship live production Shopify applications (Presia and Varia) and contribute to Alira — covering GraphQL Admin & Billing APIs, Cart Transform logic, webhooks, and React App Bridge dashboards.",
  "Diagnose p95/p99 latency spikes in production APIs: trace slow endpoints, remove in-loop DB reads/writes and repeated queries, and add missing PostgreSQL/MongoDB indexes and caching.",
  "Design secure authentication flows (OAuth 2.0, JWT, HttpOnly cookies) and automated cloud storage/deployment pipelines across GCP App Engine, Cloud SQL, and Cloud Storage.",
];

export default function Experience() {
  const [config, setConfig] = useState<ExperienceConfig>({
    experienceYears: "1.7+",
    currentRole: "Software Engineer",
    currentCompany: "Glacier Agency",
    location: "Toronto, Canada (Remote)",
    period: "May 2025 – Present",
    experienceBullets: DEFAULT_BULLETS,
    education: {
      degree: "BS in Computer Science",
      period: "Jan 2020 – Dec 2023",
      institution: "University of Sindh · Jamshoro, Pakistan",
    },
  });

  useEffect(() => {
    const handleUpdated = (e: Event) => {
      const custom = e as CustomEvent<ExperienceConfig>;
      if (custom.detail) {
        setConfig((prev) => ({
          ...prev,
          ...custom.detail,
          experienceYears:
            custom.detail.experienceYears && custom.detail.experienceYears !== "1.6+"
              ? custom.detail.experienceYears
              : prev.experienceYears,
          experienceBullets:
            custom.detail.experienceBullets && custom.detail.experienceBullets.length > 0
              ? custom.detail.experienceBullets
              : prev.experienceBullets,
          education: {
            ...prev.education,
            ...custom.detail.education,
          },
        }));
      }
    };
    window.addEventListener("portfolio-profile-updated", handleUpdated);
    return () => window.removeEventListener("portfolio-profile-updated", handleUpdated);
  }, []);

  const bullets =
    config.experienceBullets && config.experienceBullets.length > 0
      ? config.experienceBullets
      : DEFAULT_BULLETS;

  const experienceYears = config.experienceYears || "1.7+";

  return (
    <section id="experience" aria-labelledby="experience-heading" className="w-full py-16 sm:py-24 border-b border-hairline">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono font-semibold text-[var(--secondary-bright)] mb-2">
            03. Experience &amp; Education
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-primary"
          >
            Career Background
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-8"
        >
          {/* Current Role Card */}
          <div className="lg:col-span-8 rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6 sm:p-8 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-6 border-b border-hairline">
              <div>
                <p className="text-xs font-mono text-[var(--secondary-bright)] font-medium mb-1">
                  Current Role · {experienceYears} Years Production Experience
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-primary">
                  {config.currentRole || "Software Engineer"} — {config.currentCompany || "Glacier Agency"}
                </h3>
                <p className="text-sm text-secondary mt-1">{config.location || "Toronto, Canada (Remote)"}</p>
              </div>
              <span className="text-xs font-mono text-secondary tabular-nums whitespace-nowrap pt-1">
                {config.period || "May 2025 – Present"}
              </span>
            </div>

            <ul className="mt-6 space-y-4">
              {bullets.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] text-secondary leading-relaxed">
                  <CheckCircle2 size={16} className="text-accent shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Education & Credentials Column (natural height, no vertical stretching) */}
          <div className="lg:col-span-4 flex flex-col gap-6 min-w-0">
            <div className="rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6">
              <p className="text-xs font-mono text-[var(--secondary-bright)] font-medium mb-3">Education</p>
              <h4 className="font-display text-lg font-bold text-primary">
                {config.education?.degree || "BS in Computer Science"}
              </h4>
              <p className="text-sm text-secondary mt-1">
                {config.education?.institution || "University of Sindh · Jamshoro, Pakistan"}
              </p>
              <p className="text-xs font-mono text-secondary tabular-nums mt-4 pt-4 border-t border-hairline">
                {config.education?.period || "Jan 2020 – Dec 2023"} · 4-Year Degree
              </p>
            </div>

            <div className="rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6 space-y-4">
              <p className="text-xs font-mono text-[var(--secondary-bright)] font-medium">
                Certification &amp; Languages
              </p>
              <div className="space-y-3.5 text-sm">
                <div>
                  <p className="font-semibold text-primary">MERN Stack Certified</p>
                  <p className="text-xs font-mono text-secondary mt-0.5">Hazza Institute of Technology · 2023</p>
                </div>
                <div className="pt-3.5 border-t border-hairline">
                  <p className="font-semibold text-primary">Languages</p>
                  <p className="text-xs font-mono text-secondary mt-0.5">English (Professional) · Urdu (Native)</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
