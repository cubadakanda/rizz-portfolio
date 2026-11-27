"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-5xl px-6 pt-36 pb-20 md:pt-44 md:pb-28 md:px-8"
    >
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16 items-start">
        {/* Left: Main Typography */}
        <div>
          {/* Identity Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col gap-1 font-mono text-xs uppercase tracking-wider text-zinc-500"
          >
            <span className="text-zinc-400 font-semibold">{site.name.toUpperCase()}</span>
            <span>INFORMATICS STUDENT — ITENAS BANDUNG</span>
          </motion.div>

          {/* Core Statement */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
            className="mt-6 text-3xl font-medium tracking-tight text-zinc-100 sm:text-4xl md:text-5xl md:leading-[1.18] max-w-2xl"
          >
            Building software and digital products with a focus on thoughtful engineering, clean architecture, and useful experiences.
          </motion.h1>

          {/* Action Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center gap-5 text-sm"
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-white"
            >
              <span>View Selected Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>

            <a
              href={site.github}
              target={site.github.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={site.linkedin}
              target={site.linkedin.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        </div>

        {/* Right: Clean Editorial Metadata Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
          className="border-t border-zinc-800 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0"
        >
          <div className="space-y-6 font-mono text-xs">
            <div>
              <span className="text-zinc-500 uppercase tracking-wider block">CURRENT FOCUS</span>
              <p className="mt-1 text-zinc-300 font-sans text-xs sm:text-sm">
                Full-Stack Web Development, Relational Databases & System Architecture
              </p>
            </div>

            <div>
              <span className="text-zinc-500 uppercase tracking-wider block">EDUCATION</span>
              <p className="mt-1 text-zinc-300 font-sans text-xs sm:text-sm">
                Institut Teknologi Nasional Bandung (ITENAS)
              </p>
              <p className="text-zinc-500 text-xs">Bachelor of Informatics (2023 — Present)</p>
            </div>

            <div>
              <span className="text-zinc-500 uppercase tracking-wider block">LOCATION</span>
              <p className="mt-1 text-zinc-300 font-sans text-xs sm:text-sm">
                Bandung, West Java, Indonesia
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
