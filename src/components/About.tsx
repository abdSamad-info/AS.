import { useState, useCallback, useEffect } from "react";
import { Server, Database, ChevronRight, Gauge, ShoppingBag, ShieldCheck } from "lucide-react";

interface AboutProps {
  onOpenResume?: () => void;
}

interface ProfileConfig {
  experienceYears?: string;
  currentRole?: string;
  currentCompany?: string;
  location?: string;
  period?: string;
}

export default function About({ onOpenResume }: AboutProps) {
  const startCareerDate = new Date(2025, 4, 1);
  const now = new Date();
  const diffInMonths =
    (now.getFullYear() - startCareerDate.getFullYear()) * 12 +
    (now.getMonth() - startCareerDate.getMonth());
  const dynamicYears = Math.max(1.6, Number((diffInMonths / 12).toFixed(1)));

  const [profile, setProfile] = useState<ProfileConfig>({
    experienceYears: `${dynamicYears}+`,
    currentRole: "Software Engineer",
    currentCompany: "Glacier Agency",
    location: "Toronto, Canada (Remote)",
    period: "May 2025 – Present",
  });

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const res = await fetch("/api/profile-config");
        if (res.ok) {
          const data = await res.json();
          if (data) {
            setProfile((prev) => ({
              ...prev,
              ...data,
              experienceYears: data.experienceYears || `${dynamicYears}+`,
            }));
          }
        }
      } catch {
        try {
          const local = localStorage.getItem("portfolio_profile_config");
          if (local) setProfile(JSON.parse(local));
        } catch {}
      }
    };
    fetchConfig();

    const handleUpdated = (e: Event) => {
      const custom = e as CustomEvent<ProfileConfig>;
      if (custom.detail) {
        setProfile((prev) => ({ ...prev, ...custom.detail }));
      }
    };
    window.addEventListener("portfolio-profile-updated", handleUpdated);
    return () => window.removeEventListener("portfolio-profile-updated", handleUpdated);
  }, [dynamicYears]);

  const [imgSrc, setImgSrc] = useState<string>("/api/images/profile");
  const [retryCount, setRetryCount] = useState<number>(0);

  const handleImageError = useCallback(() => {
    if (retryCount < 2) {
      const nextAttempt = retryCount + 1;
      setRetryCount(nextAttempt);
      setTimeout(() => {
        setImgSrc(`/api/images/profile?retry=${nextAttempt}&t=${Date.now()}`);
      }, nextAttempt * 350);
    } else {
      setImgSrc("/images/profiles.jpg");
    }
  }, [retryCount]);

  const displayYears = profile.experienceYears || `${dynamicYears}+`;

  const highlights = [
    {
      icon: Gauge,
      label: "Latency & Query Profiling",
      detail:
        "Trace slow REST & GraphQL endpoints in production, remove in-loop DB reads/writes and repeated queries, and add missing PostgreSQL/MongoDB indexes and caching.",
    },
    {
      icon: ShoppingBag,
      label: "Shopify Merchant Systems",
      detail:
        "Own Presia and Varia end-to-end and contributed to Alira at Glacier Agency — spanning App Bridge, GraphQL Admin & Billing APIs, pricing engines, and GCS file pipelines.",
    },
    {
      icon: ShieldCheck,
      label: "Data Models & Security First",
      detail:
        "Design around failure cases and concurrency before coding. Enforce OAuth 2.0, JWT, and HttpOnly sessions across PostgreSQL, MongoDB, and Firestore.",
    },
  ];

  return (
    <section id="about" className="py-14 sm:py-20 border-b border-hairline bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono text-accent font-semibold mb-2">02. Professional Profile</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
            About &amp; Engineering Approach
          </h2>
        </div>

        {/* 12-Column Swiss Architectural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-surface/95 overflow-hidden">
          {/* Left 4 Columns: Portrait & Key Facts */}
          <div className="lg:col-span-4 min-w-0 border-b lg:border-b-0 lg:border-r border-hairline p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="aspect-[4/5] w-full overflow-hidden rounded-sm border border-hairline bg-elevated">
              <img
                src={imgSrc}
                alt="Abdul Samad"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="eager"
                onError={handleImageError}
              />
            </div>

            <div className="pt-4 border-t border-hairline space-y-1">
              <p className="text-sm font-bold text-primary">Abdul Samad</p>
              <p className="text-xs font-mono text-secondary">
                {profile.currentRole || "Software Engineer"} · {profile.currentCompany || "Glacier Agency"}
              </p>
            </div>

            <div className="grid grid-cols-3 border border-hairline divide-x divide-hairline text-center bg-elevated/35">
              <div className="py-3 px-2">
                <span className="text-base font-bold font-mono tabular-nums text-accent block">3 Live</span>
                <span className="text-[11px] font-mono text-muted">Shopify</span>
              </div>
              <div className="py-3 px-2">
                <span className="text-base font-bold font-mono tabular-nums text-primary block">{displayYears}</span>
                <span className="text-[11px] font-mono text-muted">Years</span>
              </div>
              <div className="py-3 px-2">
                <span className="text-base font-bold font-mono text-primary block">GCP</span>
                <span className="text-[11px] font-mono text-muted">Cloud</span>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: High-Contrast Scannable Engineering Profile */}
          <div className="lg:col-span-8 min-w-0 flex flex-col justify-between">
            <div className="p-5 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-primary leading-snug max-w-2xl text-balance mb-3">
                  Backend-focused Software Engineer shipping production Shopify apps and fast APIs.
                </h3>
                <p className="text-sm sm:text-[15px] text-primary/90 leading-relaxed max-w-3xl">
                  Currently at <strong className="font-semibold text-primary">Glacier Agency (Toronto, Remote)</strong>, working across the full stack with primary depth in API performance, database modeling, and Shopify merchant infrastructure. Outside client work, I build desktop tools like Forge and am{" "}
                  <strong className="font-semibold text-accent">open to Remote &amp; On-Site software engineering roles</strong>.
                </p>
              </div>

              {/* Scannable 3-Row Technical Focus List */}
              <div className="border border-hairline divide-y divide-hairline bg-canvas/60">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="p-4 flex items-start gap-3.5">
                      <div className="w-8 h-8 rounded-sm bg-accent-soft border border-accent/25 flex items-center justify-center text-accent shrink-0 mt-0.5">
                        <Icon size={15} />
                      </div>
                      <div>
                        <h4 className="text-xs font-mono font-semibold uppercase tracking-wide text-primary mb-1">
                          {item.label}
                        </h4>
                        <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom 2-Column Technical Focus Row */}
            <div className="border-t border-hairline grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-hairline">
              <div className="p-5 sm:p-6 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-sm bg-accent-soft border border-accent/25 flex items-center justify-center text-accent shrink-0">
                  <Server size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary mb-1">API &amp; System Design</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    REST &amp; Shopify GraphQL Admin APIs, p95/p99 endpoint tracing, N+1 elimination, and OAuth 2.0 / JWT auth.
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-sm bg-accent-soft border border-accent/25 flex items-center justify-center text-accent shrink-0">
                  <Database size={17} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-primary mb-1">Databases &amp; Cloud</h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    PostgreSQL composite indexing, MongoDB aggregation pipelines, Firestore, and automated GCS pipelines.
                  </p>
                </div>
              </div>
            </div>

            {onOpenResume && (
              <div className="px-6 sm:px-8 py-4 border-t border-hairline bg-elevated/45 flex items-center justify-between">
                <span className="text-xs font-mono text-secondary">Complete CV &amp; verified production background</span>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline cursor-pointer"
                >
                  <span>View Full CV</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
