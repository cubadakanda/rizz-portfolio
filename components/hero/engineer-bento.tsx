"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import {
  GitBranch,
  GitCommit,
  Sparkles,
  Terminal,
  Database,
  Cpu,
  Layers,
  Copy,
  Check,
  Code2,
  Clock,
  Radio,
} from "lucide-react";
import { site } from "@/data/site";

export function EngineerBento() {
  const [activeCodeTab, setActiveCodeTab] = useState<"code" | "query">("code");
  const [copied, setCopied] = useState(false);
  const [hoveredCommit, setHoveredCommit] = useState<string | null>(null);

  // Generate realistic commit matrix (5 rows x 14 cols)
  const commitMatrix = useMemo(() => {
    const commits = [
      { id: 1, level: 3, msg: "feat: Next.js 16 App Router refactor" },
      { id: 2, level: 2, msg: "perf: MySQL HeidiSQL query optimization" },
      { id: 3, level: 4, msg: "feat(iot): smart trash bin sensor controller" },
      { id: 4, level: 1, msg: "docs: update HMIF project budget report" },
      { id: 5, level: 3, msg: "feat: student academic portal authentication" },
      { id: 6, level: 2, msg: "fix: TypeScript strict type definitions" },
      { id: 7, level: 4, msg: "feat: Dies Natalis LO guest star management" },
      { id: 8, level: 3, msg: "chore: tailwind CSS design token refinement" },
    ];

    return Array.from({ length: 70 }).map((_, i) => {
      const commit = commits[i % commits.length];
      const intensity = (i * 7 + 3) % 5; // 0 to 4
      return {
        id: i,
        intensity: intensity === 0 ? (i % 3 === 0 ? 1 : 0) : intensity,
        msg: commit.msg,
      };
    });
  }, []);

  const handleCopyCode = async () => {
    const text =
      activeCodeTab === "code"
        ? `const student = {\n  name: "${site.name}",\n  program: "${site.major}",\n  campus: "${site.university}",\n  focus: "Software Engineering"\n};`
        : `SELECT student_name, program, project_name \nFROM itenas_students \nWHERE campus = 'ITENAS Bandung';`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative grid w-full grid-cols-1 sm:grid-cols-2 gap-3.5 p-1 font-sans">
      {/* Background Ambient Glow */}
      <div className="absolute -inset-2 -z-10 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-purple-600/20 blur-xl opacity-75" />

      {/* ========================================================
          BENTO CARD 01: Interactive Code Window (Spans 2 columns on small)
          ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sm:col-span-2 rounded-2xl border border-blue-400/25 bg-[#0b122c]/85 p-4 backdrop-blur-xl shadow-lg transition-all hover:border-blue-400/40"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-blue-900/40 pb-2.5 mb-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 pr-2 border-r border-blue-900/40">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/90" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
            </div>

            {/* Code Tabs */}
            <div className="flex items-center gap-1 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setActiveCodeTab("code")}
                className={`flex items-center gap-1 rounded px-2 py-0.5 transition ${
                  activeCodeTab === "code"
                    ? "bg-blue-600/30 text-cyan-300 border border-cyan-400/30 font-semibold"
                    : "text-blue-200/60 hover:text-white"
                }`}
              >
                <Code2 className="h-3 w-3" />
                <span>engineer.ts</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveCodeTab("query")}
                className={`flex items-center gap-1 rounded px-2 py-0.5 transition ${
                  activeCodeTab === "query"
                    ? "bg-blue-600/30 text-cyan-300 border border-cyan-400/30 font-semibold"
                    : "text-blue-200/60 hover:text-white"
                }`}
              >
                <Database className="h-3 w-3" />
                <span>schema.sql</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCode}
              className="flex items-center gap-1 rounded bg-blue-950/60 hover:bg-blue-900/60 text-blue-200 px-2 py-1 font-mono text-[10px] border border-blue-800/40 transition"
              aria-label="Copy code"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3 text-blue-300" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="font-mono text-xs leading-relaxed text-zinc-300 overflow-x-auto min-h-[110px]">
          {activeCodeTab === "code" ? (
            <div className="space-y-0.5">
              <div>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">name:</span>{" "}
                <span className="text-emerald-300">"{site.name}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">program:</span>{" "}
                <span className="text-amber-300">"{site.major}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">campus:</span>{" "}
                <span className="text-cyan-300">"{site.university}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-zinc-400">focus:</span>{" "}
                <span className="text-violet-300">"Software Systems & Web Apps"</span>
              </div>
              <div>&#125;;</div>
            </div>
          ) : (
            <div className="space-y-0.5">
              <div>
                <span className="text-purple-400 font-bold">SELECT</span>{" "}
                <span className="text-cyan-300">student_name, major, project_name</span>
              </div>
              <div>
                <span className="text-purple-400 font-bold">FROM</span>{" "}
                <span className="text-blue-300">itenas_informatics</span>
              </div>
              <div>
                <span className="text-purple-400 font-bold">WHERE</span>{" "}
                <span className="text-zinc-400">academic_status</span> ={" "}
                <span className="text-emerald-300">'ACTIVE'</span>;
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* ========================================================
          BENTO CARD 02: GitHub / Activity Matrix
          ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="rounded-2xl border border-blue-400/25 bg-[#0e163b]/80 p-4 backdrop-blur-xl shadow-lg flex flex-col justify-between"
      >
        <div className="flex items-center justify-between pb-2 border-b border-blue-900/30">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-cyan-300">
            <GitCommit className="h-3.5 w-3.5 text-cyan-400" />
            <span>ACTIVITY MATRIX</span>
          </div>
          <div className="flex items-center gap-1 font-mono text-[9px] text-emerald-400">
            <GitBranch className="h-3 w-3" />
            <span>main</span>
          </div>
        </div>

        {/* Commit Grid */}
        <div className="my-3">
          <div className="grid grid-cols-10 gap-1.5">
            {commitMatrix.slice(0, 40).map((c) => {
              const bg =
                c.intensity === 4
                  ? "bg-emerald-400 shadow-[0_0_6px_#34d399]"
                  : c.intensity === 3
                  ? "bg-emerald-500/80"
                  : c.intensity === 2
                  ? "bg-cyan-600/60"
                  : c.intensity === 1
                  ? "bg-blue-800/40"
                  : "bg-blue-950/40";
              return (
                <div
                  key={c.id}
                  onMouseEnter={() => setHoveredCommit(c.msg)}
                  onMouseLeave={() => setHoveredCommit(null)}
                  className={`h-2.5 w-full rounded-sm ${bg} transition-transform hover:scale-125 cursor-pointer`}
                />
              );
            })}
          </div>
          <div className="mt-2 text-[10px] font-mono text-zinc-400 truncate h-4">
            {hoveredCommit ? (
              <span className="text-cyan-300">↳ {hoveredCommit}</span>
            ) : (
              <span>80+ commits • continuous engineering</span>
            )}
          </div>
        </div>

        {/* Status pill */}
        <div className="flex items-center justify-between font-mono text-[10px] text-blue-200/70 pt-1 border-t border-blue-900/30">
          <span>Sprint 2026</span>
          <span className="text-emerald-400 font-semibold">● 100% Verified</span>
        </div>
      </motion.div>

      {/* ========================================================
          BENTO CARD 03: Live System Architecture & Status Node
          ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="rounded-2xl border border-indigo-400/25 bg-[#121342]/80 p-4 backdrop-blur-xl shadow-lg flex flex-col justify-between"
      >
        <div className="flex items-center justify-between pb-2 border-b border-indigo-900/30">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-indigo-300">
            <Radio className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
            <span>CAMPUS NODE</span>
          </div>
          <span className="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[9px] font-bold text-indigo-200 border border-indigo-400/30">
            ITENAS BANDUNG
          </span>
        </div>

        {/* Live Metrics */}
        <div className="space-y-2 my-2 font-mono text-xs">
          <div className="flex items-center justify-between text-zinc-300">
            <span className="text-zinc-400">Department:</span>
            <span className="text-white font-semibold">Informatics (S1)</span>
          </div>
          <div className="flex items-center justify-between text-zinc-300">
            <span className="text-zinc-400">Organization:</span>
            <span className="text-cyan-300">HMIF & KMI ITENAS</span>
          </div>
          <div className="flex items-center justify-between text-zinc-300">
            <span className="text-zinc-400">Current Role:</span>
            <span className="text-emerald-300">Sponsorship & IoT</span>
          </div>
        </div>

        {/* Ticker at bottom */}
        <div className="flex items-center justify-between font-mono text-[10px] text-indigo-200/70 pt-1 border-t border-indigo-900/30">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3 text-indigo-400" />
            <span>Bandung (WIB)</span>
          </span>
          <span className="text-cyan-300 font-semibold">Active Student</span>
        </div>
      </motion.div>

      {/* ========================================================
          BENTO CARD 04: Core Tech Stack Array (Spans 2 columns on small)
          ======================================================== */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="sm:col-span-2 rounded-2xl border border-violet-400/25 bg-[#171138]/80 p-3.5 backdrop-blur-xl shadow-lg"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-violet-300">
            <Layers className="h-3.5 w-3.5 text-violet-400" />
            <span>PRIMARY ARSENAL:</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
            <span className="rounded-lg bg-blue-500/20 px-2.5 py-1 text-blue-200 border border-blue-400/30">
              Next.js 16
            </span>
            <span className="rounded-lg bg-indigo-500/20 px-2.5 py-1 text-indigo-200 border border-indigo-400/30">
              TypeScript
            </span>
            <span className="rounded-lg bg-rose-500/20 px-2.5 py-1 text-rose-200 border border-rose-400/30">
              Laravel
            </span>
            <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-emerald-200 border border-emerald-400/30">
              MySQL & HeidiSQL
            </span>
            <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-amber-200 border border-amber-400/30">
              Python & C++
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
