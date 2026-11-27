"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface DatabaseModelProps {
  position?: [number, number, number];
}

export function DatabaseModel({ position = [1.65, -1.05, 0.5] }: DatabaseModelProps) {
  const dbGroupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (dbGroupRef.current) {
      dbGroupRef.current.rotation.y = elapsed * 0.35;
      dbGroupRef.current.position.y = position[1] + Math.sin(elapsed * 0.9 + 1.2) * 0.04;
    }
  });

  return (
    <group ref={dbGroupRef} position={position}>
      {/* 3 Stacked Cylindrical Storage Discs */}
      {[-0.26, 0, 0.26].map((yOffset, idx) => (
        <group key={idx} position={[0, yOffset, 0]}>
          <mesh>
            <cylinderGeometry args={[0.54, 0.54, 0.2, 28]} />
            <meshStandardMaterial
              color="#162540"
              metalness={0.85}
              roughness={0.25}
            />
          </mesh>

          {/* Glowing Torus Accent Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.545, 0.012, 8, 32]} />
            <meshBasicMaterial color="#34d399" transparent opacity={0.7} />
          </mesh>
        </group>
      ))}

      {/* Database Label */}
      <Html distanceFactor={8} position={[0, 0.5, 0]} center className="pointer-events-none">
        <span className="rounded-md bg-[#081512]/90 px-2 py-0.5 font-mono text-[9px] text-emerald-300 border border-emerald-500/30 shadow-md">
          MySQL / Storage DB
        </span>
      </Html>
    </group>
  );
}
