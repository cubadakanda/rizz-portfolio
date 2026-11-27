"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "hero", label: "01", name: "HERO" },
  { id: "about", label: "02", name: "ABOUT" },
  { id: "skills", label: "03", name: "SKILLS" },
  { id: "work", label: "04", name: "WORK" },
  { id: "experience", label: "05", name: "TIMELINE" },
  { id: "contact", label: "06", name: "CONTACT" },
];

export function SectionIndicator() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(s.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Hide gently on horizontal showcase (#work) to prevent overlapping cards
  const hideOnWork = activeSection === "work";

  return (
    <nav
      aria-label="Section tracker"
      className={`fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-2.5 rounded-full border border-white/10 bg-black/55 px-2.5 py-3 backdrop-blur-md shadow-lg font-mono text-[11px] transition-all duration-300 ${
        hideOnWork ? "opacity-0 pointer-events-none translate-x-4" : "opacity-100 translate-x-0"
      }`}
    >
      {sections.map((s) => {
        const isActive = activeSection === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            className={`group relative flex items-center gap-2 py-0.5 transition-colors ${
              isActive ? "text-white font-semibold" : "text-zinc-400 hover:text-zinc-200"
            }`}
            aria-label={`Jump to ${s.name}`}
          >
            {/* Tooltip on hover */}
            <span className="pointer-events-none absolute right-9 rounded bg-black/85 px-2 py-0.5 text-[10px] text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              {s.name}
            </span>

            <span className="text-[10px]">{s.label}</span>
            <span
              className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                isActive
                  ? "bg-[var(--accent-world)] scale-125 shadow-[0_0_8px_var(--accent-world)]"
                  : "bg-zinc-600 group-hover:bg-zinc-400"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
