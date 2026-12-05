import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "../context/ThemeContext";
import Logo from "./Logo";

export type ActiveRoute =
  | { view: "home" }
  | { view: "project"; slug: string }
  | { view: "resume" };

interface NavbarProps {
  route: ActiveRoute;
  onNavigateHome: (sectionId?: string) => void;
  onNavigateResume: () => void;
}

const navItems: Array<{ label: string; sectionId: string }> = [
  { label: "Projects", sectionId: "projects" },
  { label: "About", sectionId: "about" },
  { label: "Experience", sectionId: "experience" },
  { label: "Skills", sectionId: "skills" },
  { label: "Contact", sectionId: "contact" },
];

export default function Navbar({ route, onNavigateHome, onNavigateResume }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Default null so Hero starts clean with NO section highlighted
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const { isDark, toggleTheme } = useTheme();

  const navContainerRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    visible: boolean;
    animateMove: boolean;
  }>({
    left: 0,
    width: 0,
    visible: false,
    animateMove: false,
  });

  const activeNavKey: string | null =
    route.view === "project"
      ? "projects"
      : route.view === "home"
      ? activeSection
      : null;

  const syncScrollSpy = useCallback(() => {
    setScrolled(window.scrollY > 20);
    if (route.view !== "home") return;

    const projectsEl = document.getElementById("projects");
    // Wait if Home DOM is not mounted yet during route transition
    if (!projectsEl) return;

    const triggerY = 170;
    const projectsRect = projectsEl.getBoundingClientRect();

    // Above the Projects section (Hero view) -> clear highlight
    if (projectsRect.top > triggerY) {
      setActiveSection((prev) => (prev === null ? prev : null));
      return;
    }

    // If scrolled right to the bottom of the page, highlight Contact
    const docHeight = document.documentElement.scrollHeight;
    if (window.innerHeight + window.scrollY >= docHeight - 40) {
      setActiveSection((prev) => (prev === "contact" ? prev : "contact"));
      return;
    }

    let matched: string | null = null;
    for (const item of navItems) {
      const el = document.getElementById(item.sectionId);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom > triggerY) {
        matched = item.sectionId;
        break;
      }
    }

    // Fallback: if between sections below Projects, keep the last section whose top passed triggerY
    if (!matched) {
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].sectionId);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          matched = navItems[i].sectionId;
          break;
        }
      }
    }

    setActiveSection((prev) => (prev === matched ? prev : matched));
  }, [route.view]);

  useEffect(() => {
    window.addEventListener("scroll", syncScrollSpy, { passive: true });
    window.addEventListener("portfolio-scroll-sync", syncScrollSpy);
    syncScrollSpy();

    // Re-check once after mount/transition settle when entering Home
    let rafId = 0;
    let timerId = 0;
    if (route.view === "home") {
      rafId = window.requestAnimationFrame(syncScrollSpy);
      timerId = window.setTimeout(syncScrollSpy, 220);
    }

    return () => {
      window.removeEventListener("scroll", syncScrollSpy);
      window.removeEventListener("portfolio-scroll-sync", syncScrollSpy);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
    };
  }, [route.view, syncScrollSpy]);

  // Measure and update the single persistent underline bar ONLY when activeNavKey changes or viewport resizes
  const updateIndicator = useCallback(() => {
    if (!activeNavKey) {
      setIndicator((prev) => (prev.visible ? { ...prev, visible: false, animateMove: false } : prev));
      return;
    }
    const activeEl = itemRefs.current[activeNavKey];
    const navEl = navContainerRef.current;
    if (!activeEl || !navEl) return;

    const left = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    setIndicator((prev) => {
      if (prev.left === left && prev.width === width && prev.visible) {
        return prev;
      }
      return {
        left,
        width,
        visible: true,
        animateMove: prev.visible,
      };
    });
  }, [activeNavKey]);

  useEffect(() => {
    updateIndicator();
    window.addEventListener("resize", updateIndicator, { passive: true });
    return () => window.removeEventListener("resize", updateIndicator);
  }, [updateIndicator]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route.view, route.view === "project" ? route.slug : ""]);

  const handleItemClick = (item: (typeof navItems)[number]) => {
    setMobileMenuOpen(false);
    setActiveSection(item.sectionId);
    onNavigateHome(item.sectionId);
  };

  const isItemActive = (item: (typeof navItems)[number]) => activeNavKey === item.sectionId;

  return (
    <header
      className={`sticky top-0 z-50 w-full max-w-full transition-colors duration-200 no-print ${
        scrolled
          ? "bg-canvas/90 backdrop-blur-xl border-b border-hairline shadow-lg shadow-black/10"
          : "bg-canvas/70 backdrop-blur-md border-b border-hairline/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Original Brand Logo with Electric Blue + Champagne Gold AS Emblem */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection(null);
            onNavigateHome();
          }}
          className="shrink-0"
          aria-label="Abdul Samad Home"
        >
          <Logo size="sm" showText />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links with Persistent Zero-Flicker Underline */}
        <nav
          ref={navContainerRef}
          aria-label="Primary navigation"
          className="relative hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <a
                key={item.sectionId}
                ref={(el) => {
                  itemRefs.current[item.sectionId] = el;
                }}
                href={`/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleItemClick(item);
                }}
                aria-current={active ? "page" : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          {/* Single Persistent Sliding Indicator (Never unmounts or flickers on Next/Previous project changes) */}
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              width: `${indicator.width}px`,
              opacity: indicator.visible ? 1 : 0,
            }}
            className={`pointer-events-none absolute left-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[var(--palette-bright)] to-[var(--secondary-bright)] will-change-transform ${
              indicator.animateMove
                ? "transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                : "transition-opacity duration-200 ease-out"
            }`}
          />
        </nav>

        {/* Zone 3: Theme Toggle + Resume Page Action + Mobile Drawer */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="w-10 h-10 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-secondary hover:text-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            {isDark ? (
              <Sun size={16} className="text-[var(--secondary-bright)]" />
            ) : (
              <Moon size={16} className="text-accent" />
            )}
          </button>

          <button
            type="button"
            onClick={onNavigateResume}
            className={`hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              route.view === "resume"
                ? "bg-accent-solid text-accent-contrast shadow-md shadow-blue-600/20"
                : "bg-accent-solid hover:bg-accent-hover text-accent-contrast shadow-md shadow-blue-600/20"
            }`}
          >
            <FileText size={15} />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-xl border border-hairline bg-surface/90 hover:border-strong text-primary flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-b border-hairline bg-surface/98 backdrop-blur-xl"
          >
            <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isItemActive(item);
                return (
                  <a
                    key={item.label}
                    href={`/#${item.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleItemClick(item);
                    }}
                    className={`min-h-[44px] px-4 rounded-xl flex items-center justify-between text-sm font-medium transition-colors ${
                      active
                        ? "bg-accent-soft text-accent"
                        : "text-secondary hover:text-primary hover:bg-elevated/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="text-xs font-mono">Active</span>}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateResume();
                }}
                className="mt-2 min-h-[44px] px-4 rounded-xl bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <FileText size={15} />
                <span>View Resume</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
