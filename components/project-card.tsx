"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import type { Project } from "@/data/site";

interface ProjectCardProps {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}

export function ProjectPreviewMockup({ project }: { project: Project }) {
  if (project.id === "ptdi-assessment-portal") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] p-4 sm:p-5">
        <div className="flex h-full flex-col justify-between rounded border border-zinc-800/80 bg-[#121217] p-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] text-zinc-300">assessment.indonesian-aerospace.internal</span>
            </div>
            <span className="font-mono text-[10px] text-zinc-500">Laravel 12 • Livewire</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-2">
            <div className="rounded border border-zinc-800/60 bg-zinc-900/50 p-2">
              <span className="font-mono text-[9px] text-zinc-500 block">SECURITY GATE</span>
              <span className="text-xs font-medium text-emerald-400">RBAC + reCAPTCHA</span>
            </div>
            <div className="rounded border border-zinc-800/60 bg-zinc-900/50 p-2">
              <span className="font-mono text-[9px] text-zinc-500 block">BULK IMPORT</span>
              <span className="text-xs font-medium text-zinc-200">OpenSpout XLSX</span>
            </div>
            <div className="rounded border border-zinc-800/60 bg-zinc-900/50 p-2">
              <span className="font-mono text-[9px] text-zinc-500 block">PIPELINE</span>
              <span className="text-xs font-medium text-zinc-200">GitLab CI/CD ✔</span>
            </div>
          </div>

          <div className="space-y-1.5 overflow-hidden">
            {[
              { code: "MOD-01", name: "Corporate Web Portal & CMS", tag: "UAT Passed" },
              { code: "MOD-02", name: "Automated Participant & Job Title Sync", tag: "Active" },
              { code: "MOD-03", name: "Assessment Exam Timer & Scoring", tag: "Production" },
            ].map((m) => (
              <div key={m.code} className="flex items-center justify-between rounded bg-zinc-900/40 px-2.5 py-1.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-zinc-400">{m.code}</span>
                  <span className="text-zinc-300 truncate max-w-[200px]">{m.name}</span>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">{m.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "vapt-security-remediation") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] p-4 sm:p-5">
        <div className="flex h-full flex-col justify-between rounded border border-zinc-800/80 bg-[#121217] p-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="font-mono text-[11px] text-zinc-300">CSIRT VAPT Hardening — PPID & Web PTDI</span>
            <span className="font-mono text-[10px] text-emerald-400">10/10 Patched</span>
          </div>

          <div className="my-auto rounded border border-zinc-800/60 bg-black/50 p-3 font-mono text-[11px] text-zinc-300 space-y-1 overflow-hidden">
            <div><span className="text-emerald-400">[PASS]</span> PPID-04.1..06 XSS & HTML Allowlist Sanitizer</div>
            <div><span className="text-emerald-400">[PASS]</span> PPID-04.7 Excel/CSV Formula Injection Guard</div>
            <div><span className="text-emerald-400">[PASS]</span> WEB-04.8 CMS Login RateLimiter (5 req/min)</div>
            <div><span className="text-emerald-400">[PASS]</span> WEB-04.2 Fail2ban AUTH_FAIL / AUTH_LOCKOUT Logs</div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "esp32-mqtt-iot") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] p-3 sm:p-4">
        <div className="grid h-full grid-cols-[1.2fr_0.8fr] gap-3">
          <div className="flex h-full flex-col justify-between rounded border border-zinc-800/80 bg-[#121217] p-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="font-mono text-[10px] text-zinc-300 truncate">mqtt://esp32-iot</span>
              </div>
              <span className="font-mono text-[9px] text-cyan-400">ESP32 • Flutter</span>
            </div>

            <div className="grid grid-cols-2 gap-1.5 my-1.5">
              <div className="rounded border border-zinc-800/60 bg-zinc-900/50 p-1.5">
                <span className="font-mono text-[8px] text-zinc-500 block">AQUAMATE IOT</span>
                <span className="text-[11px] font-medium text-cyan-300">Auto Feed & UV</span>
              </div>
              <div className="rounded border border-zinc-800/60 bg-zinc-900/50 p-1.5">
                <span className="font-mono text-[8px] text-zinc-500 block">WEATHER MQTT</span>
                <span className="text-[11px] font-medium text-emerald-400">26.4°C • 68%</span>
              </div>
            </div>

            <div className="rounded border border-zinc-800/60 bg-black/40 px-2 py-1.5 font-mono text-[9px] text-zinc-300 truncate">
              <span className="text-cyan-400">[MQTT]</span> Web + Flutter Mobile Sync ✔
            </div>
          </div>

          <div className="relative h-full overflow-hidden rounded border border-zinc-800/80 bg-zinc-900">
            <img
              src="/images/aquamate-iot.jpg"
              alt="AquaMate IoT System Poster"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "genecare-aes256") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] p-4 sm:p-5">
        <div className="flex h-full flex-col justify-between rounded border border-zinc-800/80 bg-[#121217] p-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="font-mono text-[11px] text-zinc-300">GeneCare Vault — Python Flask + SQLite</span>
            <span className="font-mono text-[10px] text-emerald-400">AES-256 Encrypted</span>
          </div>

          <div className="my-auto rounded border border-zinc-800/60 bg-black/50 p-3 font-mono text-[11px] text-zinc-300 space-y-1 overflow-hidden">
            <div><span className="text-emerald-400">[LOCK]</span> Patient PII: <span className="text-zinc-400">0x9f4a...c8e2 (AES-256)</span></div>
            <div><span className="text-emerald-400">[LOCK]</span> DNA Sequence: <span className="text-zinc-400">ATCG... [Cipher Verified]</span></div>
            <div><span className="text-cyan-400">[FUNC]</span> Safe Export & Integrity Check: <span className="text-emerald-400">READY</span></div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "orizzdev-hub") {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] p-4 sm:p-5">
        <div className="flex h-full flex-col justify-between rounded border border-zinc-800/80 bg-[#121217] p-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <span className="font-mono text-[11px] text-zinc-300">github.com/cubadakanda/orizzdev-hub</span>
            <span className="font-mono text-[10px] text-cyan-400">Next.js • TypeScript</span>
          </div>

          <div className="my-auto rounded border border-zinc-800/60 bg-black/40 p-3 font-mono text-xs text-zinc-300 leading-relaxed overflow-hidden">
            <span className="text-zinc-500">&#123;</span>
            {"\n  "}<span className="text-zinc-400">"workspace"</span>: <span className="text-cyan-300">"Orizzdev Hub"</span>,
            {"\n  "}<span className="text-zinc-400">"stack"</span>: [<span className="text-zinc-200">"Next.js"</span>, <span className="text-zinc-200">"TypeScript"</span>, <span className="text-zinc-200">"Tailwind"</span>],
            {"\n  "}<span className="text-zinc-400">"typeSafe"</span>: <span className="text-emerald-400">true</span>,
            {"\n  "}<span className="text-zinc-400">"deployTarget"</span>: <span className="text-zinc-200">"Vercel Edge"</span>
            {"\n"}<span className="text-zinc-500">&#125;</span>
          </div>
        </div>
      </div>
    );
  }

  // Fallback for Dynamic Island / Smart Trash IoT / others
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#0e0e12] p-4 sm:p-5">
      <div className="flex h-full flex-col justify-between rounded border border-zinc-800/80 bg-[#121217] p-3 sm:p-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
          <span className="font-mono text-[11px] text-zinc-400">{project.slug}</span>
          <span className="font-mono text-[10px] text-emerald-400">{project.year} • {project.category}</span>
        </div>

        <div className="my-auto rounded border border-zinc-800/60 bg-black/40 p-3 font-mono text-xs text-zinc-300 leading-relaxed overflow-hidden">
          <span className="text-zinc-500">&#123;</span>
          {"\n  "}<span className="text-zinc-400">"project"</span>: <span className="text-zinc-200">"{project.title}"</span>,
          {"\n  "}<span className="text-zinc-400">"stack"</span>: <span className="text-cyan-300">{JSON.stringify(project.technologies.slice(0, 3))}</span>,
          {"\n  "}<span className="text-zinc-400">"focus"</span>: <span className="text-emerald-400">"{project.technicalFocus.slice(0, 48)}..."</span>
          {"\n"}<span className="text-zinc-500">&#125;</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project, onOpenCaseStudy }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group border-t border-zinc-800/90 pt-10 pb-12 first:border-t-0 first:pt-0"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 items-start">
        {/* Project Preview */}
        <div className="overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-[1.01]">
          <ProjectPreviewMockup project={project} />
        </div>

        {/* Project Details */}
        <div className="flex flex-col justify-between h-full">
          <div>
            {/* Header: Number & Category */}
            <div className="flex items-center gap-2.5 font-mono text-xs text-zinc-500">
              <span>{project.number}</span>
              <span>/</span>
              <span>{project.year}</span>
              <span>—</span>
              <span className="text-zinc-400">{project.category}</span>
            </div>

            {/* Title */}
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100 group-hover:text-white transition-colors">
              {project.title}
            </h3>

            {/* Description */}
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {project.shortDescription}
            </p>

            {/* Technical Focus Note */}
            <div className="mt-4 border-l border-zinc-800 pl-3">
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block">
                Technical Focus
              </span>
              <p className="text-xs text-zinc-400 mt-0.5">
                {project.technicalFocus}
              </p>
            </div>

            {/* Technologies */}
            <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-zinc-400">
              {project.technologies.map((tech, idx) => (
                <span key={tech} className="flex items-center gap-2">
                  <span>{tech}</span>
                  {idx < project.technologies.length - 1 && <span className="text-zinc-700">•</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-5 text-xs font-medium pt-4 border-t border-zinc-800/60">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="inline-flex items-center gap-1.5 text-zinc-100 hover:text-white transition"
            >
              <span>Read Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            {project.github && (
              <a
                href={project.github}
                target={project.github.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-200 transition"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target={project.live.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-200 transition"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
