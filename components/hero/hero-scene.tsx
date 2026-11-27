"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { LaptopModel } from "./laptop-model";
import { NetworkSystem } from "./network-system";
import { DatabaseModel } from "./database-model";

export function HeroScene() {
  const ecosystemRef = useRef<THREE.Group>(null);

  // Ambient Star / Data Particles
  const particleCount = 140;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 14;
      pos[i + 1] = (Math.random() - 0.5) * 14;
      pos[i + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame(({ pointer }) => {
    // Subtle, gentle parallax (±3-4 degrees max, safe & smooth)
    if (ecosystemRef.current) {
      ecosystemRef.current.rotation.y = THREE.MathUtils.lerp(
        ecosystemRef.current.rotation.y,
        pointer.x * 0.18,
        0.05
      );
      ecosystemRef.current.rotation.x = THREE.MathUtils.lerp(
        ecosystemRef.current.rotation.x,
        -pointer.y * 0.14,
        0.05
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 6, 6]} intensity={2.2} color="#60a5fa" />
      <pointLight position={[-5, -4, -3]} intensity={1.4} color="#c084fc" />
      <directionalLight position={[0, 6, 3]} intensity={1.1} color="#ffffff" />

      {/* Unified 3D Digital Workspace Ecosystem */}
      <group ref={ecosystemRef} position={[0, 0, 0]}>
        {/* Object 01: 3D Laptop with Coding Screen */}
        <LaptopModel position={[0, 0, 0]} />

        {/* Object 02: Network Nodes & Data Transmissions */}
        <NetworkSystem />

        {/* Object 03: 3D Stacked Database Cylinder */}
        <DatabaseModel position={[1.65, -1.05, 0.5]} />

        {/* Ambient Data Particles Field */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.03}
            color="#93c5fd"
            transparent
            opacity={0.45}
            sizeAttenuation
          />
        </points>
      </group>
    </>
  );
}
