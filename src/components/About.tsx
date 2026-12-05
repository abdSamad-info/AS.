import { useState, useCallback, useEffect } from "react";
import { Code2, Server, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";

interface ProfileConfig {
  experienceYears?: string;
  currentRole?: string;
  currentCompany?: string;
  location?: string;
  period?: string;
}

const pillars = [
  {
    icon: Server,
    title: "Backend, APIs & Latency",
    description:
      "Primary depth in Node.js, Express, PostgreSQL, and MongoDB — tracing p95/p99 latency spikes, indexing queries, caching, and deploying on Google Cloud.",
  },
  {
    icon: Code2,
    title: "Full-Stack JS & Personal Apps",
    description:
      "Full-stack web and desktop apps built with TypeScript, React, Next.js, and Electron — including personal projects like Forge and Electrica.",
  },
  {
    icon: ShoppingBag,
    title: "Production Shopify Apps",
    description:
      "Built Presia and Varia, contributed to Alira. Live on real stores, with Liquid storefront templates, webhooks, and app configurations.",
  },
];

export default function About() {
  const [profile, setProfile] = useState<ProfileConfig>({
    experienceYears: "1.7+",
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
              experienceYears:
                data.experienceYears && data.experienceYears !== "1.6+"
                  ? data.experienceYears
                  : "1.7+",
            }));
          }
        }
      } catch {
        try {
          const local = localStorage.getItem("portfolio_profile_config");
          if (local) {
            const parsed = JSON.parse(local);
            setProfile((prev) => ({
              ...prev,
              ...parsed,
              experienceYears:
                parsed.experienceYears && parsed.experienceYears !== "1.6+"
                  ? parsed.experienceYears
                  : "1.7+",
            }));
          }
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
  }, []);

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

  return (
    <section id="about" aria-labelledby="about-heading" className="w-full py-16 sm:py-24 border-b border-hairline">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12">
          <p className="text-xs font-mono font-semibold text-[var(--secondary-bright)] mb-2">02. About Me</p>
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-primary"
          >
            Backend-Focused Full-Stack Software Engineer
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          {/* Left 4 Columns: Portrait */}
          <div className="lg:col-span-4 min-w-0 space-y-4">
            <div className="aspect-[4/5] w-full max-w-sm lg:max-w-none overflow-hidden rounded-2xl border border-hairline bg-surface/90">
              <img
                src={imgSrc}
                alt="Abdul Samad portrait"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="eager"
                onError={handleImageError}
              />
            </div>

            <div className="px-1 space-y-1">
              <p className="font-display text-base font-bold text-primary">Abdul Samad</p>
              <p className="text-sm text-secondary">
                {profile.currentRole || "Software Engineer"} at {profile.currentCompany || "Glacier Agency"}
              </p>
              <p className="text-xs font-mono text-muted">Karachi, Pakistan · Remote &amp; On-Site Ready</p>
            </div>
          </div>

          {/* Right 8 Columns: Consistent, High-Contrast Engineering Profile */}
          <div className="lg:col-span-8 min-w-0 space-y-6">
            <div className="rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6 sm:p-8 space-y-4 text-[15px] sm:text-base text-secondary leading-relaxed">
              <p className="font-display text-lg sm:text-xl font-bold text-primary leading-snug">
                I&apos;m a full-stack JavaScript &amp; TypeScript engineer with primary focus on backend systems,
                production API performance, and scalable database architecture.
              </p>
              <p>
                With{" "}
                <strong className="font-semibold text-primary">{profile.experienceYears || "1.7+"} years</strong> of
                hands-on production experience across{" "}
                <strong className="font-semibold text-primary">
                  Node.js, Express, React, Next.js, TypeScript, PostgreSQL, MongoDB, and Google Cloud Platform
                </strong>
                , I diagnose slow REST &amp; GraphQL endpoints, eliminate redundant database queries, design indexed
                schemas, and ship reliable web services end-to-end.
              </p>
              <p>
                At <strong className="font-semibold text-primary">Glacier Agency</strong>, I build and maintain live
                Shopify apps (<strong className="font-semibold text-primary">Presia</strong> and{" "}
                <strong className="font-semibold text-primary">Varia</strong>), contribute to{" "}
                <strong className="font-semibold text-primary">Alira</strong>, and write Liquid storefront
                customizations and webhook integrations. Outside agency work, I build personal tools like{" "}
                <strong className="font-semibold text-primary">Forge</strong> (my Electron + Vite desktop workspace) and{" "}
                <strong className="font-semibold text-primary">Electrica</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-5 sm:p-6 flex flex-col gap-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-soft text-accent flex items-center justify-center shrink-0">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-display text-base font-bold text-primary">{pillar.title}</h3>
                    <p className="text-[13px] sm:text-sm text-secondary leading-relaxed">{pillar.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
