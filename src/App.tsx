/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import ResumeModal from "./components/ResumeModal";
import AdminModal from "./components/AdminModal";
import Scroll3DLine from "./components/Scroll3DLine";

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      return path === "/admin" || path.startsWith("/admin/") || hash === "#admin";
    }
    return false;
  });

  const isAnyModalOpen = isResumeOpen || isProjectModalOpen || isAdminOpen;

  // Listen to popstate / hashchange for direct /admin URL navigation
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      setIsAdminOpen(path === "/admin" || path.startsWith("/admin/") || hash === "#admin");
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  // Global shortcut to toggle Admin Portal (Ctrl+Shift+A or Cmd+Shift+A)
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

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (typeof window !== "undefined" && (window.location.pathname === "/admin" || window.location.hash === "#admin")) {
      window.history.pushState({}, "", "/");
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen w-full max-w-full overflow-x-clip bg-canvas text-primary relative transition-colors duration-200">
        {/* Accessible Keyboard Navigation Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-accent-solid focus:text-white focus:rounded-md focus:shadow-lg font-mono text-xs font-medium"
        >
          Skip to Main Content
        </a>

        <Scroll3DLine />
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <main id="main-content" tabIndex={-1} className="relative z-10 w-full max-w-full overflow-x-clip focus:outline-none">
          <Hero />
          <Projects onModalStateChange={setIsProjectModalOpen} />
          <About onOpenResume={() => setIsResumeOpen(true)} />
          <Experience onOpenResume={() => setIsResumeOpen(true)} />
          <Skills />
          <Contact />
        </main>

        <Footer />
        <BackToTop isModalOpen={isAnyModalOpen} />

        {/* Interactive CV / Resume Viewer & Downloader Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Admin Portal via /admin URL or Ctrl+Shift+A */}
        <AdminModal
          isOpen={isAdminOpen}
          onClose={handleCloseAdmin}
        />
      </div>
    </ThemeProvider>
  );
}
