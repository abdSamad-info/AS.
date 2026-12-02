import { Menu, X, Sun, Moon, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";

const navLinks = [
  { name: "Work", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

interface NavbarProps {
  onOpenResume?: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { toggleTheme, isDark } = useTheme();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-[100] h-15 sm:h-16 w-full max-w-full bg-canvas/95 border-b border-hairline">
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#"
          className="text-base sm:text-lg font-bold tracking-tight text-primary hover:text-accent transition-colors whitespace-nowrap shrink-0"
          aria-label="Abdul Samad Portfolio Homepage"
        >
          Abdul Samad
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-secondary hover:text-primary underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action on Desktop, Compact Controls on Mobile */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onOpenResume ? (
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText size={14} />
              <span>Resume</span>
            </button>
          ) : (
            <a
              href="#contact"
              className="hidden md:inline-flex items-center px-4 py-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          )}

          {onOpenResume && (
            <button
              type="button"
              onClick={onOpenResume}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-accent-solid hover:bg-accent-hover text-accent-contrast text-xs font-semibold transition-colors cursor-pointer"
            >
              <FileText size={13} />
              <span>CV</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-sm border border-hairline bg-surface text-primary hover:border-strong transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu-drawer"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[120] md:hidden bg-canvas text-primary flex flex-col p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-4 border-b border-hairline mb-6">
            <a
              href="#"
              onClick={() => setIsOpen(false)}
              className="text-lg font-bold tracking-tight text-primary whitespace-nowrap"
            >
              Abdul Samad
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 rounded-md border border-hairline bg-surface flex items-center justify-center text-primary"
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-hairline border-y border-hairline mb-auto">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between py-4 text-lg font-semibold text-primary hover:text-accent transition-colors"
              >
                <span>{link.name}</span>
                <span className="text-xs font-mono tabular-nums text-muted">0{i + 1}</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 space-y-3">
            {onOpenResume && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onOpenResume();
                }}
                className="w-full py-3 px-4 rounded-md bg-accent-solid hover:bg-accent-hover text-accent-contrast text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <FileText size={16} />
                <span>View &amp; Download Resume</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="w-full py-3 px-4 rounded-md border border-hairline bg-surface text-primary text-sm font-medium flex items-center justify-between transition-colors"
            >
              <span>Theme Mode</span>
              <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
                <span>{isDark ? "Dark Graphite" : "Light Clean"}</span>
              </span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
