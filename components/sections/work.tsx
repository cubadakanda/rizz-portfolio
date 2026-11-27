"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData, type Project } from "@/data/site";
import { ProjectPreviewMockup } from "@/components/project-card";

export function WorkSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { lang } = useLanguage();
  const { projects, ui } = getSiteData(lang);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Only apply horizontal scroll pinning on desktop (> 1024px)
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      if (!containerRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const totalWidth = track.scrollWidth - window.innerWidth + 120;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalWidth * 1.5}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative isolate min-h-screen px-6 py-28 md:py-36 md:px-8 border-t border-[var(--border-world)] transition-colors duration-500 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* World Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent-world)]">
            <span>04 — CREATIVE WORLD</span>
            <span>/</span>
            <span>SELECTED WORK</span>
          </div>

          <span className="hidden font-mono text-xs text-[var(--text-world)]/60 lg:inline-block">
            {ui.work.scrollHint}
          </span>
        </div>

        {/* Section Intro */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-world)] sm:text-4xl">
            {ui.work.heading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-world)]/75">
            {ui.work.subtitle}
          </p>
        </div>

        {/* Horizontal Scroll Track Container (Desktop) & Vertical Stack (Mobile) */}
        <div
          ref={trackRef}
          className="flex flex-col gap-16 lg:flex-row lg:gap-12 lg:items-center"
        >
          {projects.map((project: Project) => (
            <div
              key={project.id}
              className="w-full lg:w-[680px] shrink-0 rounded-2xl border border-[var(--border-world)] bg-[#180e0e]/80 p-6 sm:p-8 backdrop-blur-sm shadow-xl"
            >
              {/* Project Topbar */}
              <div className="flex items-center justify-between font-mono text-xs text-[var(--text-world)]/60 pb-4 border-b border-[var(--border-world)]">
                <span className="text-[var(--accent-world)] font-semibold">{project.number}</span>
                <span>{project.year}</span>
                <span>{project.category}</span>
              </div>

              {/* Visual Preview */}
              <div className="mt-6 overflow-hidden rounded-lg">
                <ProjectPreviewMockup project={project} />
              </div>

              {/* Title & Description */}
              <div className="mt-6">
                <h3 className="text-2xl font-bold tracking-tight text-[var(--text-world)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-world)]/80">
                  {project.shortDescription}
                </p>
              </div>

              {/* Technologies */}
              <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs text-[var(--accent-world)]">
                {project.technologies.map((t) => (
                  <span key={t} className="rounded bg-[var(--accent-world)]/10 px-2 py-0.5">
                    {t}
                  </span>
                ))}
              </div>

              {/* Actions & Dedicated Case Study Route Link */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border-world)] text-xs font-medium">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-world)] px-4 py-2 text-white font-semibold shadow-md transition hover:opacity-90"
                >
                  <span>{ui.work.viewCaseStudy}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target={project.github.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-[var(--text-world)]/75 hover:text-white transition flex items-center gap-1"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target={project.live.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-[var(--text-world)]/75 hover:text-white transition flex items-center gap-1"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
