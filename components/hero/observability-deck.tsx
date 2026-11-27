"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Zap,
  Server,
  Database,
  Radio,
  Clock,
  Flame,
  ShieldCheck,
  RotateCcw,
  Terminal,
} from "lucide-react";

interface LogEntry {
  id: string;
  time: string;
  level: "INFO" | "OK" | "SYNC" | "WARN";
  message: string;
}

export function ObservabilityDeck() {
  const [isSpiking, setIsSpiking] = useState(false);
  const [reqPerSec, setReqPerSec] = useState(148);
  const [latency, setLatency] = useState(14);
  const [logs, setLogs] = useState<LogEntry[]>([
    { id: "1", time: "10:06:38", level: "INFO", message: "GET /api/v1/projects 200 OK 12ms" },
    { id: "2", time: "10:06:39", level: "OK", message: "MySQL query cache hit (HeidiSQL) 3ms" },
    { id: "3", time: "10:06:40", level: "SYNC", message: "IoT Smart Trash Bin telemetry sync OK" },
    { id: "4", time: "10:06:41", level: "INFO", message: "Next.js 16 SSR pre-rendered chunk ready" },
  ]);

  // Traffic wave data points
  const [wavePoints, setWavePoints] = useState<number[]>([
    25, 32, 28, 45, 38, 52, 48, 60, 42, 35, 50, 44, 30, 26,
  ]);

  const handleSimulateSpike = () => {
    if (isSpiking) return;
    setIsSpiking(true);
    setReqPerSec(1240);
    setLatency(48);

    // Spiked wave
    setWavePoints([45, 68, 85, 92, 78, 88, 95, 70, 62, 58, 50, 42, 35, 30]);

    // Add spike log
    const now = new Date().toTimeString().split(" ")[0];
    setLogs((prev) => [
      { id: Date.now().toString(), time: now, level: "WARN", message: "High traffic surge detected: 1.2k req/s" },
      ...prev.slice(0, 4),
    ]);

    setTimeout(() => {
      setIsSpiking(false);
      setReqPerSec(164);
      setLatency(16);
      setWavePoints([28, 35, 30, 48, 40, 54, 50, 62, 44, 38, 52, 46, 32, 28]);
    }, 2800);
  };

  // Subtle live log ticker
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().toTimeString().split(" ")[0];
      const samples = [
        { level: "INFO" as const, message: "GET /api/v1/profile 200 OK 11ms" },
        { level: "OK" as const, message: "PostgreSQL transaction commit verified" },
        { level: "SYNC" as const, message: "HMIF ITENAS edge node heartbeat 200" },
        { level: "INFO" as const, message: "Next.js App Router streaming payload OK" },
      ];
      const picked = samples[Math.floor(Math.random() * samples.length)];

      setLogs((prev) => [
        { id: Math.random().toString(), time: now, level: picked.level, message: picked.message },
        ...prev.slice(0, 4),
      ]);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full rounded-2xl border border-blue-400/30 bg-[#090f26]/90 p-4 sm:p-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.15)] font-sans">
      {/* Background Ambient Glow */}
      <div className="absolute -inset-[1px] -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/30 via-indigo-500/20 to-purple-500/30 blur-sm opacity-80" />

      {/* ========================================================
          TOP STATUS BAR & HUD HEADER
          ======================================================== */}
      <div className="flex flex-wrap items-center justify-between border-b border-blue-900/40 pb-3 mb-3.5 gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
            <Radio className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-400 font-bold block">
              PRODUCTION OBSERVABILITY DECK
            </span>
            <span className="font-sans text-xs font-bold text-white">
              ITENAS Full-Stack Telemetry Monitor
            </span>
          </div>
        </div>

        {/* Live Spike Simulation Button */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleSimulateSpike}
            disabled={isSpiking}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-[11px] font-bold transition shadow-md ${
              isSpiking
                ? "bg-rose-500 text-white animate-pulse"
                : "bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white"
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{isSpiking ? "Surging (1.2k req/s)..." : "Simulate Traffic Spike"}</span>
          </button>
        </div>
      </div>

      {/* ========================================================
          4 TELEMETRY GAUGES GRID
          ======================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-3.5">
        <div className="rounded-xl border border-blue-900/40 bg-[#060a1a]/80 p-2.5">
          <span className="font-mono text-[9px] text-zinc-400 block font-semibold">THROUGHPUT</span>
          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="font-mono text-base sm:text-lg font-bold text-white">{reqPerSec}</span>
            <span className="font-mono text-[9px] text-cyan-400">req/s</span>
          </div>
          <span className="font-mono text-[8px] text-emerald-400 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
            ● 99.98% Healthy
          </span>
        </div>

        <div className="rounded-xl border border-blue-900/40 bg-[#060a1a]/80 p-2.5">
          <span className="font-mono text-[9px] text-zinc-400 block font-semibold">AVG LATENCY</span>
          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="font-mono text-base sm:text-lg font-bold text-cyan-300">{latency}</span>
            <span className="font-mono text-[9px] text-cyan-400">ms</span>
          </div>
          <span className="font-mono text-[8px] text-blue-300">Fast Response</span>
        </div>

        <div className="rounded-xl border border-blue-900/40 bg-[#060a1a]/80 p-2.5">
          <span className="font-mono text-[9px] text-zinc-400 block font-semibold">DATABASE (MySQL)</span>
          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="font-mono text-base sm:text-lg font-bold text-emerald-300">18/20</span>
            <span className="font-mono text-[9px] text-emerald-400">pool</span>
          </div>
          <span className="font-mono text-[8px] text-emerald-400">HeidiSQL Sync OK</span>
        </div>

        <div className="rounded-xl border border-blue-900/40 bg-[#060a1a]/80 p-2.5">
          <span className="font-mono text-[9px] text-zinc-400 block font-semibold">CAMPUS NODE</span>
          <div className="mt-0.5 flex items-baseline gap-1">
            <span className="font-mono text-xs sm:text-sm font-bold text-purple-300">ITENAS S1</span>
          </div>
          <span className="font-mono text-[8px] text-indigo-300">Informatics Eng</span>
        </div>
      </div>

      {/* ========================================================
          LIVE THROUGHPUT WAVEFORM (SVG GRAPH)
          ======================================================== */}
      <div className="relative h-[90px] w-full overflow-hidden rounded-xl border border-blue-950 bg-[#060a1a]/90 p-2 mb-3">
        <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400 pb-1">
          <span className="flex items-center gap-1.5 text-cyan-300 font-semibold">
            <Activity className="h-3 w-3" />
            <span>REAL-TIME TRAFFIC & LOAD OSCILLOSCOPE</span>
          </span>
          <span className="text-zinc-500">Scale: 60s Window</span>
        </div>

        {/* Wave SVG */}
        <svg className="h-[55px] w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 280 60">
          <defs>
            <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Fill under wave */}
          <path
            d={`M 0 60 ${wavePoints
              .map((pt, i) => `L ${(i / (wavePoints.length - 1)) * 280} ${60 - pt * 0.5}`)
              .join(" ")} L 280 60 Z`}
            fill="url(#wave-gradient)"
          />

          {/* Stroke Line */}
          <path
            d={`M 0 ${60 - wavePoints[0] * 0.5} ${wavePoints
              .map((pt, i) => `L ${(i / (wavePoints.length - 1)) * 280} ${60 - pt * 0.5}`)
              .join(" ")}`}
            fill="none"
            stroke={isSpiking ? "#fb7185" : "#38bdf8"}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* ========================================================
          LIVE TELEMETRY LOG STREAM (TERMINAL FEED)
          ======================================================== */}
      <div className="rounded-xl border border-blue-900/40 bg-[#050816]/95 p-2.5 font-mono text-[10px] space-y-1">
        <div className="flex items-center justify-between pb-1 border-b border-blue-950 text-zinc-500 text-[9px]">
          <span className="flex items-center gap-1">
            <Terminal className="h-3 w-3 text-cyan-400" />
            <span>LIVE SERVER LOG STREAM</span>
          </span>
          <span className="text-emerald-400 font-semibold">● STREAMING ACTIVE</span>
        </div>

        <div className="space-y-1 pt-1 max-h-[75px] overflow-hidden">
          {logs.map((log) => (
            <div key={log.id} className="flex items-center gap-2 text-zinc-300 truncate">
              <span className="text-zinc-500 select-none">[{log.time}]</span>
              <span
                className={`rounded px-1 text-[8px] font-bold ${
                  log.level === "WARN"
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    : log.level === "OK"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : log.level === "SYNC"
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
                    : "bg-blue-500/20 text-cyan-300 border border-blue-500/40"
                }`}
              >
                {log.level}
              </span>
              <span className="text-zinc-300 truncate">{log.message}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
