import { useEffect, useState } from "react";
import {
  Terminal,
  TrendingUp,
  Brain,
  Briefcase,
  GraduationCap,
  Code2,
  Quote,
  Mail,
} from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const sections = [
  { id: "hero", label: "Home", icon: Terminal },
  { id: "stats", label: "Stats", icon: TrendingUp },
  { id: "skills", label: "Skills", icon: Brain },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "testimonials", label: "Reviews", icon: Quote },
  { id: "contact", label: "Contact", icon: Mail },
];

const SectionSidebar = () => {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const sectionElements = sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean) as HTMLElement[];

    if (!sectionElements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveId(visibleEntry.target.id);
        }
      },
      {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0,
      },
    );

    sectionElements.forEach((element) => observer.observe(element));

    const handleScrollBounds = () => {
      if (window.scrollY < 120) {
        setActiveId("hero");
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveId(sections[sections.length - 1].id);
      }
    };

    window.addEventListener("scroll", handleScrollBounds, { passive: true });
    handleScrollBounds();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollBounds);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-4 top-1/2 z-50 hidden -translate-y-1/2 lg:block"
    >
      <div className="rounded-2xl border border-white/10 bg-card/70 p-3 backdrop-blur-xl shadow-xl">
        <ul className="space-y-1.5">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            const Icon = section.icon;

            return (
              <li key={section.id}>
                <Tooltip delayDuration={120}>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      aria-label={section.label}
                      className={`flex h-10 w-10 items-center justify-center rounded-lg transition-all ${
                        isActive
                          ? "bg-primary/20 text-primary"
                          : "text-foreground/70 hover:bg-white/5 hover:text-foreground"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "scale-110" : ""}`} />
                      <span className="sr-only">{section.label}</span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent side="left">
                    {section.label}
                  </TooltipContent>
                </Tooltip>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default SectionSidebar;
