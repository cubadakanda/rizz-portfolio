"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData } from "@/data/site";

export function AboutSection() {
  const { lang } = useLanguage();
  const { site, ui } = getSiteData(lang);

  return (
    <section
      id="about"
      className="relative isolate min-h-screen flex items-center px-6 py-28 md:py-36 md:px-8 border-t border-[var(--border-world)] transition-colors duration-500"
    >
      <div className="mx-auto max-w-5xl w-full">
        {/* World Header */}
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--text-world)]/60 mb-12">
          <span>02 — EDITORIAL WORLD</span>
          <span>/</span>
          <span>{ui.about.headerRight}</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] items-start">
          {/* Main Editorial Narrative */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-2xl font-serif sm:text-3xl md:text-4xl leading-relaxed text-[var(--text-world)] font-normal"
            >
              {site.about.intro}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="mt-8 text-base leading-relaxed text-[var(--text-world)]/80 sm:text-lg max-w-2xl font-sans"
            >
              {site.about.details}
            </motion.p>
          </div>

          {/* Sidebar Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="border-t border-[var(--border-world)] pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0 font-mono text-xs space-y-6 text-[var(--text-world)]/80"
          >
            <div>
              <span className="text-[var(--accent-world)] uppercase tracking-wider block font-semibold">
                {ui.about.education}
              </span>
              <p className="mt-1 font-sans text-sm font-medium text-[var(--text-world)]">
                {site.university}
              </p>
              <p className="text-xs text-[var(--text-world)]/60">{ui.about.degree}</p>
            </div>

            <div>
              <span className="text-[var(--accent-world)] uppercase tracking-wider block font-semibold">
                {ui.about.location}
              </span>
              <p className="mt-1 font-sans text-sm text-[var(--text-world)]">
                {site.location}
              </p>
            </div>

            <div>
              <span className="text-[var(--accent-world)] uppercase tracking-wider block font-semibold">
                {ui.about.pillars}
              </span>
              <p className="mt-1 font-sans text-xs leading-relaxed text-[var(--text-world)]/75">
                {ui.about.pillarItems[0]}<br />
                {ui.about.pillarItems[1]}<br />
                {ui.about.pillarItems[2]}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
