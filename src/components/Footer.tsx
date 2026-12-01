export default function Footer() {
  return (
    <footer className="relative z-10 py-8 border-t border-hairline bg-surface/90">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted">
        <p>© 2026 Abdul Samad · Software Engineer</p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/ABDLSamaD"
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abdul-samad-421793309"
            target="_blank"
            rel="noreferrer"
            className="text-secondary hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#contact"
            className="text-secondary hover:text-primary transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
