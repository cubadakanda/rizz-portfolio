"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Globe,
  Server,
  Database,
  Cpu,
  ShieldCheck,
  Zap,
  Activity,
  ArrowRight,
  Layers,
} from "lucide-react";

interface TopologyNode {
  id: string;
  name: string;
  category: string;
  icon: typeof Globe;
  tech: string;
  status: string;
  latency: string;
  description: string;
  color: string;
  x: number; // percentage in SVG coordinate space
  y: number;
}

const topologyNodes: TopologyNode[] = [
  {
    id: "client",
    name: "Client UI Layer",
    category: "FRONTEND",
    icon: Globe,
    tech: "Next.js 16 • React 19 • Tailwind",
    status: "Healthy",
    latency: "12ms",
    description: "Komponen antarmuka responsif dengan server actions dan rendering cepat.",
    color: "#38bdf8",
    x: 16,
    y: 30,
  },
  {
    id: "gateway",
    name: "API & Middleware Gateway",
    category: "ROUTING & AUTH",
    icon: ShieldCheck,
    tech: "RESTful API • Middleware • JSON",
    status: "Active",
    latency: "18ms",
    description: "Validasi request payload, otentikasi role-based, dan enkripsi data.",
    color: "#818cf8",
    x: 50,
    y: 20,
  },
  {
    id: "backend",
    name: "Backend Core Services",
    category: "BUSINESS LOGIC",
    icon: Server,
    tech: "PHP Laravel • Python • C++",
    status: "Processing",
    latency: "24ms",
    description: "Pemrosesan logika bisnis, algoritma komputasi, dan eksekusi background tasks.",
    color: "#a855f7",
    x: 82,
    y: 35,
  },
  {
    id: "database",
    name: "Relational Database Cluster",
    category: "STORAGE & DATA",
    icon: Database,
    tech: "MySQL (HeidiSQL) • PostgreSQL",
    status: "Connected",
    latency: "4ms",
    description: "Penyimpanan data relasional terstruktur dengan integritas transaksi ACID.",
    color: "#34d399",
    x: 65,
    y: 75,
  },
  {
    id: "iot",
    name: "IoT & Hardware Edge",
    category: "EMBEDDED SYSTEMS",
    icon: Cpu,
    tech: "Microcontroller • Sensor • C++",
    status: "Online",
    latency: "32ms",
    description: "Integrasi perangkat keras sensor pintar pada proyek Tempat Sampah Cerdas HMIF.",
    color: "#fbbf24",
    x: 24,
    y: 78,
  },
];

