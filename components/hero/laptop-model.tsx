"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface LaptopModelProps {
  position?: [number, number, number];
}

export function LaptopModel({ position = [0, 0, 0] }: LaptopModelProps) {
  const laptopGroupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (laptopGroupRef.current) {
      // Gentle floating hover
      laptopGroupRef.current.position.y = position[1] + Math.sin(elapsed * 1.1) * 0.05;
      laptopGroupRef.current.rotation.y = Math.sin(elapsed * 0.5) * 0.06 - 0.15;
    }
  });

  return (
    <group ref={laptopGroupRef} position={position}>
      {/* ========================================================
          1. LAPTOP BASE / CHASSIS
          ======================================================== */}
      <mesh position={[0, -0.04, 0.4]}>
        <boxGeometry args={[2.35, 0.08, 1.55]} />
        <meshStandardMaterial
          color="#1e2230"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Keyboard Area Inset */}
      <mesh position={[0, 0.006, 0.3]}>
        <boxGeometry args={[2.05, 0.02, 0.95]} />
        <meshStandardMaterial
          color="#141722"
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>

      {/* Trackpad Area */}
      <mesh position={[0, 0.006, 0.94]}>
        <boxGeometry args={[0.75, 0.015, 0.46]} />
        <meshStandardMaterial
          color="#252a3d"
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>

      {/* Front Edge Subtle Power LED */}
      <mesh position={[0, -0.02, 1.18]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* ========================================================
          2. SCREEN LID (Tilted back ~108 degrees)
          ======================================================== */}
      <group position={[0, 0, -0.37]} rotation={[-0.32, 0, 0]}>
        {/* Bezel Frame */}
        <mesh position={[0, 0.74, 0]}>
          <boxGeometry args={[2.35, 1.5, 0.05]} />
          <meshStandardMaterial
            color="#1e2230"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>

        {/* Code Editor Screen Surface */}
        <mesh position={[0, 0.74, 0.028]}>
          <planeGeometry args={[2.2, 1.38]} />
          <meshBasicMaterial color="#0b1022" />

          {/* Real Syntax Highlighted Coding Environment in 3D */}
          <Html
            transform
            distanceFactor={1.65}
            position={[0, 0, 0.001]}
            className="select-none pointer-events-none"
          >
            <div className="w-[340px] rounded-lg bg-[#0b1022] p-3 font-mono text-[10px] text-zinc-300 shadow-2xl border border-blue-500/30">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-blue-900/40 pb-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  <span className="h-2 w-2 rounded-full bg-amber-500" />
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="ml-2 rounded bg-blue-950/80 px-2 py-0.5 text-[9px] text-blue-300 border border-blue-800/40 font-semibold">
                    developer.ts
                  </span>
                </div>
                <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  ONLINE
                </span>
              </div>

              {/* Code Content with Line Numbers */}
              <div className="grid grid-cols-[20px_1fr] gap-2 font-mono text-[10px] leading-relaxed">
                <div className="select-none text-zinc-600 text-right pr-1 space-y-0.5">
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                  <div>6</div>
                  <div>7</div>
                </div>

                <div className="space-y-0.5">
                  <div>
                    <span className="text-purple-400">const</span>{" "}
                    <span className="text-blue-300">developer</span> = &#123;
                  </div>
                  <div className="pl-3">
                    <span className="text-zinc-400">name:</span>{" "}
                    <span className="text-emerald-300">"Parisan Apro"</span>,
                  </div>
                  <div className="pl-3">
                    <span className="text-zinc-400">program:</span>{" "}
                    <span className="text-amber-300">"S1 - Informatika"</span>,
                  </div>
                  <div className="pl-3">
                    <span className="text-zinc-400">campus:</span>{" "}
                    <span className="text-cyan-300">"ITENAS Bandung"</span>,
                  </div>
                  <div className="pl-3">
                    <span className="text-zinc-400">focus:</span>{" "}
                    <span className="text-violet-300">"Software Systems"</span>
                  </div>
                  <div>&#125;;</div>
                  <div className="text-[9px] text-cyan-400/80 pt-1 font-semibold">
                    &gt; building next-gen web systems...
                  </div>
                </div>
              </div>
            </div>
          </Html>
        </mesh>
      </group>
    </group>
  );
}
