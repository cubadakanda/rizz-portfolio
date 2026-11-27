"use client";

import { useState, useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  Cpu,
  Sparkles,
  Zap,
  Activity,
  Layers,
  ShieldCheck,
  Flame,
  Radio,
  Clock,
} from "lucide-react";
import { site } from "@/data/site";

export function MonolithCore() {
  const [isOverclocked, setIsOverclocked] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 2.5D Spring Tilt Physics on Mouse Move
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 220,
    damping: 24,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handlePulseCore = () => {
    if (isOverclocked) return;
    setIsOverclocked(true);
    setTimeout(() => setIsOverclocked(false), 2400);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full rounded-2xl border border-blue-400/30 bg-[#090e24]/90 p-5 sm:p-6 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(59,130,246,0.2)] font-sans transition-shadow duration-300"
    >
      {/* Dynamic Iridescent Prismatic Glow */}
      <div
        className={`absolute -inset-[1.5px] -z-10 rounded-2xl transition-opacity duration-500 blur-md ${
          isOverclocked
            ? "bg-gradient-to-r from-rose-500 via-purple-500 to-cyan-400 opacity-100 animate-pulse"
            : "bg-gradient-to-r from-cyan-400/40 via-indigo-500/30 to-purple-500/40 opacity-80"
        }`}
      />

      {/* ========================================================
          TOP HEADER: PRISM DIE SPECIFICATIONS
          ======================================================== */}
      <div className="flex flex-wrap items-center justify-between border-b border-blue-900/40 pb-3 mb-4 gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/30 border border-cyan-400/40 text-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.3)]">
            <Cpu className={`h-4.5 w-4.5 ${isOverclocked ? "animate-spin text-rose-400" : ""}`} />
          </div>
          <div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-cyan-400 font-bold block">
              MONOLITH COMPUTE CORE • V2.6
            </span>
            <h3 className="font-sans text-xs font-bold text-white tracking-wide">
              {site.name.toUpperCase()} — SILICON DIE ARCHITECTURE
            </h3>
          </div>
        </div>

        {/* Pulse Button */}
        <button
          type="button"
          onClick={handlePulseCore}
          disabled={isOverclocked}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-[11px] font-bold transition shadow-md ${
            isOverclocked
              ? "bg-gradient-to-r from-rose-500 to-amber-500 text-white animate-pulse"
              : "bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white"
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          <span>{isOverclocked ? "OVERCLOCKED 4.8 GHz" : "Pulse Compute Core"}</span>
        </button>
      </div>

      {/* ========================================================
          CENTER HOLOGRAPHIC DIE MATRIX
          ======================================================== */}
      <div className="relative h-[210px] sm:h-[220px] w-full overflow-hidden rounded-xl border border-blue-950 bg-[#060918]/90 p-4 flex flex-col items-center justify-center">
        {/* Iridescent Circuit Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#38bdf812_1px,transparent_1px),linear-gradient(to_bottom,#38bdf812_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-40" />

        {/* Shockwave Pulse Ring (When Overclocked) */}
        {isOverclocked && (
          <motion.div
            initial={{ scale: 0.8, opacity: 1 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute h-32 w-32 rounded-full border-2 border-rose-400 shadow-[0_0_20px_#f43f5e]"
          />
        )}

        {/* Central Compute Die */}
        <motion.div
          animate={{
            scale: isOverclocked ? [1, 1.05, 1] : 1,
            boxShadow: isOverclocked
              ? "0 0 35px rgba(244,63,94,0.6)"
              : "0 0 25px rgba(56,189,248,0.3)",
          }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="relative z-10 flex flex-col items-center justify-center h-28 w-28 sm:h-32 sm:w-32 rounded-2xl border-2 border-cyan-400/50 bg-[#0c1430]/95 p-3 text-center backdrop-blur-md"
        >
          <div className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] mb-1.5 animate-ping" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300 font-bold">
            ITENAS CORE
          </span>
          <span className="font-sans text-xs sm:text-sm font-extrabold text-white mt-0.5">
            INFORMATICS
          </span>
          <span className="font-mono text-[8px] text-blue-200/70 mt-1">
            64-BIT ARCH
          </span>
        </motion.div>

        {/* Surrounding Nano Compute Channels */}
        <div className="absolute top-3 left-4 font-mono text-[9px] text-zinc-400 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>FRONTEND / NEXT.JS 16</span>
        </div>

        <div className="absolute top-3 right-4 font-mono text-[9px] text-zinc-400 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
          <span>BACKEND / LARAVEL</span>
        </div>

        <div className="absolute bottom-3 left-4 font-mono text-[9px] text-zinc-400 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
          <span>DATABASE / MYSQL</span>
        </div>

        <div className="absolute bottom-3 right-4 font-mono text-[9px] text-zinc-400 flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span>IOT / HARDWARE EDGE</span>
        </div>
      </div>

      {/* ========================================================
          BOTTOM TELEMETRY ARCHITECTURE PINS
          ======================================================== */}
      <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-blue-900/40 bg-[#060a1a]/80 p-2 text-center">
          <span className="text-zinc-400 text-[8px] block">CLOCK FREQ</span>
          <span className="text-cyan-300 font-bold text-xs">{isOverclocked ? "4.8 GHz" : "3.8 GHz"}</span>
        </div>

        <div className="rounded-lg border border-blue-900/40 bg-[#060a1a]/80 p-2 text-center">
          <span className="text-zinc-400 text-[8px] block">DATA BUS</span>
          <span className="text-emerald-300 font-bold text-xs">ACID MySQL</span>
        </div>

        <div className="rounded-lg border border-blue-900/40 bg-[#060a1a]/80 p-2 text-center">
          <span className="text-zinc-400 text-[8px] block">COMPUTE STATUS</span>
          <span className="text-white font-bold text-xs">100% HEALTHY</span>
        </div>

        <div className="rounded-lg border border-blue-900/40 bg-[#060a1a]/80 p-2 text-center">
          <span className="text-zinc-400 text-[8px] block">CAMPUS NODE</span>
          <span className="text-purple-300 font-bold text-xs">ITENAS BANDUNG</span>
        </div>
      </div>
    </motion.div>
  );
}
