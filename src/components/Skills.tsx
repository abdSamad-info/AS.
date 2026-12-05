import { motion } from "motion/react";

interface SkillGroup {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

const skillGroups: SkillGroup[] = [
  {
    index: "01",
    title: "Backend & API Engineering",
    description: "Production Node.js & Express APIs, latency profiling, authentication, and real-time services.",
    tools: [
      "Node.js",
      "Express.js",
      "REST & GraphQL APIs",
      "p95/p99 Latency & Caching",
      "OAuth 2.0 & JWT Auth",
      "Socket.io WebSockets",
    ],
  },
  {
    index: "02",
    title: "Databases & Google Cloud",
    description: "Schema design, query indexing, cloud storage, and zero-downtime GCP production deploys.",
    tools: [
      "PostgreSQL & Indexing",
      "MongoDB",
      "Firestore",
      "Google Cloud Platform (GCP)",
      "App Engine & Cloud Storage",
      "Docker",
    ],
  },
  {
    index: "03",
    title: "JavaScript & Frontend",
    description: "Modern reactive UIs, strict TypeScript codebases, and cross-platform desktop apps.",
    tools: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Electron & Vite",
    ],
  },
  {
    index: "04",
    title: "Shopify Production Stack",
    description: "Live merchant apps, storefront Liquid templates, and checkout pricing integrations.",
    tools: [
      "GraphQL Admin & Billing APIs",
      "Shopify Webhooks",
      "Cart Transform",
      "Shopify App Bridge",
      "Liquid Templates",
      "Storefront Configurations",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="w-full py-16 sm:py-24 border-b border-hairline">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-mono font-semibold text-[var(--secondary-bright)] mb-2">
              04. Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-primary"
            >
              Core Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-secondary leading-relaxed">
            Backend-focused full-stack engineering across Node.js, TypeScript, PERN/MERN, Google Cloud, and Shopify.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.34, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-hairline bg-surface/90 backdrop-blur-sm p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-2">
                  <h3 className="font-display text-lg font-bold text-primary">{group.title}</h3>
                  <span className="text-xs font-mono font-semibold text-[var(--secondary-bright)] tabular-nums">
                    {group.index}
                  </span>
                </div>
                <p className="text-sm text-secondary leading-relaxed">{group.description}</p>
              </div>

              <ul className="pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-primary/90">
                {group.tools.map((tool) => (
                  <li key={tool} className="flex items-center gap-2 min-w-0">
                    <span className="text-accent font-mono text-xs shrink-0" aria-hidden="true">
                      /
                    </span>
                    <span className="truncate">{tool}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
