import { useState, useEffect } from "react";
import { CheckCircle2, FileText } from "lucide-react";

interface ExperienceProps {
  onOpenResume?: () => void;
}

interface ExperienceConfig {
  currentRole?: string;
  currentCompany?: string;
  location?: string;
  period?: string;
  experienceBullets?: string[];
  education?: {
    degree?: string;
    period?: string;
    institution?: string;
    grade?: string;
  };
}

const DEFAULT_BULLETS = [
  "Diagnose p95/p99 latency spikes in production REST & GraphQL APIs: trace slow endpoints, remove in-loop DB reads/writes and repeated queries, and add missing PostgreSQL/MongoDB indexes and caching.",
  "Own and ship live Shopify apps (Presia, Varia) and contribute to Alira — building App Bridge embedded dashboards, optical pricing engines, Billing GraphQL quota enforcement, and HMAC-verified webhook pipelines.",
  "Design multi-tenant PostgreSQL & MongoDB schemas with composite indexing and connection pooling, cutting concurrent availability query latency by 30%+.",
  "Implement OAuth 2.0, JWT, and HttpOnly session authentication flows alongside automated Google Cloud Storage upload pipelines and App Engine deployments.",
];

export default function Experience({ onOpenResume }: ExperienceProps) {
  const [config, setConfig] = useState<ExperienceConfig>({
    currentRole: "Software Engineer",
    currentCompany: "Glacier Agency",
    location: "Toronto, Canada (Remote)",
    period: "May 2025 – Present",
    experienceBullets: DEFAULT_BULLETS,
    education: {
      degree: "BS in Computer Science",
      period: "Jan 2020 – Dec 2023",
      institution: "University of Sindh · Jamshoro, Pakistan",
      grade: "",
    },
  });

  useEffect(() => {
    const handleUpdated = (e: Event) => {
      const custom = e as CustomEvent<ExperienceConfig>;
      if (custom.detail) {
        setConfig((prev) => ({
          ...prev,
          ...custom.detail,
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

  const coreStack = [
    "TypeScript",
    "Node.js",
    "Express.js",
    "Shopify App Bridge",
    "GraphQL Admin API",
    "PostgreSQL",
    "MongoDB",
    "GCP",
    "OAuth 2.0 & JWT",
  ];

  const bullets =
    config.experienceBullets && config.experienceBullets.length > 0
      ? config.experienceBullets
      : DEFAULT_BULLETS;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-14 sm:py-20 border-b border-hairline bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-accent font-semibold mb-2">03. Work Experience</p>
            <h2 id="experience-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              Production Experience &amp; Credentials
            </h2>
          </div>
          <p className="max-w-md text-sm text-secondary leading-relaxed">
            Production engineering work across API latency profiling, multi-tenant Shopify merchant apps, and PostgreSQL/GCP systems.
          </p>
        </div>

        {/* 12-Column Swiss Hairline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-surface/95 overflow-hidden">
          {/* Left 8 Columns: Current Production Role */}
          <div className="lg:col-span-8 min-w-0 p-5 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-hairline">
                <div>
                  <p className="text-xs font-mono text-accent font-semibold mb-1">Active Production Role</p>
                  <h3 className="text-xl font-bold text-primary">
                    {config.currentRole || "Software Engineer"} — {config.currentCompany || "Glacier Agency"}
                  </h3>
                  <p className="text-xs font-mono text-muted mt-1">
                    {config.location || "Toronto, Canada (Remote)"} · {config.period || "May 2025 – Present"}
                  </p>
                </div>

                {onOpenResume && (
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="self-start inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-hairline bg-elevated hover:border-strong text-primary text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileText size={14} className="text-accent" />
                    <span>View CV</span>
                  </button>
                )}
              </div>

              <ul className="divide-y divide-hairline">
                {bullets.map((item, index) => (
                  <li key={index} className="py-3.5 flex items-start gap-3 text-xs sm:text-sm text-secondary leading-relaxed">
                    <CheckCircle2 size={15} className="text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-mono text-muted">
              <span className="text-primary font-semibold">Stack:</span>
              {coreStack.map((tech, i) => (
                <span key={tech} className="text-secondary">
                  {tech}
                  {i < coreStack.length - 1 && <span className="ml-3 text-hairline">/</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Right 4 Columns: Education & Credentials */}
          <div className="lg:col-span-4 min-w-0 border-t lg:border-t-0 lg:border-l border-hairline divide-y divide-hairline flex flex-col justify-between bg-elevated/35">
            <div className="p-5 sm:p-6">
              <p className="text-xs font-mono text-accent font-semibold mb-2">Education</p>
              <h4 className="text-base font-bold text-primary">
                {config.education?.degree || "BS in Computer Science"}
              </h4>
              <p className="text-xs text-secondary mt-1">
                {config.education?.institution || "University of Sindh · Jamshoro, Pakistan"}
              </p>
              <div className="mt-3 pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono tabular-nums text-muted">
                <span>{config.education?.period || "Jan 2020 – Dec 2023"}</span>
                <span className="text-secondary">4-Year Degree</span>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1">
              <p className="text-xs font-mono text-accent font-semibold">Certifications &amp; Honors</p>
              <div className="space-y-3 text-xs">
                <div className="pb-3 border-b border-hairline">
                  <p className="font-semibold text-primary">MERN Stack Certified</p>
                  <p className="font-mono text-muted mt-0.5">Hazza Institute of Technology · 2023</p>
                </div>
                <div>
                  <p className="font-semibold text-primary">Writing Machine Exhibition</p>
                  <p className="font-mono text-muted mt-0.5">University of Sindh · 2022</p>
                </div>
              </div>
            </div>

            {onOpenResume && (
              <div className="p-6">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="w-full py-2.5 px-4 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileText size={14} />
                  <span>Open Full Interactive Resume</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
