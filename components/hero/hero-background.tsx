"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

export function HeroBackground() {
  // Deterministic particle generation to avoid SSR hydration mismatch
  const particles = useMemo(() => {
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      x: ((i * 47 + 17) % 94) + 3,
      y: ((i * 71 + 23) % 92) + 4,
      size: ((i * 13) % 3) + 2,
      duration: ((i * 7) % 6) + 8,
      delay: ((i * 3) % 4) * 0.75,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Layer 1: Vibrant Electric Blue → Indigo → Violet Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#101b58] via-[#1e1b4b] to-[#3b0764] opacity-90" />

      {/* Layer 2: Atmospheric Animated Light Blobs */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.55, 0.35],
          x: [0, 20, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-[10%] right-[5%] h-[550px] w-[550px] rounded-full bg-gradient-to-tr from-[#3b82f6]/40 via-[#8b5cf6]/35 to-[#d946ef]/20 blur-[110px]"
      />

      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          opacity: [0.25, 0.45, 0.25],
          x: [0, -30, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-[15%] left-[10%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#1d4ed8]/35 via-[#6366f1]/30 to-[#a855f7]/25 blur-[120px]"
      />

      {/* Layer 3: Subtle Energy Dust Particles */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-cyan-300/60 shadow-[0_0_8px_#38bdf8]"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Subtle Digital Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-30" />
    </div>
  );
}
