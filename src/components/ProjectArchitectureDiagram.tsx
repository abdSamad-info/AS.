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
        aria-label="Alira architecture diagram: Storefront Camera and MediaPipe connected to Express API, Firestore Config, Shopify Billing GraphQL, and Cart Fulfillment"
      >
        <defs>
          <pattern id="alira-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="0.7"
              opacity="0.55"
            />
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

        <rect width="640" height="360" fill="var(--bg-canvas)" />
        <rect width="640" height="360" fill="url(#alira-grid)" />

        {/* Header bar */}
        <text
          x="24"
          y="30"
          fill="var(--accent-color)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="600"
        >
          SYSTEM ARCHITECTURE · ALIRA OPTICAL SIZING PIPELINE
        </text>
        <line x1="24" y1="42" x2="616" y2="42" stroke="var(--border-hairline)" strokeWidth="1" />

        {/* Node 1: Storefront Widget */}
        <g transform="translate(28, 118)">
          <rect
            width="136"
            height="112"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1.2"
          />
          <rect width="136" height="24" rx="2" fill="var(--bg-elevated)" />
          <text x="10" y="16" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            01. STOREFRONT
          </text>
          <text x="10" y="48" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
            Camera / Upload
          </text>
          <text x="10" y="67" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">
            Python · MediaPipe
          </text>
          <text x="10" y="84" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            Facial PD &amp; Frame
          </text>
          <text x="10" y="98" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            Dimension Vectors
          </text>
        </g>

        {/* Connector 1 -> 2 */}
        <line
          x1="164"
          y1="174"
          x2="218"
          y2="174"
          stroke="var(--accent-color)"
          strokeWidth="1.5"
          markerEnd="url(#alira-arrow)"
        />
        <text x="171" y="165" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
          REST
        </text>

        {/* Node 2: Node/Express Core */}
        <g transform="translate(226, 102)">
          <rect
            width="156"
            height="144"
            rx="3"
            fill="var(--bg-surface)"
            stroke="var(--accent-color)"
            strokeWidth="1.6"
          />
          <rect width="156" height="26" rx="2" fill="var(--accent-soft-color)" />
          <text x="10" y="17" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            02. EXPRESS BACKEND
          </text>
          <text x="10" y="50" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="700">
            Merchant App Core
          </text>
          <text x="10" y="70" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">
            Node.js · React Admin
          </text>
          <line x1="10" y1="84" x2="146" y2="84" stroke="var(--border-hairline)" />
          <text x="10" y="102" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            · Shop Config Sync
          </text>
          <text x="10" y="118" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            · Quota Enforcement
          </text>
          <text x="10" y="134" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            · Cart Property Hook
          </text>
        </g>

        {/* Connectors 2 -> 3A, 3B, 3C */}
        <path
          d="M 382 132 L 414 132 L 414 96 L 444 96"
          fill="none"
          stroke="var(--accent-color)"
          strokeWidth="1.4"
          markerEnd="url(#alira-arrow)"
        />
        <line
          x1="382"
          y1="174"
          x2="444"
          y2="174"
          stroke="var(--accent-color)"
          strokeWidth="1.4"
          markerEnd="url(#alira-arrow)"
        />
        <path
          d="M 382 216 L 414 216 L 414 256 L 444 256"
          fill="none"
          stroke="var(--accent-color)"
          strokeWidth="1.4"
          markerEnd="url(#alira-arrow)"
        />

        {/* Node 3A: Firestore */}
        <g transform="translate(452, 64)">
          <rect width="160" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            FIRESTORE
          </text>
          <text x="10" y="40" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            Per-Shop Configs
          </text>
          <text x="10" y="55" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Widget UI &amp; Rules
          </text>
        </g>

        {/* Node 3B: Shopify Billing GraphQL */}
        <g transform="translate(452, 142)">
          <rect width="160" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            BILLING GRAPHQL
          </text>
          <text x="10" y="40" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            Subscriptions &amp; Quotas
          </text>
          <text x="10" y="55" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Plan Tiers &amp; Metering
          </text>
        </g>

        {/* Node 3C: Shopify Order Fulfillment */}
        <g transform="translate(452, 220)">
          <rect width="160" height="64" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            SHOPIFY ORDERS
          </text>
          <text x="10" y="40" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            Cart Line-Item Sync
          </text>
          <text x="10" y="55" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Fulfillment Metadata
          </text>
        </g>

        {!compact && (
          <g transform="translate(24, 326)">
            <line x1="0" y1="-12" x2="592" y2="-12" stroke="var(--border-hairline)" />
            <text x="0" y="8" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="10">
              ROLE: CORE CONTRIBUTOR · MULTI-TENANT FIRESTORE + SHOPIFY BILLING GRAPHQL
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
        aria-label="Cinema Ticket System architecture diagram: Concurrent Clients to Express API, Atomic Seat-Lock Guard, MongoDB Compound Index and Aggregation Pipeline with 30 percent faster queries"
      >
        <defs>
          <pattern id="cinema-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="0.7"
              opacity="0.55"
            />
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

        <rect width="640" height="360" fill="var(--bg-canvas)" />
        <rect width="640" height="360" fill="url(#cinema-grid)" />

        <text
          x="24"
          y="30"
          fill="var(--accent-color)"
          fontFamily="var(--font-mono)"
          fontSize="11"
          fontWeight="600"
        >
          CONCURRENCY FLOW · ATOMIC SEAT-LOCKING &amp; INDEXED QUERIES
        </text>
        <line x1="24" y1="42" x2="616" y2="42" stroke="var(--border-hairline)" strokeWidth="1" />

        {/* Concurrent Clients */}
        <g transform="translate(24, 92)">
          <rect width="124" height="62" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            CLIENT A · SEAT C4
          </text>
          <text x="10" y="42" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            POST /reserve
          </text>
        </g>

        <g transform="translate(24, 184)">
          <rect width="124" height="62" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            CLIENT B · SEAT C4
          </text>
          <text x="10" y="42" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            POST /reserve
          </text>
        </g>

        {/* Converging Arrows */}
        <path
          d="M 148 123 L 180 123 L 180 162 L 204 162"
          fill="none"
          stroke="var(--accent-color)"
          strokeWidth="1.4"
          markerEnd="url(#cinema-arrow)"
        />
        <path
          d="M 148 215 L 180 215 L 180 182 L 204 182"
          fill="none"
          stroke="var(--accent-color)"
          strokeWidth="1.4"
          markerEnd="url(#cinema-arrow)"
        />

        {/* Express + Atomic Guard */}
        <g transform="translate(212, 92)">
          <rect width="184" height="154" rx="3" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.6" />
          <rect width="184" height="26" rx="2" fill="var(--accent-soft-color)" />
          <text x="10" y="17" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
            ATOMIC LOCK ENGINE
          </text>
          <text x="10" y="50" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="700">
            Express + MongoDB
          </text>
          <text x="10" y="70" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5">
            findOneAndUpdate(
          </text>
          <text x="16" y="85" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
            seat: C4, status: FREE
          </text>
          <text x="10" y="100" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5">
            ) -&gt; status: LOCKED
          </text>
          <line x1="10" y1="114" x2="174" y2="114" stroke="var(--border-hairline)" />
          <text x="10" y="133" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            30%+ faster read queries
          </text>
        </g>

        {/* Branching Outcomes */}
        <path
          d="M 396 134 L 444 134"
          fill="none"
          stroke="var(--accent-color)"
          strokeWidth="1.4"
          markerEnd="url(#cinema-arrow)"
        />
        <path
          d="M 396 208 L 444 208"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="1.4"
          strokeDasharray="4 3"
          markerEnd="url(#cinema-arrow)"
        />

        {/* Outcome 1: Confirmed */}
        <g transform="translate(452, 92)">
          <rect width="164" height="76" rx="3" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            200 OK · LOCK ACQUIRED
          </text>
          <text x="10" y="42" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
            Digital Ticket Issued
          </text>
          <text x="10" y="60" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Compound Index Updated
          </text>
        </g>

        {/* Outcome 2: Collision Rejected */}
        <g transform="translate(452, 180)">
          <rect width="164" height="66" rx="3" fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.2" />
          <text x="10" y="21" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
            409 CONFLICT · GUARDED
          </text>
          <text x="10" y="41" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
            Double-Book Blocked
          </text>
          <text x="10" y="56" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
            Zero Race Conditions
          </text>
        </g>

        {!compact && (
          <g transform="translate(24, 326)">
            <line x1="0" y1="-12" x2="592" y2="-12" stroke="var(--border-hairline)" />
            <text x="0" y="8" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="10">
              COMPOUND INDEXING + AGGREGATION PIPELINES · ZERO DOUBLE-BOOKING COLLISIONS
            </text>
          </g>
        )}
      </svg>
    );
  }

  // Varia: Owned Production Shopify App Architecture
  return (
    <svg
      viewBox="0 0 640 360"
      className="w-full h-full block select-none"
      role="img"
      aria-label="Varia architecture diagram: Shopify Admin App Bridge connected via OAuth 2.0 to Node.js TypeScript Core, Shopify GraphQL Admin API, Webhooks, and PostgreSQL"
    >
      <defs>
        <pattern id="varia-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="var(--border-hairline)"
            strokeWidth="0.7"
            opacity="0.55"
          />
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

      <rect width="640" height="360" fill="var(--bg-canvas)" />
      <rect width="640" height="360" fill="url(#varia-grid)" />

      <text
        x="24"
        y="30"
        fill="var(--accent-color)"
        fontFamily="var(--font-mono)"
        fontSize="11"
        fontWeight="600"
      >
        SYSTEM ARCHITECTURE · VARIA SHOPIFY MERCHANT APP
      </text>
      <line x1="24" y1="42" x2="616" y2="42" stroke="var(--border-hairline)" strokeWidth="1" />

      {/* Node 1: Embedded Admin */}
      <g transform="translate(26, 112)">
        <rect width="144" height="120" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <rect width="144" height="24" rx="2" fill="var(--bg-elevated)" />
        <text x="10" y="16" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
          01. SHOPIFY ADMIN
        </text>
        <text x="10" y="48" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="12" fontWeight="700">
          Embedded UI
        </text>
        <text x="10" y="67" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">
          App Bridge · React
        </text>
        <text x="10" y="88" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          Session Token Auth
        </text>
        <text x="10" y="104" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          OAuth 2.0 Handshake
        </text>
      </g>

      <line
        x1="170"
        y1="172"
        x2="220"
        y2="172"
        stroke="var(--accent-color)"
        strokeWidth="1.5"
        markerEnd="url(#varia-arrow)"
      />
      <text x="176" y="162" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
        JWT
      </text>

      {/* Node 2: Node/TS Core */}
      <g transform="translate(228, 98)">
        <rect width="164" height="148" rx="3" fill="var(--bg-surface)" stroke="var(--accent-color)" strokeWidth="1.6" />
        <rect width="164" height="26" rx="2" fill="var(--accent-soft-color)" />
        <text x="10" y="17" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
          02. NODE.JS + TS API
        </text>
        <text x="10" y="50" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="12.5" fontWeight="700">
          Varia Service Engine
        </text>
        <text x="10" y="70" fill="var(--text-secondary)" fontFamily="var(--font-mono)" fontSize="10">
          Express · TypeScript
        </text>
        <line x1="10" y1="84" x2="154" y2="84" stroke="var(--border-hairline)" />
        <text x="10" y="102" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          · Variant Sync Engine
        </text>
        <text x="10" y="118" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          · HMAC Webhook Guard
        </text>
        <text x="10" y="134" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9.5">
          · Indexed Query Cache
        </text>
      </g>

      <path
        d="M 392 142 L 444 142"
        fill="none"
        stroke="var(--accent-color)"
        strokeWidth="1.4"
        markerEnd="url(#varia-arrow)"
      />
      <path
        d="M 392 204 L 444 204"
        fill="none"
        stroke="var(--accent-color)"
        strokeWidth="1.4"
        markerEnd="url(#varia-arrow)"
      />

      {/* Node 3A: GraphQL Admin API */}
      <g transform="translate(452, 98)">
        <rect width="162" height="68" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="10" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          GRAPHQL ADMIN API
        </text>
        <text x="10" y="42" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          Catalog &amp; Webhooks
        </text>
        <text x="10" y="57" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
          Live Merchant Stores
        </text>
      </g>

      {/* Node 3B: PostgreSQL */}
      <g transform="translate(452, 178)">
        <rect width="162" height="68" rx="3" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
        <text x="10" y="21" fill="var(--accent-color)" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="600">
          POSTGRESQL + GCP
        </text>
        <text x="10" y="42" fill="var(--text-primary)" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="700">
          Pooled Store Schema
        </text>
        <text x="10" y="57" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="9">
          Shop Sessions &amp; Rules
        </text>
      </g>

      {!compact && (
        <g transform="translate(24, 326)">
          <line x1="0" y1="-12" x2="592" y2="-12" stroke="var(--border-hairline)" />
          <text x="0" y="8" fill="var(--text-muted)" fontFamily="var(--font-mono)" fontSize="10">
            ROLE: LEAD ENGINEER · PRODUCTION SHOPIFY APP OWNED &amp; MAINTAINED END-TO-END
          </text>
        </g>
      )}
    </svg>
  );
}
