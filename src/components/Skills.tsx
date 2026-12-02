interface CoreTool {
  name: string;
  usage: string;
}

const dailyStack: CoreTool[] = [
  {
    name: "TypeScript",
    usage: "End-to-end strict typing across backend services and React apps",
  },
  {
    name: "Node.js & Express",
    usage: "Production REST/GraphQL APIs, p95/p99 tracing, and webhook pipelines",
  },
  {
    name: "PostgreSQL",
    usage: "Multi-tenant schema modeling, composite indexing, and connection pooling",
  },
  {
    name: "Shopify Platform",
    usage: "App Bridge, GraphQL Admin & Billing APIs, OAuth 2.0, and HMAC webhooks",
  },
  {
    name: "React & Next.js",
    usage: "Embedded Shopify merchant dashboards and full-stack web interfaces",
  },
  {
    name: "Google Cloud (GCP)",
    usage: "App Engine deployments, Cloud SQL, Cloud Storage pipelines, Secret Manager",
  },
];

const familiarStack: CoreTool[] = [
  {
    name: "MongoDB",
    usage: "Aggregation pipelines, compound indexes, and atomic concurrency locks",
  },
  {
    name: "OAuth 2.0 & JWT",
    usage: "Session tokens, HttpOnly/SameSite cookies, OTP, and RBAC authorization",
  },
  {
    name: "Firestore",
    usage: "Per-shop merchant widget configuration and real-time document sync",
  },
  {
    name: "Socket.io",
    usage: "Low-latency WebSocket event channels for live messaging and tickets",
  },
  {
    name: "Docker",
    usage: "Containerized backend packaging and reproducible runtime environments",
  },
  {
    name: "Electron",
    usage: "Desktop IPC architectures and offline-first local JSON persistence",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-14 sm:py-20 border-b border-hairline bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono text-accent font-semibold mb-2">
              04. Technical Stack · 12 Core Tools
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              Production Stack &amp; Supporting Tools
            </h2>
          </div>
          <p className="max-w-md text-sm text-secondary leading-relaxed">
            Focused on the 12 core technologies I ship and maintain in production — split between daily drivers and supporting infrastructure.
          </p>
        </div>

        {/* Balanced 2-Column Swiss Hairline Matrix (6 + 6 = 12 Core Tools, Zero Empty Cells) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 border border-hairline bg-surface/95 divide-y lg:divide-y-0 lg:divide-x divide-hairline overflow-hidden">
          {/* Column 1: Daily Production Stack */}
          <div className="flex flex-col min-w-0">
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-hairline bg-elevated/45 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-primary">
                <span className="font-mono text-accent mr-2 tabular-nums">01.</span>
                Daily Production Stack
              </h3>
              <span className="text-xs font-mono tabular-nums text-muted shrink-0">6 Core</span>
            </div>

            <ul className="divide-y divide-hairline flex-1">
              {dailyStack.map((tool) => (
                <li key={tool.name} className="px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <span className="text-xs sm:text-sm font-mono font-semibold text-primary shrink-0">
                    {tool.name}
                  </span>
                  <span className="text-xs text-secondary sm:text-right leading-relaxed">
                    {tool.usage}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Familiar & Supporting */}
          <div className="flex flex-col min-w-0">
            <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-hairline bg-elevated/45 flex items-center justify-between gap-3">
              <h3 className="text-sm font-bold text-primary">
                <span className="font-mono text-accent mr-2 tabular-nums">02.</span>
                Familiar &amp; Supporting
              </h3>
              <span className="text-xs font-mono tabular-nums text-muted shrink-0">6 Tools</span>
            </div>

            <ul className="divide-y divide-hairline flex-1">
              {familiarStack.map((tool) => (
                <li key={tool.name} className="px-4 py-3.5 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                  <span className="text-xs sm:text-sm font-mono font-semibold text-primary shrink-0">
                    {tool.name}
                  </span>
                  <span className="text-xs text-secondary sm:text-right leading-relaxed">
                    {tool.usage}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
