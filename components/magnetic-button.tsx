"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import { useRef } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "outline";
  className?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  download,
  target,
  rel,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 20, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 300, damping: 20, mass: 0.2 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((e.clientX - centerX) * 0.2);
    y.set((e.clientY - centerY) * 0.2);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "solid":
        return "bg-white text-zinc-950 hover:bg-zinc-200 shadow-sm";
      case "outline":
        return "border border-white/[0.14] bg-white/[0.03] text-zinc-200 hover:bg-white/[0.08] hover:text-white backdrop-blur-md";
      case "ghost":
      default:
        return "border border-white/[0.08] bg-transparent text-zinc-400 hover:border-white/20 hover:bg-white/[0.04] hover:text-white backdrop-blur-sm";
    }
  };

  const baseClasses = `group relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b] select-none ${getVariantStyles()} ${className}`;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      whileTap={{ scale: 0.97 }}
    >
      {href ? (
        <a
          href={href}
          download={download}
          target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
          rel={rel ?? (href.startsWith("http") ? "noopener noreferrer" : undefined)}
          className={baseClasses}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          className={baseClasses}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
