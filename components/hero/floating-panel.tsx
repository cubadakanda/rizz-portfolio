"use client";

import { motion } from "motion/react";
import { Sparkles, Code2, Layers } from "lucide-react";

interface FloatingPanelProps {
  className?: string;
}

export function FloatingPanels({ className = "" }: FloatingPanelProps) {
  return (
    <div className={`pointer-events-none relative ${className}`}>
      {/* Panel 1: Currently (Top Right) */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="absolute -top-6 right-2 sm:right-6 rounded-xl border border-blue-400/25 bg-[#0e163b]/75 p-3 sm:p-3.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-cyan-300 font-semibold mb-1">
          <Sparkles className="h-3 w-3 animate-pulse text-cyan-400" />
          <span>CURRENTLY</span>
        </div>
        <div className="font-sans text-xs font-bold text-white">
          Building Digital Systems
        </div>
        <div className="font-mono text-[10px] text-blue-200/70">
          Personal Portfolio & Academic Tools
        </div>
      </motion.div>

      {/* Panel 2: Focus (Center Left) */}
      <motion.div
        initial={{ opacity: 0, x: -15, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="absolute top-1/2 -left-2 sm:-left-6 -translate-y-1/2 rounded-xl border border-indigo-400/25 bg-[#121342]/75 p-3 sm:p-3.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-indigo-300 font-semibold mb-1">
          <Code2 className="h-3 w-3 text-indigo-400" />
          <span>FOCUS</span>
        </div>
        <div className="font-sans text-xs font-bold text-white">
          Software Engineering
        </div>
        <div className="font-mono text-[10px] text-indigo-200/70">
          Web Systems & Database Architecture
        </div>
      </motion.div>

      {/* Panel 3: Stack (Bottom Right) */}
      <motion.div
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.7 }}
        className="absolute -bottom-6 right-4 sm:right-10 rounded-xl border border-violet-400/25 bg-[#1c123d]/75 p-3 sm:p-3.5 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
      >
        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-violet-300 font-semibold mb-1">
          <Layers className="h-3 w-3 text-violet-400" />
          <span>CORE STACK</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-violet-200">
          <span className="rounded bg-blue-500/20 px-1.5 py-0.5 border border-blue-400/30">Next.js 16</span>
          <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 border border-indigo-400/30">TypeScript</span>
          <span className="rounded bg-violet-500/20 px-1.5 py-0.5 border border-violet-400/30">MySQL</span>
        </div>
      </motion.div>
    </div>
  );
}
