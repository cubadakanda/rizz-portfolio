"use client";

import { Reveal } from "@/components/reveal";
import { timeline, type TimelineItem } from "@/data/site";

export function Timeline() {
  return (
    <section id="experience" className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 md:px-8 border-t border-zinc-800">
      <div className="grid gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] items-start">
        {/* Left: Section Label */}
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            04 — EXPERIENCE
          </div>
        </Reveal>

        {/* Right: Clean Changelog List */}
        <div className="space-y-12">
          <Reveal delay={0.08}>
            <h2 className="text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
              Education & development journey.
            </h2>
          </Reveal>

          <div className="space-y-10">
            {timeline.map((item: TimelineItem, idx) => (
              <Reveal key={item.id} delay={0.1 + idx * 0.08}>
                <div className="border-t border-zinc-800/80 pt-6">
                  {/* Period & Role */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-base font-semibold text-zinc-100 sm:text-lg">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500">
                      {item.year}
                    </span>
                  </div>

                  {/* Organization & Location */}
                  <div className="mt-1 font-mono text-xs text-zinc-400">
                    <span>{item.organization}</span>
                    <span className="text-zinc-600"> — </span>
                    <span className="text-zinc-500">{item.location}</span>
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>

                  {/* Highlights */}
                  {item.highlights && item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5 font-mono text-xs text-zinc-400 border-l border-zinc-800 pl-3">
                      {item.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="leading-relaxed">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
