"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

interface NetworkNode {
  id: string;
  name: string;
  position: [number, number, number];
  color: string;
}

export function HeroScene() {
  const groupRef = useRef<THREE.Group>(null);
  const laptopRef = useRef<THREE.Group>(null);
  const dbRef = useRef<THREE.Group>(null);
  const packetsRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Network Nodes definitions surrounding the laptop
  const nodes: NetworkNode[] = useMemo(
    () => [
      { id: "frontend", name: "Frontend (Next.js / React)", position: [-2.0, 0.9, 0.4], color: "#38bdf8" },
      { id: "api", name: "API Gateway (REST)", position: [-0.2, 1.7, -0.4], color: "#60a5fa" },
      { id: "backend", name: "Backend (PHP / Laravel / Python)", position: [2.0, 1.1, 0.2], color: "#818cf8" },
      { id: "database", name: "Database (MySQL / HeidiSQL)", position: [1.8, -1.2, 0.6], color: "#34d399" },
    ],
    []
  );

  // Network connection lines between nodes and laptop center
  const linePoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    nodes.forEach((n) => {
      // Connect each node to laptop center [0, 0, 0]
      pts.push(new THREE.Vector3(0, 0.1, 0));
      pts.push(new THREE.Vector3(...n.position));
    });
    // Connect backend to database
    pts.push(new THREE.Vector3(2.0, 1.1, 0.2));
    pts.push(new THREE.Vector3(1.8, -1.2, 0.6));
    return pts;
  }, [nodes]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  // Ambient Star/Data Particles
  const particleCount = 180;
  const particlePositions = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pos[i] = (Math.random() - 0.5) * 14;
      pos[i + 1] = (Math.random() - 0.5) * 14;
      pos[i + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  // Frame Loop Animation
  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime();

    // Subtle parallax with mouse
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.25,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.2,
        0.05
      );
    }

    // Laptop gentle floating
    if (laptopRef.current) {
      laptopRef.current.position.y = Math.sin(elapsed * 0.9) * 0.06;
      laptopRef.current.rotation.y = Math.sin(elapsed * 0.4) * 0.08 - 0.2;
    }

    // Database subtle slow spin
    if (dbRef.current) {
      dbRef.current.rotation.y = elapsed * 0.3;
      dbRef.current.position.y = -1.2 + Math.sin(elapsed * 0.8 + 1) * 0.04;
    }

    // Data packets animation along lines
    if (packetsRef.current) {
      const packets = packetsRef.current.children;
      packets.forEach((pkt, i) => {
        const speed = 0.6 + i * 0.15;
        const progress = (elapsed * speed + i * 0.25) % 1;
        const targetNode = nodes[i % nodes.length];
        pkt.position.x = THREE.MathUtils.lerp(0, targetNode.position[0], progress);
        pkt.position.y = THREE.MathUtils.lerp(0.1, targetNode.position[1], progress);
        pkt.position.z = THREE.MathUtils.lerp(0, targetNode.position[2], progress);
      });
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[5, 6, 6]} intensity={2.0} color="#60a5fa" />
      <pointLight position={[-5, -4, -3]} intensity={1.2} color="#a78bfa" />
      <directionalLight position={[0, 5, 2]} intensity={1.0} color="#ffffff" />

      <group ref={groupRef} position={[0, 0, 0]}>
        {/* ========================================================
            OBJECT 01: 3D LAPTOP / CODE EDITOR
            ======================================================== */}
        <group ref={laptopRef} position={[0, 0, 0]}>
          {/* Laptop Base (Chassis) */}
          <mesh position={[0, -0.04, 0.4]}>
            <boxGeometry args={[2.2, 0.08, 1.5]} />
            <meshStandardMaterial color="#1a1c23" metalness={0.8} roughness={0.3} />
          </mesh>

          {/* Keyboard Inset Surface */}
          <mesh position={[0, 0.005, 0.3]}>
            <boxGeometry args={[1.9, 0.02, 0.9]} />
            <meshStandardMaterial color="#121318" metalness={0.4} roughness={0.6} />
          </mesh>

          {/* Trackpad */}
          <mesh position={[0, 0.005, 0.92]}>
            <boxGeometry args={[0.7, 0.015, 0.45]} />
            <meshStandardMaterial color="#222530" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Screen Lid (Tilted back ~110 degrees) */}
          <group position={[0, 0, -0.35]} rotation={[-0.32, 0, 0]}>
            {/* Screen Bezel Frame */}
            <mesh position={[0, 0.72, 0]}>
              <boxGeometry args={[2.2, 1.45, 0.05]} />
              <meshStandardMaterial color="#1a1c23" metalness={0.8} roughness={0.3} />
            </mesh>

            {/* Glowing Code Editor Screen */}
            <mesh position={[0, 0.72, 0.03]}>
              <planeGeometry args={[2.05, 1.32]} />
              <meshBasicMaterial color="#090d16" />

              {/* Real Syntax Code Editor Interface in 3D */}
              <Html
                transform
                distanceFactor={1.72}
                position={[0, 0, 0.001]}
                className="select-none pointer-events-none"
              >
                <div className="w-[320px] rounded bg-[#090d16] p-3 font-mono text-[10px] text-zinc-300 shadow-inner border border-blue-900/40">
                  {/* IDE Window Titlebar */}
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-1.5 mb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-rose-500/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-500/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
                    </div>
                    <span className="text-[9px] text-zinc-500">developer.ts — ITENAS</span>
                  </div>

                  {/* Syntax Highlighted Code Lines */}
                  <div className="space-y-0.5 leading-relaxed text-[10px]">
                    <div>
                      <span className="text-purple-400">const</span>{" "}
                      <span className="text-blue-300">developer</span> = &#123;
                    </div>
                    <div className="pl-3.5">
                      <span className="text-zinc-400">name:</span>{" "}
                      <span className="text-emerald-300">"Parisan Apro"</span>,
                    </div>
                    <div className="pl-3.5">
                      <span className="text-zinc-400">program:</span>{" "}
                      <span className="text-amber-300">"S1 - Informatika"</span>,
                    </div>
                    <div className="pl-3.5">
                      <span className="text-zinc-400">campus:</span>{" "}
                      <span className="text-cyan-300">"ITENAS Bandung"</span>,
                    </div>
                    <div className="pl-3.5">
                      <span className="text-zinc-400">focus:</span>{" "}
                      <span className="text-emerald-300">"Software Engineering"</span>
                    </div>
                    <div>&#125;;</div>
                  </div>
                </div>
              </Html>
            </mesh>
          </group>
        </group>

        {/* ========================================================
            OBJECT 02: NETWORK SYSTEM & DATA FLOW
            ======================================================== */}
        {/* Network Connection Lines */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#3b82f6" transparent opacity={0.35} />
        </lineSegments>

        {/* Network Nodes */}
        {nodes.map((node) => {
          const isHovered = hoveredNode === node.id;
          return (
            <group
              key={node.id}
              position={node.position}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredNode(node.id);
              }}
              onPointerOut={() => setHoveredNode(null)}
            >
              {/* Node Sphere */}
              <mesh scale={isHovered ? 1.35 : 1}>
                <sphereGeometry args={[0.16, 16, 16]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={isHovered ? 1.0 : 0.45}
                  roughness={0.2}
                />
              </mesh>

              {/* Node Outer Glow Halo */}
              <mesh scale={isHovered ? 1.7 : 1.3}>
                <sphereGeometry args={[0.16, 12, 12]} />
                <meshBasicMaterial color={node.color} transparent opacity={0.2} />
              </mesh>

              {/* Interactive Tooltip Label */}
              {isHovered && (
                <Html distanceFactor={8} position={[0, 0.35, 0]} center className="pointer-events-none">
                  <div className="whitespace-nowrap rounded-md bg-[#0a1120]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-lg border border-blue-400/40 backdrop-blur-md">
                    {node.name}
                  </div>
                </Html>
              )}
            </group>
          );
        })}

        {/* Moving Data Packets on Network Lines */}
        <group ref={packetsRef}>
          {nodes.map((n, idx) => (
            <mesh key={`pkt-${idx}`}>
              <sphereGeometry args={[0.045, 8, 8]} />
              <meshBasicMaterial color="#93c5fd" />
            </mesh>
          ))}
        </group>

        {/* ========================================================
            OBJECT 03: 3D STACKED DATABASE CYLINDER
            ======================================================== */}
        <group ref={dbRef} position={[1.8, -1.2, 0.6]}>
          {/* 3 Stacked Cylindrical Storage Discs */}
          {[-0.26, 0, 0.26].map((yOffset, idx) => (
            <group key={idx} position={[0, yOffset, 0]}>
              <mesh>
                <cylinderGeometry args={[0.55, 0.55, 0.2, 28]} />
                <meshStandardMaterial
                  color="#152238"
                  metalness={0.85}
                  roughness={0.25}
                />
              </mesh>
              {/* Glowing Highlight Ring */}
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.555, 0.012, 8, 32]} />
                <meshBasicMaterial color="#34d399" transparent opacity={0.7} />
              </mesh>
            </group>
          ))}

          {/* Database Label on Hover */}
          <Html distanceFactor={8} position={[0, 0.5, 0]} center className="pointer-events-none">
            <span className="rounded bg-[#081512]/90 px-2 py-0.5 font-mono text-[9px] text-emerald-300 border border-emerald-500/30">
              MySQL / Storage DB
            </span>
          </Html>
        </group>

        {/* Ambient Floating Star / Data Dust */}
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
            opacity={0.5}
            sizeAttenuation
          />
        </points>
      </group>
    </>
  );
}
