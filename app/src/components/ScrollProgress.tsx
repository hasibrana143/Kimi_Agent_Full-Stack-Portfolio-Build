import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollProgressProps {
  className?: string;
  color?: "coral" | "blue" | "green" | "purple";
  height?: number;
  position?: "top" | "bottom";
  showPercentage?: boolean;
}

export function ScrollProgress({
  className,
  color = "coral",
  height = 3,
  position = "top",
  showPercentage = false,
}: ScrollProgressProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const progress =
        totalHeight > 0 ? (currentScroll / totalHeight) * 100 : 0;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
      setIsVisible(currentScroll > 100); // Show after scrolling 100px
    };

    handleScroll(); // Initial calculation
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const colorClasses = {
    coral: "bg-gradient-to-r from-coral to-coral-light",
    blue: "bg-gradient-to-r from-blue-500 to-blue-600",
    green: "bg-gradient-to-r from-green-500 to-green-600",
    purple: "bg-gradient-to-r from-purple-500 to-purple-600",
  };

  const positionClasses = {
    top: "top-0 left-0",
    bottom: "bottom-0 left-0",
  };

  return (
    <div className={cn("fixed z-50", positionClasses[position], className)}>
      <motion.div
        className={cn(
          "relative overflow-hidden",
          position === "top" ? "h-1" : `h-${height}`,
          "w-full",
        )}
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Background track */}
        <div className="absolute inset-0 bg-dark-lighter/30" />

        {/* Progress bar */}
        <motion.div
          className={cn(
            "h-full transition-all duration-150 ease-out",
            colorClasses[color],
          )}
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
        />

        {/* Glow effect */}
        <motion.div
          className={cn(
            "absolute inset-0 opacity-50 blur-sm",
            colorClasses[color],
          )}
          style={{ width: `${scrollProgress}%` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
        />
      </motion.div>

      {/* Percentage display */}
      {showPercentage && (
        <motion.div
          className={cn(
            "absolute right-4 text-xs font-medium",
            position === "top" ? "top-6" : "bottom-6",
            "text-gray-400",
          )}
          initial={{ opacity: 0, y: position === "top" ? -10 : 10 }}
          animate={{
            opacity: isVisible ? 1 : 0,
            y: isVisible ? 0 : position === "top" ? -10 : 10,
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {Math.round(scrollProgress)}%
        </motion.div>
      )}
    </div>
  );
}

// Enhanced version with section indicators
interface ScrollProgressWithSectionsProps extends ScrollProgressProps {
  sections: Array<{
    id: string;
    label: string;
    color?: string;
  }>;
  showSectionLabels?: boolean;
}

export function ScrollProgressWithSections({
  sections,
  showSectionLabels = true,
  ...props
}: ScrollProgressWithSectionsProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [sectionProgress, setSectionProgress] = useState<Array<number>>([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Calculate section positions
      const sectionPositions = sections.map((section) => {
        const element = document.getElementById(section.id);
        if (element) {
          return element.offsetTop;
        }
        return 0;
      });

      // Find active section
      let currentSection = 0;
      for (let i = sectionPositions.length - 1; i >= 0; i--) {
        if (scrollY >= sectionPositions[i] - windowHeight / 2) {
          currentSection = i;
          break;
        }
      }
      setActiveSection(currentSection);

      // Calculate progress within current section
      const currentSectionStart = sectionPositions[currentSection];
      const nextSectionStart =
        sectionPositions[currentSection + 1] || documentHeight;
      const sectionHeight = nextSectionStart - currentSectionStart;
      const sectionScroll = Math.max(0, scrollY - currentSectionStart);
      const progress =
        sectionHeight > 0 ? (sectionScroll / sectionHeight) * 100 : 0;

      setSectionProgress((prev) => {
        const newProgress = [...prev];
        newProgress[currentSection] = Math.min(100, progress);
        return newProgress;
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  return (
    <div className="relative">
      {/* Main progress bar */}
      <ScrollProgress {...props} />

      {/* Section indicators */}
      {showSectionLabels && (
        <div className="flex justify-between px-4 mt-2">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className={cn(
                "text-xs transition-all duration-200",
                index === activeSection
                  ? "text-coral font-medium"
                  : "text-gray-500 hover:text-gray-400",
              )}
              style={{
                opacity:
                  sectionProgress[index] > 0 || index <= activeSection
                    ? 1
                    : 0.5,
              }}
            >
              {section.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
