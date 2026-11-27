"use client";

import { useRef, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NodePoint {
  position: [number, number, number];
  label: string;
  color: string;
}

export function SkillScene() {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const nodes: NodePoint[] = useMemo(
    () => [
      { position: [2.2, 0.8, 0], label: "Frontend", color: "#60a5fa" },
      { position: [-2.2, 0.8, 0], label: "Backend", color: "#38bdf8" },
      { position: [0, -1.8, 1.2], label: "Database", color: "#818cf8" },
      { position: [0, 1.8, -1.2], label: "Tools", color: "#93c5fd" },
    ],
    []
  );

  // Line connections between nodes and center
  const linePoints = useMemo(() => {
    const points: THREE.Vector3[] = [];
    nodes.forEach((n) => {
      points.push(new THREE.Vector3(0, 0, 0));
      points.push(new THREE.Vector3(...n.position));
    });
    return points;
  }, [nodes]);

  const lineGeometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(linePoints);
  }, [linePoints]);

  useFrame(({ clock, pointer }) => {
    const elapsed = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = elapsed * 0.12 + pointer.x * 0.3;
      groupRef.current.rotation.x = Math.sin(elapsed * 0.1) * 0.15 - pointer.y * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#6ba8ff" />
      <pointLight position={[-5, -5, -3]} intensity={1} color="#3b82f6" />

      <group ref={groupRef}>
        {/* Central Core Blueprint Node */}
        <mesh>
          <sphereGeometry args={[0.7, 16, 16]} />
          <meshStandardMaterial
            color="#1e3a8a"
            roughness={0.3}
            metalness={0.7}
            wireframe
          />
        </mesh>

        {/* Technical Coordinate Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[2.5, 2.53, 32]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>

        {/* Connection Lines */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.4} />
        </lineSegments>

        {/* Orbiting Category Nodes */}
        {nodes.map((node, idx) => {
          const isHovered = hoveredIdx === idx;
          return (
            <group
              key={node.label}
              position={node.position}
              onPointerOver={() => setHoveredIdx(idx)}
              onPointerOut={() => setHoveredIdx(null)}
            >
              <mesh scale={isHovered ? 1.35 : 1}>
                <sphereGeometry args={[0.3, 16, 16]} />
                <meshStandardMaterial
                  color={node.color}
                  emissive={node.color}
                  emissiveIntensity={isHovered ? 0.9 : 0.4}
                  roughness={0.2}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}
