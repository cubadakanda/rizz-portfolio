"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { CaseStudyModal } from "@/components/case-study-modal";
import { Reveal } from "@/components/reveal";
import { projects, type Project } from "@/data/site";

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section id="work" className="relative mx-auto max-w-5xl px-6 py-24 md:py-32 md:px-8 border-t border-zinc-800">
        {/* Section Header */}
        <div className="grid gap-6 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] items-start mb-16">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              02 — SELECTED WORK
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="max-w-2xl">
              <h2 className="text-2xl font-medium tracking-tight text-zinc-100 sm:text-3xl">
                Featured software & web projects.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                A selection of full-stack web applications, campus utilities, and developer experiments.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Project List */}
        <div className="space-y-16">
          {projects.map((project) => (
            <Reveal key={project.id} delay={0.1}>
              <ProjectCard
                project={project}
                onOpenCaseStudy={(proj) => setSelectedProject(proj)}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Case Study Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
