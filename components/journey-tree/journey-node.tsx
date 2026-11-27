"use client";

import { motion } from "motion/react";
import { BookOpen, School, Code2, GraduationCap, Laptop, Sparkles } from "lucide-react";
import type { JourneyItem } from "@/data/site";

interface JourneyNodeProps {
  item: JourneyItem;
  isActive?: boolean;
}

function getNodeIcon(type: JourneyItem["type"], id: string) {
  if (id.includes("sd")) return <BookOpen className="h-3.5 w-3.5" />;
  if (id.includes("smp")) return <School className="h-3.5 w-3.5" />;
  if (id.includes("sma")) return <Code2 className="h-3.5 w-3.5" />;
  if (id.includes("itenas")) return <GraduationCap className="h-3.5 w-3.5" />;
  if (id.includes("fullstack")) return <Laptop className="h-3.5 w-3.5" />;

  switch (type) {
    case "education":
      return <GraduationCap className="h-3.5 w-3.5" />;
    case "project":
      return <Code2 className="h-3.5 w-3.5" />;
    case "learning":
      return <BookOpen className="h-3.5 w-3.5" />;
    case "experience":
    default:
      return <Laptop className="h-3.5 w-3.5" />;
  }
}

export function JourneyNode({ item, isActive }: JourneyNodeProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Pulse Glow Ring */}
      <motion.div
        animate={{
          scale: isActive ? [1, 1.4, 1] : 1,
          opacity: isActive ? [0.4, 0.9, 0.4] : 0.2,
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-9 w-9 rounded-full bg-emerald-400/20 blur-[2px]"
      />

      {/* Main Node Circle */}
      <motion.div
        whileHover={{ scale: 1.25 }}
        className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all duration-300 ${
          item.isCurrent
            ? "border-emerald-300 bg-emerald-500 text-zinc-950 shadow-[0_0_16px_rgba(52,211,153,0.7)]"
            : isActive
            ? "border-emerald-400 bg-zinc-950 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.4)]"
            : "border-emerald-900/60 bg-zinc-950 text-emerald-400/70 hover:border-emerald-400 hover:text-emerald-300"
        }`}
      >
        {getNodeIcon(item.type, item.id)}
      </motion.div>
    </div>
  );
}
