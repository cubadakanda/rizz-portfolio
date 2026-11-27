"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { LanguageToggle, useLanguage } from "@/components/i18n/language-provider";
import { getSiteData } from "@/data/site";
import { ProjectPreviewMockup } from "@/components/project-card";

/** Client renderer for project case study supporting reactive ID/EN language switching. */
export function ProjectDetailView({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const { projects, ui } = getSiteData(lang);

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[currentIndex >= 0 ? currentIndex : 0];
  const nextProject = projects[((currentIndex >= 0 ? currentIndex : 0) + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#0a0a0c] text-zinc-100 selection:bg-zinc-800 selection:text-white">
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#0a0a0c]/90 backdrop-blur-md py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 md:px-8">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{ui.caseStudy.backToWork}</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono text-xs text-zinc-500">
              {project.number} / {project.category}
            </span>
            <LanguageToggle className="[--accent-world:#60a5fa] [--text-world:#f4f4f5] [--border-world:rgba(255,255,255,0.16)]" />
          </div>
        </div>
      </header>

      {/* Case Study Content */}
      <article className="mx-auto max-w-4xl px-6 py-16 md:py-24 md:px-8 space-y-16">
        {/* Project Hero Header */}
        <div>
          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 mb-3">
            <span>{ui.caseStudy.projectLabel} {project.number}</span>
            <span>—</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.08]">
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
            {project.subtitle}
          </p>

          {/* Tech Stack Pills */}
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs text-zinc-400">
            {project.technologies.map((t) => (
              <span key={t} className="rounded bg-zinc-900 px-2.5 py-1 border border-zinc-800">
                {t}
              </span>
            ))}
          </div>

          {/* Action CTAs */}
          {(project.github || project.live) && (
            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs font-medium pt-6 border-t border-zinc-800">
              {project.github && (
                <a
                  href={project.github}
                  target={project.github.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-zinc-100 px-4 py-2.5 text-zinc-950 font-semibold transition hover:bg-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>{ui.caseStudy.viewRepo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target={project.live.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-zinc-200 transition hover:bg-zinc-800 hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{ui.caseStudy.liveDemo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Visual Preview Banner */}
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/60 shadow-2xl p-2 sm:p-4">
          <ProjectPreviewMockup project={project} />
        </div>

        {/* Deep Breakdown Sections */}
        <div className="space-y-12 border-t border-zinc-800 pt-12">
          <section className="grid gap-4 sm:grid-cols-[180px_1fr]">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.overview}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.overview}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-[180px_1fr] border-t border-zinc-800/80 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.problem}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.problem}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-[180px_1fr] border-t border-zinc-800/80 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.process}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.process}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-[180px_1fr] border-t border-zinc-800/80 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.architecture}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.architecture}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-[180px_1fr] border-t border-zinc-800/80 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.challenges}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.challenges}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-[180px_1fr] border-t border-zinc-800/80 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.results}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.result}
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-[180px_1fr] border-t border-zinc-800/80 pt-8">
            <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 font-semibold">
              {ui.caseStudy.lessons}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {project.caseStudy.lessonsLearned}
            </p>
          </section>
        </div>

        {/* Next Project Footer Card */}
        <div className="border-t border-zinc-800 pt-12">
          <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider block mb-3">
            {ui.caseStudy.nextCaseStudy}
          </span>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group block rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8 hover:border-zinc-700 transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs text-zinc-500">{nextProject.number} / {nextProject.year}</span>
                <h3 className="text-xl font-bold text-white group-hover:text-zinc-200 transition mt-1 sm:text-2xl">
                  {nextProject.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-xl">
                  {nextProject.shortDescription}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-zinc-400 group-hover:text-white transition group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </article>
    </main>
  );
}
