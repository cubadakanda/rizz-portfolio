"use client";

import { Reveal } from "@/components/reveal";
import { skillsGrouped } from "@/data/site";

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 md:px-8 border-t border-zinc-800">
      <div className="grid gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] items-start">
        {/* Left: Section Label */}
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            03 — SKILLS & STACK
          </div>
        </Reveal>

        {/* Right: Plain Text Grouped Resume List */}
        <div className="space-y-10">
          <Reveal delay={0.08}>
            <h2 className="text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl max-w-xl">
              Technologies & engineering tooling.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Languages, frameworks, and database systems I use regularly for development.
            </p>
          </Reveal>

          {/* Grouped Editorial Skills List */}
          <div className="space-y-6 pt-2">
            {skillsGrouped.map((group, idx) => (
              <Reveal key={group.category} delay={0.1 + idx * 0.05}>
                <div className="grid gap-2 sm:grid-cols-[160px_1fr] border-t border-zinc-800/80 pt-4 items-baseline">
                  <span className="font-mono text-xs font-semibold text-zinc-400">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-300 font-sans sm:text-sm">
                    {group.items.map((item, itemIdx) => (
                      <span key={item} className="flex items-center gap-3">
                        <span>{item}</span>
                        {itemIdx < group.items.length - 1 && (
                          <span className="text-zinc-600 font-mono">/</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
