"use client";

import { useState, useRef, MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  FileCode2,
  Database,
  Terminal,
  FileJson,
  Copy,
  Check,
  Play,
  Sparkles,
} from "lucide-react";
import { site } from "@/data/site";

type TabId = "developer" | "database" | "terminal" | "skills";

interface TabItem {
  id: TabId;
  label: string;
  icon: typeof FileCode2;
  language: string;
}

const tabs: TabItem[] = [
  { id: "developer", label: "developer.ts", icon: FileCode2, language: "typescript" },
  { id: "database", label: "database.sql", icon: Database, language: "sql" },
  { id: "terminal", label: "terminal.sh", icon: Terminal, language: "bash" },
  { id: "skills", label: "skills.json", icon: FileJson, language: "json" },
];

export function GlassIde() {
  const [activeTab, setActiveTab] = useState<TabId>("developer");
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 2.5D Mouse Parallax & Tilt Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 25,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 25,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const getCodeSnippet = () => {
    switch (activeTab) {
      case "developer":
        return `// Developer Profile & Informatics Focus
interface EngineerProfile {
  name: string;
  major: string;
  university: string;
  status: "Active Student" | "Full-Stack Builder";
  focus: string[];
}

export const parisan: EngineerProfile = {
  name: "${site.name}",
  major: "${site.major}",
  university: "${site.university}",
  status: "Full-Stack Builder",
  focus: [
    "Software Engineering & Architecture",
    "Web Applications (Next.js 16 & Laravel)",
    "Relational Database (MySQL / HeidiSQL)"
  ]
};`;
      case "database":
        return `-- MySQL / HeidiSQL Relational Schema & Query
SELECT 
  s.student_name,
  s.program,
  p.project_name,
  p.budget_allocated,
  p.tech_stack
FROM students s
JOIN hmif_projects p ON s.student_id = p.lead_id
WHERE s.campus = 'ITENAS Bandung'
  AND p.status = 'COMPLETED'
ORDER BY p.created_at DESC;`;
      case "terminal":
        return `$ npm run build
✔ Validating TypeScript types... [0 errors]
✔ Compiling Next.js 16 App Router...
✔ Connecting to MySQL Database @ itenas-cluster... [OK]
✔ Initializing HMIF IoT Smart Trash Bin Service... [OK]
● Ready on http://localhost:3000 (100% production ready)`;
      case "skills":
        return `{
  "languages": ["Python", "PHP", "C++", "TypeScript", "SQL"],
  "frameworks": ["Next.js 16", "Laravel", "React 19", "Tailwind CSS"],
  "databases": ["MySQL", "HeidiSQL", "PostgreSQL"],
  "tools": ["Git", "GitHub", "VS Code", "Microsoft Office", "Canva", "Figma"]
}`;
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getCodeSnippet());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRunSimulation = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 1200);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full rounded-2xl border border-blue-400/30 bg-[#0c132c]/85 p-1 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.15)] transition-shadow duration-300"
    >
      {/* Dynamic Ambient Glass Border Glow */}
      <div className="absolute -inset-[1px] -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/30 via-indigo-500/20 to-purple-500/30 blur-sm opacity-80" />

      {/* Main Terminal Window */}
      <div className="overflow-hidden rounded-xl bg-[#080d1f]/95">
        {/* ========================================================
            TOP WINDOW TITLEBAR & TABS
            ======================================================== */}
        <div className="flex flex-wrap items-center justify-between border-b border-blue-900/40 bg-[#091026]/90 px-3 py-2.5 gap-2">
          {/* macOS Control Dots */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 pr-2 border-r border-blue-900/40">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80 shadow-[0_0_6px_#f43f5e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80 shadow-[0_0_6px_#f59e0b]" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80 shadow-[0_0_6px_#10b981]" />
            </div>

            {/* Clickable File Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                      isActive
                        ? "bg-blue-600/30 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(56,189,248,0.2)]"
                        : "text-blue-200/60 hover:bg-blue-900/30 hover:text-white"
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Window Status & Actions */}
          <div className="flex items-center gap-2 font-mono text-[10px]">
            {activeTab === "terminal" ? (
              <button
                type="button"
                onClick={handleRunSimulation}
                className="flex items-center gap-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 px-2 py-0.5 border border-emerald-500/40 transition"
              >
                <Play className={`h-2.5 w-2.5 ${isRunning ? "animate-spin" : ""}`} />
                <span>{isRunning ? "Running..." : "Run"}</span>
              </button>
            ) : (
              <span className="hidden sm:inline-flex items-center gap-1 text-emerald-400 font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                ONLINE
              </span>
            )}

            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 rounded bg-blue-950/60 hover:bg-blue-900/60 text-blue-200 px-2 py-1 border border-blue-800/40 transition"
              aria-label="Copy code snippet"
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

        {/* ========================================================
            CODE / TERMINAL VIEWPORT WITH SYNTAX HIGHLIGHTING
            ======================================================== */}
        <div className="relative p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto min-h-[290px] flex flex-col justify-between">
          {/* Render Active Tab Content */}
          {activeTab === "developer" && (
            <div className="space-y-1 text-zinc-300">
              <div className="text-zinc-500 italic">// Developer Profile & Informatics Focus</div>
              <div>
                <span className="text-purple-400">interface</span>{" "}
                <span className="text-amber-300">EngineerProfile</span> &#123;
              </div>
              <div className="pl-4 space-y-0.5 text-zinc-400">
                <div>name: <span className="text-blue-300">string</span>;</div>
                <div>major: <span className="text-blue-300">string</span>;</div>
                <div>university: <span className="text-blue-300">string</span>;</div>
                <div>status: <span className="text-emerald-300">"Active Student"</span> | <span className="text-emerald-300">"Full-Stack Builder"</span>;</div>
                <div>focus: <span className="text-blue-300">string[]</span>;</div>
              </div>
              <div>&#125;</div>
              <div className="pt-2">
                <span className="text-purple-400">export const</span>{" "}
                <span className="text-blue-300">parisan</span>:{" "}
                <span className="text-amber-300">EngineerProfile</span> = &#123;
              </div>
              <div className="pl-4 space-y-0.5">
                <div>name: <span className="text-emerald-300">"{site.name}"</span>,</div>
                <div>major: <span className="text-emerald-300">"{site.major}"</span>,</div>
                <div>university: <span className="text-emerald-300">"{site.university}"</span>,</div>
                <div>status: <span className="text-cyan-300">"Full-Stack Builder"</span>,</div>
                <div>focus: [</div>
                <div className="pl-4 text-violet-300">"Software Engineering & Architecture",</div>
                <div className="pl-4 text-violet-300">"Web Applications (Next.js 16 & Laravel)",</div>
                <div className="pl-4 text-violet-300">"Relational Database (MySQL / HeidiSQL)"</div>
                <div>]</div>
              </div>
              <div>&#125;;</div>
            </div>
          )}

          {activeTab === "database" && (
            <div className="space-y-1 text-zinc-300">
              <div className="text-zinc-500 italic">-- MySQL / HeidiSQL Relational Schema & Query</div>
              <div><span className="text-purple-400 font-bold">SELECT</span></div>
              <div className="pl-4 text-cyan-300 space-y-0.5">
                <div>s.student_name,</div>
                <div>s.program,</div>
                <div>p.project_name,</div>
                <div>p.budget_allocated,</div>
                <div>p.tech_stack</div>
              </div>
              <div><span className="text-purple-400 font-bold">FROM</span> <span className="text-blue-300">students</span> s</div>
              <div><span className="text-purple-400 font-bold">JOIN</span> <span className="text-blue-300">hmif_projects</span> p <span className="text-purple-400 font-bold">ON</span> s.student_id = p.lead_id</div>
              <div><span className="text-purple-400 font-bold">WHERE</span> s.campus = <span className="text-emerald-300">'ITENAS Bandung'</span></div>
              <div className="pl-4"><span className="text-purple-400 font-bold">AND</span> p.status = <span className="text-emerald-300">'COMPLETED'</span></div>
              <div><span className="text-purple-400 font-bold">ORDER BY</span> p.created_at <span className="text-purple-400 font-bold">DESC</span>;</div>
            </div>
          )}

          {activeTab === "terminal" && (
            <div className="space-y-2 text-zinc-300">
              <div className="text-zinc-400 flex items-center gap-2">
                <span className="text-cyan-400 font-bold">$</span>
                <span>npm run build</span>
              </div>
              <div className="text-emerald-400">✔ Validating TypeScript types... [0 errors]</div>
              <div className="text-blue-300">✔ Compiling Next.js 16 App Router... [Fast Refresh]</div>
              <div className="text-emerald-400">✔ Connecting to MySQL Database @ itenas-cluster... [OK]</div>
              <div className="text-emerald-400">✔ Initializing HMIF IoT Smart Trash Bin Service... [OK]</div>
              <div className="pt-2 flex items-center gap-2 text-cyan-300 font-semibold">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                <span>● Ready on http://localhost:3000 (100% production ready)</span>
              </div>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-1 text-zinc-300">
              <div>&#123;</div>
              <div className="pl-4 space-y-0.5">
                <div>
                  <span className="text-blue-300">"languages"</span>: [
                  <span className="text-emerald-300">"Python"</span>,{" "}
                  <span className="text-emerald-300">"PHP"</span>,{" "}
                  <span className="text-emerald-300">"C++"</span>,{" "}
                  <span className="text-emerald-300">"TypeScript"</span>,{" "}
                  <span className="text-emerald-300">"SQL"</span>],
                </div>
                <div>
                  <span className="text-blue-300">"frameworks"</span>: [
                  <span className="text-emerald-300">"Next.js 16"</span>,{" "}
                  <span className="text-emerald-300">"Laravel"</span>,{" "}
                  <span className="text-emerald-300">"React 19"</span>,{" "}
                  <span className="text-emerald-300">"Tailwind CSS"</span>],
                </div>
                <div>
                  <span className="text-blue-300">"databases"</span>: [
                  <span className="text-emerald-300">"MySQL"</span>,{" "}
                  <span className="text-emerald-300">"HeidiSQL"</span>,{" "}
                  <span className="text-emerald-300">"PostgreSQL"</span>],
                </div>
                <div>
                  <span className="text-blue-300">"tools"</span>: [
                  <span className="text-emerald-300">"Git"</span>,{" "}
                  <span className="text-emerald-300">"GitHub"</span>,{" "}
                  <span className="text-emerald-300">"VS Code"</span>,{" "}
                  <span className="text-emerald-300">"Canva"</span>,{" "}
                  <span className="text-emerald-300">"Figma"</span>]
                </div>
              </div>
              <div>&#125;</div>
            </div>
          )}

          {/* Bottom Terminal Statusbar */}
          <div className="mt-4 pt-3 border-t border-blue-900/40 flex flex-wrap items-center justify-between gap-2 text-[10px] text-zinc-500 font-mono">
            <div className="flex items-center gap-3">
              <span className="text-cyan-400">UTF-8</span>
              <span>•</span>
              <span className="text-blue-300">{tabs.find((t) => t.id === activeTab)?.language.toUpperCase()}</span>
              <span>•</span>
              <span className="text-zinc-400">Spaces: 2</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <Sparkles className="h-3 w-3" />
              <span>Informatics Workspace • ITENAS</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
