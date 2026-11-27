"use client";

import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-zinc-800 bg-[#0a0a0c] py-12">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center md:px-8">
        {/* Brand */}
        <div className="font-mono text-xs text-zinc-500">
          <span className="text-zinc-300 font-semibold">{site.name}</span>
          <span> — Informatics Student, ITENAS Bandung</span>
        </div>

        {/* Social Links & Copyright */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500 font-mono">
          <a
            href={site.github}
            target={site.github.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition"
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href={site.linkedin}
            target={site.linkedin.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition"
          >
            LinkedIn
          </a>
          <span>•</span>
          <a
            href={`mailto:${site.email}`}
            className="hover:text-zinc-300 transition"
          >
            Email
          </a>
          <span className="hidden sm:inline-block">•</span>
          <span className="text-zinc-600">© {new Date().getFullYear()} {site.name}</span>
        </div>
      </div>
    </footer>
  );
}
