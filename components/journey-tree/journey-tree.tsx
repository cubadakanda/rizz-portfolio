"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData, type JourneyItem } from "@/data/site";
import { JourneyTrunk } from "./journey-trunk";
import { JourneyBranch } from "./journey-branch";
import { JourneyNode } from "./journey-node";
import { JourneyCard } from "./journey-card";
import { JourneyProgress } from "./journey-progress";
import { JourneyParticles } from "./journey-particles";

export function JourneyTree() {
  const containerRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const { lang } = useLanguage();
  const { journeyMilestones, ui } = getSiteData(lang);

  // Smooth trunk growth bound to scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 90%"],
  });

  const trunkScaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Track active milestone based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.45;

      milestoneRefs.current.forEach((el, idx) => {
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const height = el.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height + 100) {
          setActiveIndex(idx);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectMilestone = (idx: number) => {
    const el = milestoneRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative mx-auto max-w-6xl w-full px-4 sm:px-6 md:px-8 py-20"
    >
      {/* Background Energy Particles */}
      <JourneyParticles />

      {/* Section Header */}
      <div className="relative z-10 mb-16 text-center md:text-left">
        <div className="flex items-center justify-center md:justify-start gap-3 font-mono text-xs uppercase tracking-widest text-emerald-400 mb-4">
          <span>05 — DIGITAL GROWTH TREE</span>
          <span>/</span>
          <span>{ui.experience.headerRight}</span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-[#E8F2EC] sm:text-5xl md:text-6xl leading-[1.1]">
          {ui.experience.heading}
        </h2>
        <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E8F2EC]/75">
          {ui.experience.subtitle}
        </p>
      </div>

      {/* Live Active Year & Step Jumper Bar */}
      <JourneyProgress
        milestones={journeyMilestones}
        activeIndex={activeIndex}
        onSelectMilestone={handleSelectMilestone}
      />

      {/* Main Tree Container */}
      <div className="relative mt-12 pb-24">
        {/* Desktop Central Growing Trunk */}
        <JourneyTrunk
          scaleY={trunkScaleY}
          className="left-1/2 -translate-x-1/2 hidden md:block"
        />

        {/* Mobile Left-Aligned Growing Trunk */}
        <JourneyTrunk
          scaleY={trunkScaleY}
          className="left-6 -translate-x-1/2 md:hidden"
        />

        {/* Milestone Nodes & Branches */}
        <div className="space-y-16 sm:space-y-24">
          {journeyMilestones.map((item: JourneyItem, idx: number) => {
            const isLeft = item.side === "left";
            const isActive = activeIndex === idx;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  milestoneRefs.current[idx] = el;
                }}
                className="relative"
              >
                {/* Desktop Alternating 3-Column Grid: [Left Card] - [Center Trunk & Node] - [Right Card] */}
                <div className="hidden md:grid md:grid-cols-[1fr_80px_1fr] md:items-center">
                  {/* Left Column */}
                  <div className="flex justify-end items-center">
                    {isLeft ? (
                      <div className="flex items-center w-full max-w-lg">
                        <JourneyCard item={item} className="w-full" />
                        <JourneyBranch side="left" className="shrink-0 -mr-4 z-20" />
                      </div>
                    ) : (
                      <div className="w-full" />
                    )}
                  </div>

                  {/* Center Column: Tree Node on Trunk */}
                  <div className="relative z-20 flex justify-center">
                    <JourneyNode item={item} isActive={isActive} />
                  </div>

                  {/* Right Column */}
                  <div className="flex justify-start items-center">
                    {!isLeft ? (
                      <div className="flex items-center w-full max-w-lg">
                        <JourneyBranch side="right" className="shrink-0 -ml-4 z-20" />
                        <JourneyCard item={item} className="w-full" />
                      </div>
                    ) : (
                      <div className="w-full" />
                    )}
                  </div>
                </div>

                {/* Mobile Single-Column Layout (Trunk on Left, Cards on Right) */}
                <div className="relative pl-14 md:hidden">
                  <div className="absolute left-[10px] top-6 z-20">
                    <JourneyNode item={item} isActive={isActive} />
                  </div>
                  <JourneyCard item={item} className="w-full" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tree Completion Footer Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/40 px-5 py-2 font-mono text-xs text-emerald-300 backdrop-blur-md shadow-[0_0_16px_rgba(52,211,153,0.15)]">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Pohon Terus Bertumbuh — Menuju Fase Rekayasa Perangkat Lunak Berikutnya</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
