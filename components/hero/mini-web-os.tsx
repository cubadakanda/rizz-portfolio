"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Terminal,
  Code2,
  Folder,
  FileText,
  Clock,
  Laptop,
  MessageCircle,
} from "lucide-react";
import { site } from "@/data/site";

type ActiveWindow = "code" | "terminal" | "finder";

export function MiniWebOs() {
  const [activeWin, setActiveWin] = useState<ActiveWindow>("code");
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "$ rizz-cli --status",
    "● Node: ITENAS Bandung (Informatics Sem. 7)",
    "● Ex-Intern: PT. Dirgantara Indonesia (Persero)",
    "● Stack: Next.js 16 • TypeScript • Laravel 12 • Docker",
    "✔ System operational & open for remote work.",
  ]);
  const [timeStr, setTimeStr] = useState<string>("10:12 AM");

  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      setTimeStr(
        d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " WIB"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleRunCommand = (cmd: string) => {
    if (cmd === "whoami") {
      setTerminalOutput((prev) => [
        ...prev,
        "$ whoami",
        "Parisan Apro — Full-Stack Developer & Ex-Intern PTDI",
      ]);
    } else if (cmd === "build") {
      setTerminalOutput((prev) => [
        ...prev,
        "$ npm run build",
        "✔ TypeScript 0 errors • Production routes optimized [100% OK]",
      ]);
    } else if (cmd === "ptdi") {
      setTerminalOutput((prev) => [
        ...prev,
        "$ audit --scope ptdi-vapt",
        "✔ Laravel 12 Portal + VAPT Security Remediation verified.",
      ]);
    }
  };

  return (
    <div className="relative w-full rounded-2xl border border-blue-400/30 bg-[#090e24]/90 p-3 sm:p-4 backdrop-blur-2xl shadow-[0_25px_60px_rgba(0,0,0,0.6),0_0_40px_rgba(59,130,246,0.2)] font-sans">
      {/* Background Ambient Glow */}
      <div className="absolute -inset-[1px] -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/30 via-indigo-500/20 to-purple-500/30 blur-sm opacity-80" />

      {/* ========================================================
          MENU BAR
          ======================================================== */}
      <div className="flex items-center justify-between rounded-t-xl border-b border-blue-900/40 bg-[#060a18]/90 px-3 py-1.5 font-mono text-[10px] text-zinc-300">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-cyan-300">
            <Laptop className="h-3.5 w-3.5 text-cyan-400" />
            <span>RizzOS v2.6</span>
          </div>
          <span className="hidden sm:inline text-zinc-500">|</span>
          <span className="hidden sm:inline text-blue-200/80">Arch / Full-Stack Workspace</span>
        </div>

        <div className="flex items-center gap-3 text-zinc-400">
          <span className="hidden sm:inline text-emerald-400 font-medium">● Remote Ready</span>
          <span className="flex items-center gap-1 text-zinc-300">
            <Clock className="h-3 w-3 text-cyan-400" />
            <span suppressHydrationWarning>{timeStr}</span>
          </span>
        </div>
      </div>

      {/* ========================================================
          DESKTOP WORKSPACE / WINDOW CONTAINER
          ======================================================== */}
      <div className="relative h-[250px] sm:h-[265px] w-full overflow-hidden rounded-b-xl border border-t-0 border-blue-950 bg-[#050816]/95 p-3 flex flex-col justify-between">
        {/* Render Active Window */}
        <AnimatePresence mode="wait">
          {activeWin === "code" && (
            <motion.div
              key="code"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="h-full w-full rounded-lg border border-blue-900/50 bg-[#090f26]/90 flex flex-col overflow-hidden shadow-lg"
            >
              {/* Window Titlebar */}
              <div className="flex items-center justify-between bg-[#0b1433] px-3 py-1.5 border-b border-blue-900/40">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono text-[10px] text-cyan-300 flex items-center gap-1">
                    <Code2 className="h-3 w-3" />
                    <span>profile.tsx — Code Studio</span>
                  </span>
                </div>
                <span className="font-mono text-[9px] text-zinc-500">TypeScript</span>
              </div>

              {/* Window Code Viewport */}
              <div className="p-3 font-mono text-[11px] leading-relaxed text-zinc-300 space-y-0.5 overflow-x-auto">
                <div>
                  <span className="text-purple-400">export const</span>{" "}
                  <span className="text-blue-300">developer</span> = &#123;
                </div>
                <div className="pl-4">
                  name: <span className="text-emerald-300">"{site.name}"</span>,
                </div>
                <div className="pl-4">
                  experience: <span className="text-emerald-300">"Ex-Intern @ PT. Dirgantara Indonesia"</span>,
                </div>
                <div className="pl-4">
                  stack: <span className="text-amber-300">["Next.js", "TypeScript", "Laravel 12", "Python"]</span>,
                </div>
                <div className="pl-4">
                  focus: <span className="text-cyan-300">"Full-Stack Web & VAPT Security"</span>,
                </div>
                <div className="pl-4">
                  github: <span className="text-violet-300">"@cubadakanda"</span>
                </div>
                <div>&#125;;</div>
              </div>
            </motion.div>
          )}

          {activeWin === "terminal" && (
            <motion.div
              key="terminal"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="h-full w-full rounded-lg border border-blue-900/50 bg-[#060a1a]/95 flex flex-col overflow-hidden shadow-lg"
            >
              {/* Terminal Titlebar */}
              <div className="flex items-center justify-between bg-[#091024] px-3 py-1.5 border-b border-blue-900/40">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1">
                    <Terminal className="h-3 w-3" />
                    <span>bash — ~/projects</span>
                  </span>
                </div>

                {/* Interactive command shortcuts */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleRunCommand("whoami")}
                    className="rounded bg-blue-950 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300 hover:bg-blue-900 border border-blue-800"
                  >
                    whoami
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunCommand("build")}
                    className="rounded bg-blue-950 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300 hover:bg-blue-900 border border-blue-800"
                  >
                    build
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunCommand("ptdi")}
                    className="rounded bg-blue-950 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300 hover:bg-blue-900 border border-emerald-800"
                  >
                    ptdi
                  </button>
                </div>
              </div>

              {/* Terminal Logs */}
              <div className="p-3 font-mono text-[10px] text-zinc-300 space-y-1 overflow-y-auto max-h-[140px]">
                {terminalOutput.map((out, idx) => (
                  <div
                    key={idx}
                    className={
                      out.startsWith("$")
                        ? "text-cyan-300 font-bold"
                        : out.startsWith("✔")
                        ? "text-emerald-400"
                        : "text-zinc-300"
                    }
                  >
                    {out}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeWin === "finder" && (
            <motion.div
              key="finder"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="h-full w-full rounded-lg border border-blue-900/50 bg-[#090f26]/90 flex flex-col overflow-hidden shadow-lg"
            >
              {/* Finder Titlebar */}
              <div className="flex items-center justify-between bg-[#0b1433] px-3 py-1.5 border-b border-blue-900/40">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </div>
                  <span className="font-mono text-[10px] text-amber-300 flex items-center gap-1">
                    <Folder className="h-3 w-3" />
                    <span>Workspace — Projects & CV</span>
                  </span>
                </div>
              </div>

              {/* Finder Grid */}
              <div className="p-3 grid grid-cols-3 gap-2 font-mono text-[10px] text-zinc-300">
                <a
                  href="#work"
                  className="flex flex-col items-center gap-1 rounded-lg border border-blue-900/30 bg-[#070b1c]/80 p-2 text-center hover:border-cyan-400/50 transition cursor-pointer"
                >
                  <Folder className="h-6 w-6 text-cyan-400" />
                  <span className="truncate w-full font-semibold">PTDI-Portal</span>
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1 rounded-lg border border-blue-900/30 bg-[#070b1c]/80 p-2 text-center hover:border-cyan-400/50 transition cursor-pointer"
                >
                  <Folder className="h-6 w-6 text-indigo-400" />
                  <span className="truncate w-full font-semibold">Orizzdev-Hub</span>
                </a>
                <a
                  href={site.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1 rounded-lg border border-blue-900/30 bg-[#070b1c]/80 p-2 text-center hover:border-emerald-400/50 transition cursor-pointer"
                >
                  <FileText className="h-6 w-6 text-emerald-400" />
                  <span className="truncate w-full font-semibold">CV-Parisan.pdf</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========================================================
            INTERACTIVE FLOATING DOCK
            ======================================================== */}
        <div className="mx-auto mt-2 flex items-center gap-2 rounded-xl border border-blue-800/40 bg-[#080f28]/95 px-3 py-1.5 shadow-2xl backdrop-blur-md">
          {/* Code Studio App */}
          <motion.button
            whileHover={{ scale: 1.25, y: -4 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setActiveWin("code")}
            className={`relative flex h-8 w-8 items-center justify-center rounded-lg border transition-all ${
              activeWin === "code"
                ? "border-cyan-400 bg-cyan-500/20 text-cyan-300 shadow-[0_0_10px_#38bdf8]"
                : "border-blue-900/60 bg-blue-950/60 text-zinc-400 hover:text-white"
            }`}
            title="Code Studio"
          >
            <Code2 className="h-4 w-4" />
            {activeWin === "code" && (
              <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-cyan-400" />
            )}
          </motion.button>

          {/* Terminal App */}
          <motion.button
            whileHover={{ scale: 1.25, y: -4 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setActiveWin("terminal")}
            className={`relative flex h-8 w-8 items-center justify-center rounded-lg border transition-all ${
              activeWin === "terminal"
                ? "border-emerald-400 bg-emerald-500/20 text-emerald-300 shadow-[0_0_10px_#34d399]"
                : "border-blue-900/60 bg-blue-950/60 text-zinc-400 hover:text-white"
            }`}
            title="Terminal"
          >
            <Terminal className="h-4 w-4" />
            {activeWin === "terminal" && (
              <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-emerald-400" />
            )}
          </motion.button>

          {/* Finder / Projects App */}
          <motion.button
            whileHover={{ scale: 1.25, y: -4 }}
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => setActiveWin("finder")}
            className={`relative flex h-8 w-8 items-center justify-center rounded-lg border transition-all ${
              activeWin === "finder"
                ? "border-amber-400 bg-amber-500/20 text-amber-300 shadow-[0_0_10px_#fbbf24]"
                : "border-blue-900/60 bg-blue-950/60 text-zinc-400 hover:text-white"
            }`}
            title="Finder"
          >
            <Folder className="h-4 w-4" />
            {activeWin === "finder" && (
              <span className="absolute -bottom-1 h-1 w-1 rounded-full bg-amber-400" />
            )}
          </motion.button>

          <div className="h-5 w-[1px] bg-blue-900/60 mx-0.5" />

          {/* WhatsApp Direct Action */}
          <motion.a
            whileHover={{ scale: 1.25, y: -4 }}
            whileTap={{ scale: 0.95 }}
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-950/60 text-emerald-400 hover:text-white transition"
            title="Chat via WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </motion.a>
        </div>
      </div>
    </div>
  );
}
