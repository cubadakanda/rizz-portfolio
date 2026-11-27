"use client";

import { motion } from "motion/react";

interface JourneyBranchProps {
  side: "left" | "right";
  className?: string;
}

export function JourneyBranch({ side, className = "" }: JourneyBranchProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none hidden md:block ${className}`}
    >
      <svg
        viewBox="0 0 120 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-28 overflow-visible"
      >
        {side === "left" ? (
          <>
            {/* Background Branch Track */}
            <path
              d="M120 20 C 70 20, 50 20, 0 20"
              stroke="rgba(52, 211, 153, 0.15)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Glowing Active Branch Path */}
            <motion.path
              d="M120 20 C 70 20, 50 20, 0 20"
              stroke="url(#branch-gradient-left)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="branch-gradient-left" x1="120" y1="20" x2="0" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#34d399" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </>
        ) : (
          <>
            {/* Background Branch Track */}
            <path
              d="M0 20 C 50 20, 70 20, 120 20"
              stroke="rgba(52, 211, 153, 0.15)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Glowing Active Branch Path */}
            <motion.path
              d="M0 20 C 50 20, 70 20, 120 20"
              stroke="url(#branch-gradient-right)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="branch-gradient-right" x1="0" y1="20" x2="120" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#34d399" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </>
        )}
      </svg>
    </div>
  );
}
