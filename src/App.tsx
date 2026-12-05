/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar, { type ActiveRoute } from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ProjectShowcasePage from "./components/ProjectShowcasePage";
import ResumePage from "./components/ResumePage";
import AdminModal from "./components/AdminModal";
import Scroll3DLine from "./components/Scroll3DLine";
import { INITIAL_PROJECTS, getProjectBySlug, type ProjectItem } from "./data/projects";

function parseRouteFromLocation(): ActiveRoute {
  if (typeof window === "undefined") return { view: "home" };
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/resume") return { view: "resume" };
  if (path.startsWith("/projects/")) {
    const slug = decodeURIComponent(path.slice("/projects/".length));
    if (slug && getProjectBySlug(INITIAL_PROJECTS, slug)) {
      return { view: "project", slug };
    }
  }
  return { view: "home" };
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(() => parseRouteFromLocation());
  const [projects, setProjects] = useState<ProjectItem[]>(INITIAL_PROJECTS);
  const [projectDirection, setProjectDirection] = useState<1 | -1 | 0>(0);

  const savedHomeScrollRef = useRef<number>(0);
  const pendingHomeScrollRef = useRef<{ mode: "restore" | "section" | "top"; sectionId?: string } | null>(null);

  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      return path === "/admin" || path.startsWith("/admin/") || hash === "#admin";
    }
    return false;
  });

  // Hydrate dynamic Forge release status from backend API
  useEffect(() => {
    let mounted = true;
    const fetchForgeStatus = async () => {
      try {
        const res = await fetch("/api/forge/status");
        if (!res.ok) return;
        const data = await res.json();
        if (!mounted || !data) return;
        setProjects((prev) =>
          prev.map((p) => {
            if (p.slug !== "forge") return p;
            const envUrl = (import.meta.env.VITE_FORGE_DOWNLOAD_URL || "").trim();
            const isAvailable = Boolean(data.available || envUrl !== "");
            return {
              ...p,
              downloadStatus: isAvailable ? "available" : "in_progress",
              downloadUrl: isAvailable ? data.downloadUrl || envUrl || "/api/forge/download" : null,
              downloadPendingNotice: isAvailable
                ? undefined
                : data.releaseNotes || p.downloadPendingNotice,
              downloadSize: data.size || p.downloadSize,
              distributionType: data.distributionType || p.distributionType,
            };
          })
        );
      } catch {
        // Fallback quietly
      }
    };
    fetchForgeStatus();
    return () => {
      mounted = false;
    };
  }, []);

  const handleRouteExitComplete = useCallback(() => {
    if (route.view === "project" || route.view === "resume") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      return;
    }

    if (route.view === "home" && pendingHomeScrollRef.current) {
      const pending = pendingHomeScrollRef.current;
      pendingHomeScrollRef.current = null;

      if (pending.mode === "restore") {
        window.scrollTo({ top: savedHomeScrollRef.current, left: 0, behavior: "auto" });
      } else if (pending.mode === "section" && pending.sectionId) {
        const el = document.getElementById(pending.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
        }
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }

      window.requestAnimationFrame(() => {
        window.dispatchEvent(new Event("portfolio-scroll-sync"));
      });
    }
  }, [route]);

  // Safety sync for Next/Previous project slug switches while already on project view
  useLayoutEffect(() => {
    if (route.view === "project") {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [route.view === "project" ? route.slug : ""]);

  // Browser Back / Forward synchronization
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      setIsAdminOpen(path === "/admin" || path.startsWith("/admin/") || hash === "#admin");
      setProjectDirection(0);
      const nextRoute = parseRouteFromLocation();
      if (nextRoute.view === "home") {
        pendingHomeScrollRef.current = { mode: "restore" };
      }
      setRoute(nextRoute);
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  // Admin portal keyboard shortcut (Ctrl+Shift+A / Cmd+Shift+A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        setIsAdminOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navigateHome = useCallback(
    (sectionId?: string, restoreSavedScroll = false) => {
      const targetUrl = sectionId ? `/#${sectionId}` : "/";
      if (typeof window !== "undefined") {
        window.history.pushState({}, "", targetUrl);
      }

      if (route.view === "home") {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      pendingHomeScrollRef.current = restoreSavedScroll
        ? { mode: "restore" }
        : sectionId
        ? { mode: "section", sectionId }
        : { mode: "top" };

      setProjectDirection(0);
      setRoute({ view: "home" });
    },
    [route.view]
  );

  const navigateToProject = useCallback(
    (slug: string, direction: 1 | -1 | 0 = 0) => {
      if (route.view === "home" && typeof window !== "undefined") {
        savedHomeScrollRef.current = window.scrollY;
      }
      if (typeof window !== "undefined") {
        window.history.pushState({}, "", `/projects/${encodeURIComponent(slug)}`);
      }
      setProjectDirection(direction);
      setRoute({ view: "project", slug });
    },
    [route.view]
  );

  const navigateToResume = useCallback(() => {
    if (route.view === "home" && typeof window !== "undefined") {
      savedHomeScrollRef.current = window.scrollY;
    }
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", "/resume");
    }
    setProjectDirection(0);
    setRoute({ view: "resume" });
  }, [route.view]);

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (
      typeof window !== "undefined" &&
      (window.location.pathname === "/admin" || window.location.hash === "#admin")
    ) {
      window.history.pushState({}, "", "/");
    }
  };

  const activeProject =
    route.view === "project" ? getProjectBySlug(projects, route.slug) || projects[0] : null;

  return (
    <ThemeProvider>
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-canvas text-primary relative flex flex-col transition-colors duration-200">
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-accent-solid focus:text-white focus:rounded-lg focus:shadow-lg font-mono text-xs font-medium"
        >
          Skip to Main Content
        </a>

        {/* Restored Interactive Three.js 3D Module & Connected Constellation Backdrop (Mobile-Safe) */}
        <Scroll3DLine />

        <Navbar
          route={route}
          onNavigateHome={(sectionId) => navigateHome(sectionId, false)}
          onNavigateResume={navigateToResume}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 flex-1 w-full max-w-full overflow-x-clip focus:outline-none"
        >
          <AnimatePresence mode="wait" initial={false} onExitComplete={handleRouteExitComplete}>
            {route.view === "home" && (
              <motion.div
                key="view-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <Hero
                  onNavigateResume={navigateToResume}
                  onExploreProjects={() => navigateHome("projects", false)}
                />
                <Projects
                  projects={projects}
                  onSelectProject={(slug) => navigateToProject(slug, 0)}
                />
                <About />
                <Experience />
                <Skills />
                <Contact />
              </motion.div>
            )}

            {route.view === "project" && activeProject && (
              <motion.div
                key="view-project"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <ProjectShowcasePage
                  project={activeProject}
                  allProjects={projects}
                  direction={projectDirection}
                  onBack={() => navigateHome(undefined, true)}
                  onSelectProject={(slug, dir) => navigateToProject(slug, dir)}
                />
              </motion.div>
            )}

            {route.view === "resume" && (
              <motion.div
                key="view-resume"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <ResumePage
                  onBack={() => navigateHome(undefined, true)}
                  onSelectProject={(slug) => navigateToProject(slug, 0)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer
          onNavigateHome={(sectionId) => navigateHome(sectionId, false)}
          onNavigateResume={navigateToResume}
        />
        <BackToTop isModalOpen={isAdminOpen} />

        {/* Admin Portal via /admin URL or Ctrl+Shift+A */}
        <AdminModal isOpen={isAdminOpen} onClose={handleCloseAdmin} />
      </div>
    </ThemeProvider>
  );
}
