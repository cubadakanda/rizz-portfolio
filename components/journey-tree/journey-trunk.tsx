"use client";

import { motion, type MotionValue } from "motion/react";

interface JourneyTrunkProps {
  scaleY: MotionValue<number>;
  className?: string;
}

export function JourneyTrunk({ scaleY, className = "" }: JourneyTrunkProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-12 bottom-12 w-[3px] ${className}`}
    >
      {/* Background Trunk Guide Track */}
      <div className="absolute inset-0 w-full rounded-full bg-emerald-950/40" />

      {/* Dynamic Growing Trunk with Emerald/Cyan Glow Gradient */}
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 w-full origin-top rounded-full bg-gradient-to-b from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]"
      />

      {/* Light Energy Point at the Tip of the Growing Trunk */}
      <motion.div
        style={{ scaleY }}
        className="absolute top-0 left-1/2 h-full w-0 origin-top"
      >
        <span className="absolute bottom-0 -left-1.5 h-3.5 w-3.5 rounded-full bg-white shadow-[0_0_12px_#ffffff] animate-ping opacity-75" />
        <span className="absolute bottom-0 -left-1 h-2.5 w-2.5 rounded-full bg-emerald-200 shadow-[0_0_10px_#34d399]" />
      </motion.div>
    </div>
  );
}
