export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  roleLabel: string;
  ownershipType: "agency-lead" | "contributor" | "personal";
  summary: string;
  overview: string[];
  highlights: string[];
  purpose: string;
  audience: string;
  tech: string[];
  image?: string;
  imageAlt?: string;
  diagramVariant?: "alira" | "cinema" | "varia";
  shopifyUrl?: string | null;
  productPageUrl?: string | null;
  liveUrl?: string | null;
  githubUrl?: string | null;
  version?: string;
  downloadUrl?: string | null;
  downloadSize?: string;
  distributionType?: string;
  downloadStatus?: "in_progress" | "available" | "pending";
  downloadPendingNotice?: string;
}

const forgeDownloadUrl = import.meta.env.VITE_FORGE_DOWNLOAD_URL || "";

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 1,
    slug: "presia",
    title: "Presia",
    subtitle: "Prescription Eye Lens App for Shopify",
    category: "Shopify App",
    year: "2025 – Present",
    roleLabel: "Built & Shipped · Agency App",
    ownershipType: "agency-lead",
    summary:
      "Production Shopify application built for eyewear and contact lens merchants, turning complex prescription collection and lens pricing into a guided storefront checkout flow.",
    overview: [
      "Presia replaces manual email and form-based prescription collection with a structured configuration workflow directly inside Shopify product pages. Merchants selling glasses, sunglasses, and contact lenses can guide shoppers step-by-step through single-vision, progressive, and specialty lens options.",
      "Built and maintained at Glacier Agency (Kordesc), I engineered the embedded Shopify App Bridge admin dashboard, backend Node.js/TypeScript services, OAuth 2.0 session handling, multi-tier lens pricing logic (handling add-ons, coatings, tax, discounts, and currency overrides), and secure prescription file uploads backed by Google Cloud Storage and PostgreSQL.",
    ],
    highlights: [
      "Guided prescription input and upload flows supporting digital formats, scans, and photos directly on product pages",
      "Flexible eyewear and contact lens customization with lens add-ons (blue-light, anti-glare, tints) and conditional pricing rules",
      "Checkout-ready eye-by-eye prescription data attached cleanly to Shopify order line items for accurate fulfillment",
      "Embedded Shopify App Bridge merchant dashboard backed by Node.js, Express, TypeScript, PostgreSQL, and Google Cloud",
    ],
    purpose:
      "Streamline optical prescription capture and dynamic lens pricing natively inside Shopify storefronts without breaking checkout.",
    audience:
      "Online eyewear brands, optometry practices, contact lens stores, and prescription labs operating on Shopify.",
    tech: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "React",
      "PostgreSQL",
      "Shopify App Bridge",
      "GraphQL Admin API",
      "Liquid",
      "Google Cloud",
      "OAuth 2.0",
    ],
    image: "/api/images/presia.png",
    imageAlt: "Presia Shopify prescription eyewear customization interface and merchant dashboard",
    shopifyUrl: "https://apps.shopify.com/presia",
    productPageUrl: "https://kordesc.com/presia",
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 2,
    slug: "varia",
    title: "Varia",
    subtitle: "Product Options & Customization for Shopify",
    category: "Shopify App",
    year: "2025 – Present",
    roleLabel: "Built & Shipped · Agency App",
    ownershipType: "agency-lead",
    summary:
      "Flexible Shopify product options app letting merchants build unlimited custom fields, conditional logic, and dynamic add-on pricing via Cart Transform without duplicating catalog products.",
    overview: [
      "Shopify's native variant limits quickly become restrictive for stores offering personalization, engravings, gift add-ons, or multi-step configurations. Varia solves this by letting merchants attach custom option flows to individual products, entire collections, or tagged items without cluttering their catalog with redundant variants.",
      "Built and shipped at Glacier Agency (Kordesc), I worked end-to-end across its React App Bridge configuration studio, storefront widgets and slide-out drawers, Shopify Cart Transform pricing integration, HMAC-verified webhooks, and multi-tenant PostgreSQL backend deployed on Google Cloud.",
    ],
    highlights: [
      "Unlimited custom fields including image swatches, dropdowns, text inputs, and branded slide-out widgets",
      "Conditional logic that dynamically shows or hides fields based on customer selections to keep product pages clean",
      "Dynamic add-on pricing (fixed or percentage) handled natively at checkout via Shopify Cart Transform without duplicate variants",
      "Per-flow control for localized currency, tax rules, automatic discounts, and HS / Country of Origin overrides",
    ],
    purpose:
      "Give Shopify merchants complete product personalization and add-on pricing control without hitting variant limits or duplicating SKUs.",
    audience:
      "Custom gift brands, print-on-demand stores, apparel makers, jewelry shops, and configurable product retailers on Shopify.",
    tech: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "React",
      "PostgreSQL",
      "Shopify Cart Transform",
      "App Bridge",
      "GraphQL Admin API",
      "Webhooks",
      "Google Cloud",
    ],
    diagramVariant: "varia",
    shopifyUrl: "https://apps.shopify.com/varia",
    productPageUrl: "https://kordesc.com/varia",
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 3,
    slug: "alira",
    title: "Alira",
    subtitle: "Face Measurement App for Shopify",
    category: "Shopify App",
    year: "2025",
    roleLabel: "Core Contributor · Agency App",
    ownershipType: "contributor",
    summary:
      "Privacy-first storefront face measurement app capturing 8 optical and facial sizing metrics via live camera or photo upload, integrated directly with Shopify carts and merchant branding.",
    overview: [
      "Alira helps eyewear and custom-fit merchants eliminate sizing guesswork and reduce product returns by letting shoppers measure key facial dimensions right on the product page. It operates with a strict privacy-first architecture — requiring no AI processing and never storing customer photos or videos.",
      "As a contributor on the Glacier Agency (Kordesc) production team, I worked across backend services and the merchant configuration dashboard: implementing per-shop widget customization in Firestore, integrating Shopify Billing GraphQL subscription plans and quotas, and wiring measured dimensions directly into Shopify cart line-item properties.",
    ],
    highlights: [
      "Captures 8 facial measurement fields: Pupillary Distance (PD), eye width & height, nose bridge, forehead, face width & height, and side length",
      "Independent merchant toggles for live camera capture, photo upload, custom styling, Shopify fonts, and unit switching (mm, cm, in)",
      "Privacy-first design that performs measurements without saving customer images or video recordings",
      "Contributed Firestore per-shop settings, Shopify Billing GraphQL plan enforcement, and Add-to-Cart line-item sync",
    ],
    purpose:
      "Reduce sizing friction and return rates for eyewear, helmet, and custom-fit merchants through quick, privacy-respecting storefront measurements.",
    audience:
      "Eyewear retailers, optical brands, safety gear makers, and custom-fit accessory merchants on Shopify.",
    tech: [
      "Node.js",
      "Express.js",
      "React",
      "Vite",
      "Firestore",
      "Shopify Billing GraphQL",
      "Liquid",
      "Storefront API",
    ],
    diagramVariant: "alira",
    shopifyUrl: "https://apps.shopify.com/partners/kordesc",
    productPageUrl: "https://kordesc.com/alira",
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 4,
    slug: "forge",
    title: "Forge",
    subtitle: "Personal Electron + Vite Desktop Workspace",
    category: "Desktop App",
    year: "2025",
    roleLabel: "Personal Project · Electron + Vite",
    ownershipType: "personal",
    summary:
      "Personal offline-first Electron and Vite desktop workspace built for my own daily workflow — managing projects, tasks, schedules, and activity logs with instant local JSON storage.",
    overview: [
      "Forge is a personal desktop application I built with Electron, Vite, React, and TypeScript specifically for my own daily productivity workflow — giving me a fast, distraction-free workspace with zero cloud lag and full local data ownership.",
      "Under the hood, Forge separates the renderer and file-system layer through a typed Electron IPC bridge with debounced background saves, structured JSON persistence for effortless local backups, and automated Windows NSIS installer and standalone portable builds.",
    ],
    highlights: [
      "Built for personal daily engineering use covering project boards, task queues, schedules, and activity timelines",
      "Offline-first local JSON persistence with debounced background autosave and simple file-level backups",
      "Typed Electron IPC bridge isolating React + Vite UI state from native file-system operations",
      "Automated Windows NSIS Installer (.exe) and Portable executable packaging pipeline",
    ],
    purpose:
      "Deliver an instant, private desktop productivity workspace tailored to my own workflow with zero cloud latency.",
    audience:
      "Developers and technical leads who prefer fast, local-first Electron desktop tools.",
    tech: ["Electron", "Vite", "React", "TypeScript", "Tailwind CSS", "Node.js", "IPC Bridge"],
    image: "/api/images/forge-image.png",
    imageAlt: "Forge personal Electron and Vite desktop workspace displaying projects, tasks, and schedule views",
    shopifyUrl: null,
    productPageUrl: null,
    liveUrl: null,
    githubUrl: "https://github.com/ABDLSamaD",
    version: "3.0.2",
    downloadStatus: forgeDownloadUrl.trim() !== "" ? "available" : "in_progress",
    downloadPendingNotice: "Windows installer build (v3.0.2) is being finalized and will be available shortly.",
    downloadUrl: forgeDownloadUrl.trim() !== "" ? forgeDownloadUrl : null,
    downloadSize: "74.8 MB (Windows x64 / Portable)",
    distributionType: "Windows Installer (.exe) & Portable Build",
  },
  {
    id: 5,
    slug: "electrica",
    title: "Electrica",
    subtitle: "Electrical Contractor Management Platform",
    category: "Full-Stack Web",
    year: "2024",
    roleLabel: "Personal Project · Live Web App",
    ownershipType: "personal",
    summary:
      "Personal multi-role MERN platform coordinating admins, electrical contractors, and clients across job phases, contracts, progress logs, support tickets, and real-time chat.",
    overview: [
      "Electrica is my own full-stack web application designed to streamline electrical contracting operations by giving administrators, field contractors, and clients dedicated dashboards tailored to their permissions and responsibilities.",
      "The platform includes milestone approvals, daily progress and material usage logs, complaint ticketing, and real-time Socket.io messaging channels — all protected by OTP verification and HttpOnly, SameSite session cookies.",
    ],
    highlights: [
      "Granular role-based access control separating Admin, Contractor, and Client workflows",
      "Project tracking modules covering daily progress updates, material usage reports, and milestone sign-offs",
      "Real-time team messaging and incident ticket threads powered by Socket.io WebSockets",
      "OTP authentication hardened with HttpOnly and SameSite session cookies",
    ],
    purpose:
      "Replace fragmented spreadsheets and chat threads with a unified contract, field progress, and communication hub.",
    audience:
      "Electrical contracting firms, site supervisors, and commercial clients managing multi-phase installations.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "OTP Auth"],
    image: "/api/images/electrica.png",
    imageAlt: "Electrica contractor management platform dashboard and live messaging interface",
    shopifyUrl: null,
    productPageUrl: null,
    liveUrl: "https://electricaapp.vercel.app",
    githubUrl: "https://github.com/ABDLSamaD",
  },
  {
    id: 6,
    slug: "cinema-ticket-system",
    title: "Cinema Ticket System",
    subtitle: "Seat Booking & Reservation Engine",
    category: "Backend & Full-Stack",
    year: "2024",
    roleLabel: "Personal Project · Backend & API",
    ownershipType: "personal",
    summary:
      "Full-stack seat booking platform with interactive auditorium layouts, atomic MongoDB seat-locking to prevent double-booking collisions, and compound-indexed showtime queries.",
    overview: [
      "Cinema Ticket System tackles one of the trickiest concurrency problems in backend ticketing software: ensuring two people clicking the same seat at the exact same moment never end up with overlapping tickets.",
      "Built with Node.js, Express, MongoDB, and React, the backend uses atomic conditional updates to lock seats cleanly and return clear 409 conflict responses on collisions, paired with compound database indexes and aggregation pipelines for responsive showtime browsing and admin screening management.",
    ],
    highlights: [
      "Atomic MongoDB seat-lock updates preventing double-booking collisions during simultaneous requests",
      "Interactive auditorium seat grid displaying live availability and instant booking validation",
      "Compound MongoDB indexes and aggregation pipelines for fast seat-map and showtime queries",
      "Admin portal for managing movie schedules, hall capacities, and ticket pricing tiers",
    ],
    purpose:
      "Provide reliable, conflict-free online seat reservations alongside straightforward cinema schedule management.",
    audience:
      "Cinemas, theaters, and live event venues needing dependable concurrent seat booking.",
    tech: ["Node.js", "Express.js", "MongoDB", "React", "REST APIs", "Tailwind CSS"],
    diagramVariant: "cinema",
    shopifyUrl: null,
    productPageUrl: null,
    liveUrl: null,
    githubUrl: "https://github.com/ABDLSamaD",
  },
];

export function getProjectBySlug(projects: ProjectItem[], slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

export function getAdjacentProjects(projects: ProjectItem[], currentSlug: string) {
  const index = projects.findIndex((p) => p.slug === currentSlug);
  if (index === -1) return { prev: null, next: null, index: -1 };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next, index };
}
