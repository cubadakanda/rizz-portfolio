"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import type { Project } from "@/data/site";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: 0.98, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-800 bg-[#0e0e12]/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span>{project.number}</span>
                <span>/</span>
                <span>CASE STUDY</span>
                <span>—</span>
                <span className="text-zinc-500">{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-7 w-7 items-center justify-center rounded text-zinc-400 hover:text-white transition"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-8 md:px-8 space-y-8">
              {/* Title & Overview */}
              <div>
                <h2 id="modal-title" className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm text-zinc-400 font-mono">
                  {project.category}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {project.shortDescription}
                </p>

                {/* Tech Pills */}
                <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-zinc-400">
                  {project.technologies.map((tech, idx) => (
                    <span key={tech} className="flex items-center gap-2">
                      <span>{tech}</span>
                      {idx < project.technologies.length - 1 && <span className="text-zinc-700">•</span>}
                    </span>
                  ))}
                </div>
              </div>

              {/* Case Study Sections */}
              <div className="space-y-6 border-t border-zinc-800/80 pt-6">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    01 — PROBLEM
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    02 — ENGINEERING PROCESS
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.process}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    03 — ARCHITECTURE & DESIGN
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    04 — CHALLENGES & RESOLUTIONS
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.challenges}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    05 — RESULTS
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.result}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                    06 — KEY LEARNINGS
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {project.caseStudy.lessonsLearned}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 bg-[#0e0e12]/95 px-6 py-3.5 backdrop-blur-sm">
              <div className="flex items-center gap-4 text-xs">
                {project.github && (
                  <a
                    href={project.github}
                    target={project.github.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-zinc-300 hover:text-white transition"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target={project.live.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-zinc-300 hover:text-white transition"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-zinc-500 hover:text-zinc-300 transition"
              >
                Close (Esc)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
