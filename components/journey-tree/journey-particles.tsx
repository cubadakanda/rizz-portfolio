"use client";

import { useMemo } from "react";
import { motion } from "motion/react";

export function JourneyParticles() {
  const particleCount = 20;

  // Deterministic mathematical distribution to prevent SSR hydration mismatch
  const particles = useMemo(() => {
    return Array.from({ length: particleCount }).map((_, i) => ({
      id: i,
      x: ((i * 53 + 19) % 94) + 3,
      y: ((i * 67 + 31) % 92) + 4,
      size: ((i * 7) % 3) + 2,
      duration: ((i * 5) % 5) + 7,
      delay: ((i * 3) % 4) * 0.7,
    }));
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-35"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-emerald-400/60 shadow-[0_0_8px_#34d399]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -35, 0],
            opacity: [0.2, 0.8, 0.2],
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
  );
}