export function SystemTopology() {
  const [selectedNode, setSelectedNode] = useState<TopologyNode>(topologyNodes[0]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <div className="relative w-full rounded-2xl border border-blue-400/30 bg-[#090f26]/90 p-4 sm:p-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.15)] font-sans">
      {/* Background Ambient Glow */}
      <div className="absolute -inset-[1px] -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/30 via-indigo-500/20 to-purple-500/30 blur-sm opacity-80" />

      {/* ========================================================
          TOP STATUS BAR & HUD HEADER
          ======================================================== */}
      <div className="flex flex-wrap items-center justify-between border-b border-blue-900/40 pb-3 mb-4 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 border border-blue-400/30 text-cyan-300">
            <Activity className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-400 font-bold block">
              SYSTEM TOPOLOGY & ARCHITECTURE
            </span>
            <span className="font-sans text-xs font-bold text-white">
              ITENAS Full-Stack Software Ecosystem
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-300 border border-emerald-500/30 font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>5 NODES OPERATIONAL</span>
          </span>
        </div>
      </div>

      {/* ========================================================
          INTERACTIVE HOLOGRAPHIC TOPOLOGY CANVAS
          ======================================================== */}
      <div className="relative h-[250px] sm:h-[270px] w-full overflow-hidden rounded-xl border border-blue-950 bg-[#060a1a]/80">
        {/* SVG Network Pipelines & Moving Data Pulses */}
        <svg
          className="absolute inset-0 h-full w-full pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="pipe-cyan-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#818cf8" stopOpacity="0.6" />
            </linearGradient>
            <linearGradient id="pipe-purple-green" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Connection Lines */}
          {/* Client -> Gateway */}
          <line x1="16%" y1="30%" x2="50%" y2="20%" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="2" strokeDasharray="4 3" />
          {/* Gateway -> Backend */}
          <line x1="50%" y1="20%" x2="82%" y2="35%" stroke="rgba(129, 140, 248, 0.25)" strokeWidth="2" strokeDasharray="4 3" />
          {/* Backend -> Database */}
          <line x1="82%" y1="35%" x2="65%" y2="75%" stroke="rgba(168, 85, 247, 0.25)" strokeWidth="2" strokeDasharray="4 3" />
          {/* IoT -> Gateway */}
          <line x1="24%" y1="78%" x2="50%" y2="20%" stroke="rgba(251, 191, 36, 0.25)" strokeWidth="2" strokeDasharray="4 3" />
          {/* IoT -> Client */}
          <line x1="24%" y1="78%" x2="16%" y2="30%" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1.5" />
          {/* Client -> Database */}
          <line x1="16%" y1="30%" x2="65%" y2="75%" stroke="rgba(52, 211, 153, 0.2)" strokeWidth="1.5" />

          {/* Glowing Animated Moving Data Packets */}
          <circle r="3.5" fill="#38bdf8" className="animate-pulse">
            <animateMotion
              path="M 60 75 L 180 50 L 300 88 L 240 188 Z"
              dur="6s"
              repeatCount="indefinite"
            />
          </circle>
          <circle r="3.5" fill="#34d399">
            <animateMotion
              path="M 300 88 L 240 188 L 90 195 L 60 75 Z"
              dur="8s"
              repeatCount="indefinite"
            />
          </circle>
        </svg>

        {/* Nodes Positioning Layer */}
        {topologyNodes.map((node) => {
          const Icon = node.icon;
          const isSelected = selectedNode.id === node.id;
          const isHovered = hoveredNode === node.id;

          return (
            <motion.button
              key={node.id}
              type="button"
              onClick={() => setSelectedNode(node)}
              onMouseEnter={() => setHoveredNode(node.id)}
              onMouseLeave={() => setHoveredNode(null)}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className={`absolute z-10 flex flex-col items-center gap-1.5 focus:outline-none transition-transform`}
            >
              {/* Outer Pulse Ring */}
              <div className="relative flex items-center justify-center">
                {isSelected && (
                  <motion.div
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute h-10 w-10 rounded-full"
                    style={{ backgroundColor: `${node.color}25` }}
                  />
                )}

                {/* Node Circle */}
                <div
                  className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border transition-all ${
                    isSelected
                      ? "border-white bg-[#0e163b] shadow-[0_0_16px_rgba(255,255,255,0.4)]"
                      : isHovered
                      ? "border-cyan-300 bg-[#0e163b]/90 shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                      : "border-blue-800/50 bg-[#0a1024]/80 text-zinc-300"
                  }`}
                  style={{ color: node.color }}
                >
                  <Icon className="h-4 w-4" />
                </div>
              </div>

              {/* Node Mini Label Badge */}
              <span
                className={`whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold transition-all ${
                  isSelected
                    ? "bg-white text-zinc-950 shadow"
                    : "bg-[#0b122c]/90 text-zinc-300 border border-blue-900/50"
                }`}
              >
                {node.name.split(" ")[0]}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* ========================================================
          LIVE ARCHITECTURE NODE INSPECTOR (BOTTOM PANE)
          ======================================================== */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-3.5 rounded-xl border border-blue-800/40 bg-[#0a1128]/80 p-3.5 backdrop-blur-md"
        >
          {/* Inspector Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-blue-900/40">
            <div className="flex items-center gap-2">
              <span
                className="rounded px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: `${selectedNode.color}20`,
                  color: selectedNode.color,
                  border: `1px solid ${selectedNode.color}40`,
                }}
              >
                {selectedNode.category}
              </span>
              <h4 className="font-sans text-xs font-bold text-white">
                {selectedNode.name}
              </h4>
            </div>

            <div className="flex items-center gap-3 font-mono text-[10px] text-zinc-400">
              <span>
                Latency: <strong className="text-cyan-300">{selectedNode.latency}</strong>
              </span>
              <span>•</span>
              <span>
                Status: <strong className="text-emerald-400">{selectedNode.status}</strong>
              </span>
            </div>
          </div>

          {/* Inspector Details */}
          <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 items-center">
            <p className="text-xs text-blue-100/80 leading-relaxed">
              {selectedNode.description}
            </p>

            <div className="rounded-lg bg-blue-950/70 px-2.5 py-1 font-mono text-[10px] text-cyan-300 border border-blue-800/40 whitespace-nowrap">
              {selectedNode.tech}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
