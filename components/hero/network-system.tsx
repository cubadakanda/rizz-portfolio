"use client";

import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export interface NetworkNodeItem {
  id: string;
  name: string;
  position: [number, number, number];
  color: string;
}

export function NetworkSystem() {
  const packetsRef = useRef<THREE.Group>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes: NetworkNodeItem[] = useMemo(
    () => [
      { id: "frontend", name: "Frontend (Next.js 16 / React 19)", position: [-1.85, 0.85, 0.3], color: "#38bdf8" },
      { id: "api", name: "API Gateway (REST / WebSockets)", position: [-0.1, 1.65, -0.4], color: "#60a5fa" },
      { id: "backend", name: "Backend (PHP Laravel / Python)", position: [1.85, 1.05, 0.2], color: "#818cf8" },
      { id: "database", name: "Database (MySQL / HeidiSQL)", position: [1.65, -1.05, 0.5], color: "#34d399" },
    ],
    []
  );

  const linePoints = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // Connect each node to laptop center
    nodes.forEach((n) => {
      pts.push(new THREE.Vector3(0, 0.1, 0));
      pts.push(new THREE.Vector3(...n.position));
    });
    // Connect backend to database
    pts.push(new THREE.Vector3(1.85, 1.05, 0.2));
    pts.push(new THREE.Vector3(1.65, -1.05, 0.5));
    return pts;
  }, [nodes]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (packetsRef.current) {
      const packets = packetsRef.current.children;
      packets.forEach((pkt, i) => {
        const speed = 0.65 + i * 0.18;
        const progress = (elapsed * speed + i * 0.25) % 1;
        const targetNode = nodes[i % nodes.length];
        pkt.position.x = THREE.MathUtils.lerp(0, targetNode.position[0], progress);
        pkt.position.y = THREE.MathUtils.lerp(0.1, targetNode.position[1], progress);
        pkt.position.z = THREE.MathUtils.lerp(0, targetNode.position[2], progress);
      });
    }
  });

  return (
    <group>
      {/* Network Connection Lines */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#60a5fa" transparent opacity={0.35} />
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
            {/* Core Node Sphere */}
            <mesh scale={isHovered ? 1.35 : 1}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color={node.color}
                emissive={node.color}
                emissiveIntensity={isHovered ? 1.2 : 0.5}
                roughness={0.2}
              />
            </mesh>

            {/* Glowing Halo */}
            <mesh scale={isHovered ? 1.7 : 1.3}>
              <sphereGeometry args={[0.15, 12, 12]} />
              <meshBasicMaterial color={node.color} transparent opacity={0.25} />
            </mesh>

            {/* Interactive Tooltip Label */}
            {isHovered && (
              <Html distanceFactor={8} position={[0, 0.35, 0]} center className="pointer-events-none">
                <div className="whitespace-nowrap rounded-lg bg-[#0e163b]/95 px-3 py-1 font-mono text-[10px] font-bold text-white shadow-xl border border-cyan-400/40 backdrop-blur-md">
                  {node.name}
                </div>
              </Html>
            )}
          </group>
        );
      })}

      {/* Moving Data Packets */}
      <group ref={packetsRef}>
        {nodes.map((_, idx) => (
          <mesh key={`pkt-${idx}`}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#67e8f9" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
