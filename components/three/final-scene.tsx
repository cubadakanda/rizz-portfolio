"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function FinalScene() {
  const meshRef = useRef<THREE.Mesh>(null);
  const starsRef = useRef<THREE.Points>(null);

  const starCount = 350;
  const starPositions = useMemo(() => {
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 16;
      pos[i + 1] = (Math.random() - 0.5) * 16;
      pos[i + 2] = (Math.random() - 0.5) * 12;
    }
    return pos;
  }, []);

  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime();

    if (meshRef.current) {
      meshRef.current.rotation.x = elapsed * 0.1 + pointer.y * 0.2;
      meshRef.current.rotation.y = elapsed * 0.15 + pointer.x * 0.2;
    }

    if (starsRef.current) {
      starsRef.current.rotation.y = elapsed * 0.02;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 4]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, -4, -4]} intensity={0.8} color="#71717a" />

      {/* Completed Harmonious Geometry */}
      <mesh ref={meshRef} scale={1.4}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#18181b"
          roughness={0.2}
          metalness={0.9}
          wireframe
        />
      </mesh>

      {/* Quiet Star Field */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[starPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#e4e4e7"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>
    </>
  );
}
