import Logo from "./Logo";

interface FooterProps {
  onNavigateHome: (sectionId?: string) => void;
  onNavigateResume: () => void;
}

export default function Footer({ onNavigateHome, onNavigateResume }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-hairline bg-surface/80 backdrop-blur-md no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
          <Logo size="sm" showText />
          <span className="hidden sm:inline text-muted" aria-hidden="true">·</span>
          <span className="text-xs font-mono text-muted">© 2026 · Full-Stack Software Engineer</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-secondary">
          <a
            href="/resume"
            onClick={(e) => {
              e.preventDefault();
              onNavigateResume();
            }}
            className="hover:text-accent transition-colors whitespace-nowrap"
          >
            Resume
          </a>
          <a
            href="https://github.com/ABDLSamaD"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abdul-samad-421793309"
            target="_blank"
            rel="noreferrer"
            className="hover:text-accent transition-colors whitespace-nowrap"
          >
            LinkedIn
          </a>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome("contact");
            }}
            className="hover:text-accent transition-colors whitespace-nowrap"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
