"use client";

import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 md:px-8 border-t border-zinc-800">
      <div className="grid gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] items-start">
        {/* Left: Section Label */}
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            01 — ABOUT
          </div>
        </Reveal>

        {/* Right: Narrative & Quiet Metadata */}
        <div className="space-y-8">
          <Reveal delay={0.08}>
            <p className="text-xl font-normal leading-relaxed text-zinc-200 sm:text-2xl sm:leading-relaxed">
              {site.about.intro}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base sm:leading-relaxed max-w-2xl">
              {site.about.details}
            </p>
          </Reveal>

          {/* Clean Small Metadata Grid */}
          <Reveal delay={0.22}>
            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-zinc-800/80 font-mono text-xs max-w-lg">
              <div>
                <span className="text-zinc-500 uppercase tracking-wider block">LOCATION</span>
                <span className="mt-1 text-zinc-300 block font-sans text-xs sm:text-sm">Bandung, Indonesia</span>
              </div>
              <div>
                <span className="text-zinc-500 uppercase tracking-wider block">FOCUS</span>
                <span className="mt-1 text-zinc-300 block font-sans text-xs sm:text-sm">Full-Stack & Systems</span>
              </div>
              <div>
                <span className="text-zinc-500 uppercase tracking-wider block">INSTITUTION</span>
                <span className="mt-1 text-zinc-300 block font-sans text-xs sm:text-sm">ITENAS Bandung</span>
              </div>
              <div>
                <span className="text-zinc-500 uppercase tracking-wider block">STATUS</span>
                <span className="mt-1 text-zinc-300 block font-sans text-xs sm:text-sm">Undergraduate (2023 — Pres.)</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
