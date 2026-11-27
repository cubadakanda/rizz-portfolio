"use client";

import { JourneyTree } from "@/components/journey-tree/journey-tree";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative isolate min-h-screen border-t border-[var(--border-world)] transition-colors duration-500 overflow-hidden"
    >
      <JourneyTree />
    </section>
  );
}
