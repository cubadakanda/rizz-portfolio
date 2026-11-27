"use client";

import { CanvasWrapper } from "@/components/three/canvas-wrapper";
import { SkillScene } from "@/components/three/skill-scene";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData } from "@/data/site";

export function SkillsSection() {
  const { lang } = useLanguage();
  const { skillNodes, ui } = getSiteData(lang);

  const groups = [
    { id: "frontend", label: ui.skills.groups.frontend },
    { id: "backend", label: ui.skills.groups.backend },
    { id: "database", label: ui.skills.groups.database },
    { id: "tools", label: ui.skills.groups.tools },
  ] as const;

  return (
    <section
      id="skills"
      className="relative isolate min-h-screen px-6 py-28 md:py-36 md:px-8 border-t border-[var(--border-world)] bg-blueprint-grid transition-colors duration-500"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* World Header */}
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent-world)] mb-8">
          <span>03 — TECH BLUEPRINT WORLD</span>
          <span>/</span>
          <span>NODE ARCHITECTURE</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
          {/* Left: 3D Node Universe Canvas */}
          <div className="relative h-[380px] w-full sm:h-[450px] lg:h-[520px] rounded-xl border border-[var(--border-world)] bg-[#0a1835]/40 backdrop-blur-sm p-2">
            <div className="absolute left-4 top-4 z-10 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-world)]">
              {ui.skills.canvasHint}
            </div>
            <CanvasWrapper>
              <SkillScene />
            </CanvasWrapper>
          </div>

          {/* Right: Technical Blueprint Specs */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-world)] sm:text-4xl">
                {ui.skills.heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-world)]/75">
                {ui.skills.subtitle}
              </p>
            </div>

            {/* Grouped Technical Spec Lists */}
            <div className="space-y-6 border-t border-[var(--border-world)] pt-6">
              {groups.map(({ id, label }) => {
                const items = skillNodes.filter((s) => s.group === id);
                return (
                  <div key={id} className="grid gap-1 sm:grid-cols-[160px_1fr] text-xs font-mono">
                    <span className="text-[var(--accent-world)] font-semibold">{label}</span>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[var(--text-world)] font-sans">
                      {items.map((item, idx) => (
                        <span key={item.name} className="flex items-center gap-2">
                          <span className="hover:text-[var(--accent-world)] transition-colors cursor-default">
                            {item.name}
                          </span>
                          {idx < items.length - 1 && (
                            <span className="text-[var(--text-world)]/30 font-mono">/</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
