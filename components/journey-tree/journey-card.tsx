"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData, type JourneyItem } from "@/data/site";

interface JourneyCardProps {
  item: JourneyItem;
  className?: string;
}

export function JourneyCard({ item, className = "" }: JourneyCardProps) {
  const isLeft = item.side === "left";
  const { lang } = useLanguage();
  const { ui } = getSiteData(lang);

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: isLeft ? -35 : 35,
        y: 16,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className={`group relative rounded-2xl border transition-all duration-300 ${
        item.isCurrent
          ? "border-emerald-400/40 bg-[#0e1a14]/90 shadow-[0_8px_32px_rgba(52,211,153,0.12)] hover:border-emerald-300/60"
          : "border-emerald-900/30 bg-[#0c1510]/80 shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:border-emerald-500/40 hover:bg-[#101d16]"
      } p-6 sm:p-7 backdrop-blur-md ${className}`}
    >
      {/* Header: Stage Tag & Year */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-emerald-950/80">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300 border border-emerald-400/20">
            {item.stageTitle}
          </span>
          {item.isCurrent && (
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] font-semibold text-emerald-200 uppercase tracking-wider animate-pulse">
              {ui.experience.currentStateBadge}
            </span>
          )}
        </div>

        <span className="font-mono text-xs font-semibold text-emerald-400">
          {item.year}
        </span>
      </div>

      {/* Role & Organization */}
      <div className="mt-4">
        <h3 className="text-xl font-bold tracking-tight text-[#E8F2EC] group-hover:text-white transition-colors sm:text-2xl">
          {item.title}
        </h3>
        {item.organization && (
          <div className="mt-1 font-mono text-xs text-emerald-300/80">
            <span>{item.organization}</span>
            {item.location && (
              <>
                <span className="text-emerald-800 mx-1.5">•</span>
                <span className="text-[#E8F2EC]/50">{item.location}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Narrative Description */}
      <p className="mt-3 text-sm leading-relaxed text-[#E8F2EC]/80 sm:text-base">
        {item.description}
      </p>

      {/* Key Focus & Highlights */}
      {item.highlights && item.highlights.length > 0 && (
        <div className="mt-5 pt-3.5 border-t border-emerald-950/60">
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/90 block mb-2 font-semibold">
            {ui.experience.highlightsLabel}
          </span>
          <ul className="space-y-1.5 font-sans text-xs text-[#E8F2EC]/70">
            {item.highlights.map((h, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}
