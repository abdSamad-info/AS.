interface ProjectArchitectureDiagramProps {
  variant: "alira" | "cinema" | "varia";
  compact?: boolean;
}

export default function ProjectArchitectureDiagram({
  variant,
  compact = false,
}: ProjectArchitectureDiagramProps) {
  if (variant === "alira") {
    return (
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full block select-none"
        role="img"
        aria-label="Alira Shopify Face Measurement flow: Live Camera or Upload capturing 8 facial metrics, Firestore per-shop settings, Shopify Billing, and Cart Line-Item sync"
      >
        <defs>
          <pattern id="alira-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.85" fill="var(--border-strong)" opacity="0.55" />
          </pattern>
          <marker
            id="alira-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-color)" />
          </marker>
        </defs>

        <rect width="640" height="360" fill="var(--bg-elevated)" />
        <rect width="640" height="360" fill="url(#alira-dots)" />

        <text
          x="28"
          y="32"
          fill="var(--accent-color)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="600"
        >
          ALIRA · PRIVACY-FIRST FACE MEASUREMENT FLOW
        </text>
        <line x1="28" y1="44" x2="612" y2="44" stroke="var(--border-hairline)" strokeWidth="1" />

        {/* Step 1: Storefront Capture */}
        <g transform="translate(28, 112)">
          <rect width="146" height="122" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="14" y="24" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            01 · STOREFRONT
          </text>
          <text x="14" y="48" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="700">
            Camera / Photo
          </text>
          <text x="14" y="70" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
            8 Facial Metrics
          </text>
          <text x="14" y="88" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            PD · Bridge · Width
          </text>
          <text x="14" y="104" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            Zero Image Storage
          </text>
        </g>

        <line x1="174" y1="173" x2="224" y2="173" stroke="var(--accent-color)" strokeWidth="1.5" markerEnd="url(#alira-arrow)" />

        {/* Step 2: App Core */}
        <g transform="translate(232, 98)">
          <rect width="160" height="150" rx="10" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.5" />
          <rect width="160" height="30" rx="10" fill="var(--accent-soft-color)" />
          <text x="14" y="20" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            02 · APP BACKEND
          </text>
          <text x="14" y="54" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="700">
            Alira App Server
          </text>
          <text x="14" y="74" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">
            Node.js · React Admin
          </text>
          <line x1="14" y1="88" x2="146" y2="88" stroke="var(--border-hairline)" />
          <text x="14" y="106" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
            • Custom branding &amp; units
          </text>
          <text x="14" y="123" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
            • Quota &amp; billing checks
          </text>
          <text x="14" y="140" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
            • Cart property sync
          </text>
        </g>

        <path d="M 392 132 L 420 132 L 420 96 L 444 96" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#alira-arrow)" />
        <line x1="392" y1="173" x2="444" y2="173" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#alira-arrow)" />
        <path d="M 392 214 L 420 214 L 420 252 L 444 252" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#alira-arrow)" />

        {/* Step 3A: Firestore */}
        <g transform="translate(452, 64)">
          <rect width="160" height="62" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="12" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            FIRESTORE
          </text>
          <text x="12" y="40" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12" fontWeight="700">
            Per-Shop Widget Config
          </text>
          <text x="12" y="54" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Colors · Fonts · mm / cm / in
          </text>
        </g>

        {/* Step 3B: Billing */}
        <g transform="translate(452, 142)">
          <rect width="160" height="62" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="12" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            SHOPIFY BILLING
          </text>
          <text x="12" y="40" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12" fontWeight="700">
            Plans &amp; Quotas
          </text>
          <text x="12" y="54" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            GraphQL Subscriptions
          </text>
        </g>

        {/* Step 3C: Cart Sync */}
        <g transform="translate(452, 220)">
          <rect width="160" height="62" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="12" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            SHOPIFY CART
          </text>
          <text x="12" y="40" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12" fontWeight="700">
            Order Line-Item Sync
          </text>
          <text x="12" y="54" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Ready for Fulfillment
          </text>
        </g>

        {!compact && (
          <g transform="translate(28, 326)">
            <line x1="0" y1="-12" x2="584" y2="-12" stroke="var(--border-hairline)" />
            <text x="0" y="8" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="10">
              KORDESC · CORE CONTRIBUTOR · PRIVACY-FIRST STOREFRONT SIZING
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (variant === "cinema") {
    return (
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full block select-none"
        role="img"
        aria-label="Cinema Ticket System booking architecture: Simultaneous seat requests coordinated through Express and MongoDB atomic seat-locking"
      >
        <defs>
          <pattern id="cinema-dots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.85" fill="var(--border-strong)" opacity="0.55" />
          </pattern>
          <marker
            id="cinema-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-color)" />
          </marker>
        </defs>

        <rect width="640" height="360" fill="var(--bg-elevated)" />
        <rect width="640" height="360" fill="url(#cinema-dots)" />

        <text
          x="28"
          y="32"
          fill="var(--accent-color)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="600"
        >
          CINEMA TICKET SYSTEM · ATOMIC SEAT RESERVATION FLOW
        </text>
        <line x1="28" y1="44" x2="612" y2="44" stroke="var(--border-hairline)" strokeWidth="1" />

        {/* Concurrent Clients */}
        <g transform="translate(28, 94)">
          <rect width="128" height="64" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="12" y="22" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            USER A · SEAT C4
          </text>
          <text x="12" y="44" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12.5" fontWeight="700">
            POST /reserve
          </text>
        </g>

        <g transform="translate(28, 184)">
          <rect width="128" height="64" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="12" y="22" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            USER B · SEAT C4
          </text>
          <text x="12" y="44" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12.5" fontWeight="700">
            POST /reserve
          </text>
        </g>

        <path d="M 156 126 L 184 126 L 184 162 L 206 162" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#cinema-arrow)" />
        <path d="M 156 216 L 184 216 L 184 182 L 206 182" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#cinema-arrow)" />

        {/* Atomic Lock Guard */}
        <g transform="translate(214, 94)">
          <rect width="184" height="154" rx="10" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.5" />
          <rect width="184" height="30" rx="10" fill="var(--accent-soft-color)" />
          <text x="14" y="20" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            RESERVATION ENGINE
          </text>
          <text x="14" y="54" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="700">
            Express + MongoDB
          </text>
          <text x="14" y="75" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5">
            findOneAndUpdate(
          </text>
          <text x="20" y="91" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            seat: C4, status: FREE
          </text>
          <text x="14" y="107" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5">
            ) -&gt; status: LOCKED
          </text>
          <line x1="14" y1="120" x2="170" y2="120" stroke="var(--border-hairline)" />
          <text x="14" y="138" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            Compound Showtime Index
          </text>
        </g>

        <path d="M 398 134 L 444 134" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#cinema-arrow)" />
        <path d="M 398 210 L 444 210" fill="none" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#cinema-arrow)" />

        {/* Outcome 1 */}
        <g transform="translate(452, 94)">
          <rect width="160" height="72" rx="10" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.2" />
          <text x="12" y="22" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            200 OK · RESERVED
          </text>
          <text x="12" y="43" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12.5" fontWeight="700">
            Ticket Confirmed
          </text>
          <text x="12" y="59" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Seat Map Synced Live
          </text>
        </g>

        {/* Outcome 2 */}
        <g transform="translate(452, 180)">
          <rect width="160" height="68" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="12" y="22" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            409 CONFLICT
          </text>
          <text x="12" y="42" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12" fontWeight="700">
            Double-Book Blocked
          </text>
          <text x="12" y="57" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Safe Retry Prompted
          </text>
        </g>

        {!compact && (
          <g transform="translate(28, 326)">
            <line x1="0" y1="-12" x2="584" y2="-12" stroke="var(--border-hairline)" />
            <text x="0" y="8" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="10">
              FULL-STACK RESERVATION ENGINE · ATOMIC SEAT LOCKS &amp; ADMIN SCHEDULE TOOLS
            </text>
          </g>
        )}
      </svg>
    );
  }

  // Varia: Product Options & Cart Transform Architecture
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Varia Shopify Product Options architecture: Storefront Option Widgets connected to Node.js TypeScript Engine, Shopify Cart Transform Checkout, and PostgreSQL"
    >
      <defs>
        <pattern id="varia-dots" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.85" fill="var(--border-strong)" opacity="0.55" />
        </pattern>
        <marker
          id="varia-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-color)" />
        </marker>
      </defs>

      <rect width="640" height="360" fill="var(--bg-elevated)" />
      <rect width="640" height="360" fill="url(#varia-dots)" />

      <text
        x="28"
        y="32"
        fill="var(--accent-color)"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fontWeight="600"
      >
        VARIA · PRODUCT OPTIONS &amp; CART TRANSFORM ENGINE
      </text>
      <line x1="28" y1="44" x2="612" y2="44" stroke="var(--border-hairline)" strokeWidth="1" />

      {/* Node 1: Merchant & Storefront */}
      <g transform="translate(28, 108)">
        <rect width="146" height="128" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="14" y="24" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          01 · STOREFRONT
        </text>
        <text x="14" y="48" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="700">
          Option Widgets
        </text>
        <text x="14" y="70" fill="var(--text-secondary)" fontFamily="var(--font-sans)" fontSize="10.5">
          Swatches &amp; Inputs
        </text>
        <text x="14" y="88" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          Conditional Logic
        </text>
        <text x="14" y="106" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          Slide-Out Drawers
        </text>
      </g>

      <line x1="174" y1="172" x2="224" y2="172" stroke="var(--accent-color)" strokeWidth="1.5" markerEnd="url(#varia-arrow)" />

      {/* Node 2: Varia App Core */}
      <g transform="translate(232, 96)">
        <rect width="164" height="152" rx="10" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.5" />
        <rect width="164" height="30" rx="10" fill="var(--accent-soft-color)" />
        <text x="14" y="20" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          02 · VARIA ENGINE
        </text>
        <text x="14" y="54" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="700">
          App Bridge &amp; API
        </text>
        <text x="14" y="74" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">
          Node.js · TypeScript
        </text>
        <line x1="14" y1="88" x2="150" y2="88" stroke="var(--border-hairline)" />
        <text x="14" y="106" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
          • Product &amp; tag targeting
        </text>
        <text x="14" y="123" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
          • Tax, currency &amp; HS rules
        </text>
        <text x="14" y="140" fill="var(--text-muted)" fontFamily="var(--font-sans)" fontSize="10">
          • HMAC lifecycle webhooks
        </text>
      </g>

      <path d="M 396 140 L 444 140" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#varia-arrow)" />
      <path d="M 396 206 L 444 206" fill="none" stroke="var(--accent-color)" strokeWidth="1.4" markerEnd="url(#varia-arrow)" />

      {/* Node 3A: Cart Transform */}
      <g transform="translate(452, 96)">
        <rect width="160" height="70" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="12" y="22" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          CART TRANSFORM
        </text>
        <text x="12" y="43" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12" fontWeight="700">
          Dynamic Add-On Price
        </text>
        <text x="12" y="58" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
          Zero Duplicate Variants
        </text>
      </g>

      {/* Node 3B: PostgreSQL & GCP */}
      <g transform="translate(452, 178)">
        <rect width="160" height="70" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="12" y="22" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          POSTGRESQL · GCP
        </text>
        <text x="12" y="43" fill="var(--text-primary)" fontFamily="var(--font-display)" fontSize="12" fontWeight="700">
          Store Option Flows
        </text>
        <text x="12" y="58" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
          Multi-Tenant Sessions
        </text>
      </g>

      {!compact && (
        <g transform="translate(28, 326)">
          <line x1="0" y1="-12" x2="584" y2="-12" stroke="var(--border-hairline)" />
          <text x="0" y="8" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="10">
            KORDESC · BUILT END-TO-END · LIVE ON SHOPIFY APP STORE
          </text>
        </g>
      )}
    </svg>
  );
}
