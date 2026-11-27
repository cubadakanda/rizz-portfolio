"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { site } from "@/data/site";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28 md:py-36 md:px-8 border-t border-zinc-800">
      <div className="grid gap-10 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] items-start">
        {/* Left: Section Label */}
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-500">
            06 — CONTACT
          </div>
        </Reveal>

        {/* Right: Final Editorial Statement */}
        <div className="space-y-8">
          <Reveal delay={0.08}>
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.08]">
              LET'S TALK.
            </h2>
            <p className="mt-4 text-base text-zinc-400 sm:text-lg max-w-xl">
              Have a project, internship opportunity, or interesting software idea in mind? Reach out directly.
            </p>
          </Reveal>

          {/* Email & Actions */}
          <Reveal delay={0.16}>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded bg-zinc-100 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-white"
              >
                <span>{site.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-900/60 px-3.5 py-2.5 text-xs font-medium text-zinc-300 hover:border-zinc-700 hover:text-white transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-500" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-4 pl-2 text-xs font-medium">
                <a
                  href={site.github}
                  target={site.github.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>

                <a
                  href={site.linkedin}
                  target={site.linkedin.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
