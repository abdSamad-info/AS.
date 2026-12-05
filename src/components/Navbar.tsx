import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { useState, useEffect } from "react";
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

const navItems: Array<{ label: string; sectionId?: string; isResume?: boolean }> = [
  { label: "Projects", sectionId: "projects" },
  { label: "About", sectionId: "about" },
  { label: "Experience", sectionId: "experience" },
  { label: "Skills", sectionId: "skills" },
  { label: "Contact", sectionId: "contact" },
];

export default function Navbar({ route, onNavigateHome, onNavigateResume }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("projects");
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (route.view !== "home") return;

      const sectionIds = ["projects", "about", "experience", "skills", "contact"];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 170 && rect.bottom >= 170) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [route.view]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [route]);

  const handleItemClick = (item: (typeof navItems)[number]) => {
    setMobileMenuOpen(false);
    if (item.isResume) {
      onNavigateResume();
      return;
    }
    onNavigateHome(item.sectionId);
  };

  const isItemActive = (item: (typeof navItems)[number]) => {
    if (route.view === "project" && item.sectionId === "projects") return true;
    if (route.view === "home" && item.sectionId === activeSection) return true;
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full max-w-full transition-all duration-200 no-print ${
        scrolled
          ? "bg-canvas/88 backdrop-blur-xl border-b border-hairline shadow-lg shadow-black/10"
          : "bg-canvas/65 backdrop-blur-md border-b border-hairline/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Original Brand Logo with Electric Blue + Champagne Gold AS Emblem */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="shrink-0"
          aria-label="Abdul Samad Home"
        >
          <Logo size="sm" showText />
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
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
                aria-current={active ? "page" : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active ? "text-primary" : "text-secondary hover:text-primary"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[var(--palette-bright)] to-[var(--secondary-bright)]"
                  />
                )}
              </a>
            );
          })}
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
