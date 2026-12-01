import { ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";

interface BackToTopProps {
  isModalOpen?: boolean;
}

export default function BackToTop({ isModalOpen = false }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible || isModalOpen) return null;

  return (
    <button
      id="back-to-top"
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-[80] w-10 h-10 rounded-sm border border-hairline bg-surface hover:border-accent text-primary hover:text-accent shadow-md flex items-center justify-center transition-colors cursor-pointer"
      aria-label="Back to top"
    >
      <ChevronUp size={18} />
    </button>
  );
}
