"use client";

import { Suspense, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";

interface CanvasWrapperProps {
  children: ReactNode;
  className?: string;
  camera?: {
    position?: [number, number, number];
    fov?: number;
  };
}

export function CanvasWrapper({
  children,
  className = "h-full w-full",
  camera = { position: [0, 0, 5], fov: 45 },
}: CanvasWrapperProps) {
  return (
    <div className={`relative ${className}`}>
      <Canvas
        camera={camera}
        dpr={[1, 1.8]} // Performance clamp
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true,
        }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
