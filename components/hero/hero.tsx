"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { MiniWebOs } from "./mini-web-os";
import { HeroBackground } from "./hero-background";
import { HeroScrollController } from "./hero-scroll-controller";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData } from "@/data/site";

export function HeroSection() {
  const { lang } = useLanguage();
  const { site, ui } = getSiteData(lang);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pt-24 pb-20 md:px-8 md:pt-32"
    >
      {/* 1. Vibrant 3-Layer Electric Blue / Indigo / Violet Background */}
      <HeroBackground />

      {/* 2. GSAP Scroll Choreography Controller */}
      <HeroScrollController />

      {/* 3. Main 2-Column Grid Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        {/* ========================================================
            LEFT COLUMN: Content & Typography
            ======================================================== */}
        <div id="hero-headline-container" className="relative z-10">
          {/* Top Label */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col gap-1 font-mono text-xs uppercase tracking-wider text-cyan-300"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="font-bold tracking-widest text-white">{site.name.toUpperCase()}</span>
            </div>
            <span className="text-cyan-200/80 font-medium">{ui.hero.campusTag}</span>
          </motion.div>

          {/* Large Headline with Highlighted Keywords */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.4rem] leading-[1.12]"
          >
            {ui.hero.line1}{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-200 to-indigo-200 bg-clip-text text-transparent">
              {ui.hero.line2}
            </span>{" "}
            {ui.hero.line3}{" "}
            <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
              {ui.hero.line4}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="mt-6 max-w-xl text-base leading-relaxed text-blue-100/80 sm:text-lg"
          >
            {site.subheadline}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="mt-10 flex flex-wrap items-center gap-4 text-xs font-medium"
          >
            {/* Primary Filled Button */}
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-6 py-3 text-white font-bold shadow-[0_0_20px_rgba(59,130,246,0.5)] transition hover:opacity-95 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{ui.hero.ctaWork}</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            {/* Secondary Transparent Button */}
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-400/30 bg-blue-950/40 px-5 py-3 text-blue-100 transition hover:bg-blue-900/50 hover:text-white backdrop-blur-sm"
            >
              <span>{ui.hero.ctaAbout}</span>
            </a>

            {/* Social & Contact Links */}
            <div className="flex items-center gap-3 pl-1 sm:pl-2">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-200/75 hover:text-white transition flex items-center gap-1"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <span className="text-blue-400/40">•</span>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-200/75 hover:text-white transition flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <span className="text-blue-400/40">•</span>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 hover:text-emerald-200 transition flex items-center gap-1"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
              <span className="text-blue-400/40">•</span>
              <a
                href={site.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 hover:text-cyan-200 transition flex items-center gap-1"
              >
                <span>CV (PDF)</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* ========================================================
            RIGHT COLUMN: Mini Web OS / Developer Desktop
            ======================================================== */}
        <div id="hero-3d-container" className="relative w-full py-2">
          <MiniWebOs />
        </div>
      </div>

      {/* ========================================================
          SCROLL INDICATOR (Bottom Center)
          ======================================================== */}
      <div
        id="hero-scroll-indicator"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden font-mono text-[10px] uppercase tracking-widest text-cyan-300/70 md:flex flex-col items-center gap-2"
      >
        <span>SCROLL TO EXPLORE</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <div className="h-4 w-[1.5px] bg-gradient-to-b from-cyan-400 to-transparent" />
          <ArrowDown className="h-3 w-3 text-cyan-400 -mt-1" />
        </motion.div>
      </div>
    </section>
  );
}
