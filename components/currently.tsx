"use client";

import { Reveal } from "@/components/reveal";
import { currentlyData, type CurrentlyItem } from "@/data/site";

export function Currently() {
  return (
    <section id="currently" className="relative mx-auto max-w-5xl px-6 py-20 md:py-24 md:px-8 border-t border-zinc-800">
      <div className="grid gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] items-start">
        {/* Left: Section Label */}
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            05 — CURRENTLY
          </div>
        </Reveal>

        {/* Right: Clean 3-Column Focus List */}
        <div className="grid gap-6 sm:grid-cols-3">
          {currentlyData.map((item: CurrentlyItem, idx) => (
            <Reveal key={item.title} delay={0.08 + idx * 0.06}>
              <div className="border-t border-zinc-800/80 pt-4">
                <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
                  {item.title}
                </span>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {item.description}
                </p>
                {item.tags && (
                  <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-zinc-500">
                    {item.tags.map((t) => (
                      <span key={t} className="rounded bg-zinc-900 px-1.5 py-0.5 border border-zinc-800/80">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
