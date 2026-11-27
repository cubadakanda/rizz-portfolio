"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData, type JourneyItem } from "@/data/site";

interface JourneyProgressProps {
  milestones: JourneyItem[];
  activeIndex: number;
  onSelectMilestone?: (index: number) => void;
}

export function JourneyProgress({
  milestones,
  activeIndex,
  onSelectMilestone,
}: JourneyProgressProps) {
  const { lang } = useLanguage();
  const { ui } = getSiteData(lang);
  const currentItem = milestones[activeIndex] || milestones[0];

  return (
    <div className="sticky top-28 z-30 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-900/40 bg-[#08110D]/90 p-4 backdrop-blur-md shadow-lg">
      {/* Live Year Indicator */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
          <Sparkles className="h-5 w-5 animate-pulse" />
        </div>
        <div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400/80 block font-semibold">
            {ui.experience.activeStageLabel}
          </span>
          <div className="flex items-baseline gap-2">
            <motion.span
              key={currentItem.displayYear}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-xl font-bold text-white sm:text-2xl"
            >
              {currentItem.displayYear}
            </motion.span>
            <span className="font-mono text-xs text-emerald-400/60 truncate max-w-[200px]">
              — {currentItem.stageTitle}
            </span>
          </div>
        </div>
      </div>

      {/* Milestone Step Jumper */}
      <div className="flex items-center gap-1.5 font-mono text-xs">
        {milestones.map((m, idx) => {
          const isActive = activeIndex === idx;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onSelectMilestone?.(idx)}
              className={`flex h-8 items-center gap-1.5 rounded-lg px-2.5 transition-all ${
                isActive
                  ? "bg-emerald-400 text-zinc-950 font-bold shadow-[0_0_12px_rgba(52,211,153,0.5)] scale-105"
                  : "bg-[#101D16] text-emerald-400/60 hover:bg-emerald-950/60 hover:text-emerald-300 border border-emerald-900/30"
              }`}
              aria-label={`Jump to stage ${m.displayYear}`}
            >
              <span>0{idx + 1}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
