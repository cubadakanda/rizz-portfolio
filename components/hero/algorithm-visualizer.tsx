"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Play,
  RotateCcw,
  Sparkles,
  GitBranch,
  BarChart3,
  Check,
  Search,
  Code2,
} from "lucide-react";

type VisualizerMode = "sort" | "tree";

interface TreeNode {
  value: number;
  label: string;
  left?: TreeNode;
  right?: TreeNode;
  x: number;
  y: number;
}

const initialArray = [42, 85, 19, 95, 34, 68, 12, 55, 78, 26, 62];

export function AlgorithmVisualizer() {
  const [mode, setMode] = useState<VisualizerMode>("sort");
  const [array, setArray] = useState<number[]>(initialArray);
  const [activeIndices, setActiveIndices] = useState<number[]>([]);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  const [isSorting, setIsSorting] = useState(false);
  const [stepCount, setStepCount] = useState(0);

  // Tree mode state
  const [activeTreeNode, setActiveTreeNode] = useState<number | null>(null);
  const [isTraversing, setIsTraversing] = useState(false);

  const isSortingRef = useRef(false);

  // Reset / Shuffle Array
  const handleShuffle = () => {
    if (isSorting) return;
    const shuffled = Array.from({ length: 11 }, () => Math.floor(Math.random() * 85) + 15);
    setArray(shuffled);
    setActiveIndices([]);
    setSortedIndices([]);
    setStepCount(0);
  };

  // Animated Bubble/Quick Sort implementation with async delays
  const handleRunSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    isSortingRef.current = true;
    setSortedIndices([]);
    let steps = 0;

    const arr = [...array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isSortingRef.current) break;
        setActiveIndices([j, j + 1]);
        steps++;
        setStepCount(steps);

        await new Promise((r) => setTimeout(r, 140));

        if (arr[j] > arr[j + 1]) {
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
        }
      }
      setSortedIndices((prev) => [...prev, n - i - 1]);
    }
    setSortedIndices(Array.from({ length: n }, (_, idx) => idx));
    setActiveIndices([]);
    setIsSorting(false);
    isSortingRef.current = false;
  };

  // Binary Search Tree traversal simulation
  const handleRunTreeTraversal = async () => {
    if (isTraversing) return;
    setIsTraversing(true);
    const traversalOrder = [50, 25, 12, 38, 75, 62, 90];

    for (const val of traversalOrder) {
      setActiveTreeNode(val);
      await new Promise((r) => setTimeout(r, 450));
    }
    await new Promise((r) => setTimeout(r, 300));
    setActiveTreeNode(null);
    setIsTraversing(false);
  };

  useEffect(() => {
    return () => {
      isSortingRef.current = false;
    };
  }, []);

  return (
    <div className="relative w-full rounded-2xl border border-blue-400/30 bg-[#090f26]/90 p-4 sm:p-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_30px_rgba(59,130,246,0.15)] font-sans">
      {/* Background Ambient Glow */}
      <div className="absolute -inset-[1px] -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/30 via-indigo-500/20 to-purple-500/30 blur-sm opacity-80" />

      {/* ========================================================
          TOP TITLEBAR & MODE SWITCHER
          ======================================================== */}
      <div className="flex flex-wrap items-center justify-between border-b border-blue-900/40 pb-3 mb-4 gap-2">
        <div className="flex items-center gap-2">
          {/* Window dots */}
          <div className="flex items-center gap-1.5 pr-2 border-r border-blue-900/40">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/90 shadow-[0_0_6px_#f43f5e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/90 shadow-[0_0_6px_#f59e0b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90 shadow-[0_0_6px_#10b981]" />
          </div>

          {/* Mode Selector */}
          <div className="flex items-center gap-1 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setMode("sort")}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition ${
                mode === "sort"
                  ? "bg-blue-600/30 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(56,189,248,0.2)] font-semibold"
                  : "text-blue-200/60 hover:text-white"
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Sorting Algorithm</span>
            </button>

            <button
              type="button"
              onClick={() => setMode("tree")}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium transition ${
                mode === "tree"
                  ? "bg-blue-600/30 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(56,189,248,0.2)] font-semibold"
                  : "text-blue-200/60 hover:text-white"
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>Binary Tree (BST)</span>
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {mode === "sort" ? (
            <>
              <button
                type="button"
                onClick={handleShuffle}
                disabled={isSorting}
                className="flex items-center gap-1 rounded bg-blue-950/60 hover:bg-blue-900/60 text-blue-200 px-2.5 py-1 font-mono text-[11px] border border-blue-800/40 transition disabled:opacity-40"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Shuffle</span>
              </button>
              <button
                type="button"
                onClick={handleRunSort}
                disabled={isSorting}
                className="flex items-center gap-1 rounded bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-3 py-1 font-mono text-[11px] font-bold shadow-[0_0_12px_rgba(56,189,248,0.4)] transition disabled:opacity-50"
              >
                <Play className={`h-3 w-3 ${isSorting ? "animate-spin" : ""}`} />
                <span>{isSorting ? "Sorting..." : "Run Sort"}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRunTreeTraversal}
              disabled={isTraversing}
              className="flex items-center gap-1 rounded bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-3 py-1 font-mono text-[11px] font-bold shadow-[0_0_12px_rgba(52,211,153,0.4)] transition disabled:opacity-50"
            >
              <Search className={`h-3 w-3 ${isTraversing ? "animate-pulse" : ""}`} />
              <span>{isTraversing ? "Traversing..." : "Traverse BST"}</span>
            </button>
          )}
        </div>
      </div>

      {/* ========================================================
          CANVAS VIEWPORT
          ======================================================== */}
      <div className="relative h-[230px] sm:h-[250px] w-full overflow-hidden rounded-xl border border-blue-950 bg-[#060a1a]/85 p-3 flex flex-col justify-end">
        {mode === "sort" ? (
          /* ==================== SORTING BARS VISUALIZER ==================== */
          <div className="flex h-full items-end justify-between gap-1.5 sm:gap-2 px-2 pb-2">
            {array.map((val, idx) => {
              const isComparing = activeIndices.includes(idx);
              const isSorted = sortedIndices.includes(idx);

              const barColor = isComparing
                ? "bg-amber-400 shadow-[0_0_12px_#fbbf24]"
                : isSorted
                ? "bg-gradient-to-t from-emerald-500 to-teal-400 shadow-[0_0_8px_#34d399]"
                : "bg-gradient-to-t from-blue-600 to-cyan-400 shadow-[0_0_6px_#38bdf8]";

              return (
                <div key={idx} className="flex flex-1 flex-col items-center gap-1">
                  <span className="font-mono text-[9px] text-zinc-400 font-semibold">{val}</span>
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    style={{ height: `${(val / 100) * 160}px` }}
                    className={`w-full rounded-t-md ${barColor} transition-colors duration-150`}
                  />
                  <span className="font-mono text-[8px] text-zinc-600">[{idx}]</span>
                </div>
              );
            })}
          </div>
        ) : (
          /* ==================== BINARY SEARCH TREE VISUALIZER ==================== */
          <div className="relative h-full w-full flex items-center justify-center">
            {/* SVG Connecting Branches */}
            <svg className="absolute inset-0 h-full w-full pointer-events-none">
              {/* Root 50 -> Left 25 & Right 75 */}
              <line x1="50%" y1="20%" x2="25%" y2="50%" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
              <line x1="50%" y1="20%" x2="75%" y2="50%" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
              {/* Node 25 -> 12 & 38 */}
              <line x1="25%" y1="50%" x2="12%" y2="82%" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
              <line x1="25%" y1="50%" x2="38%" y2="82%" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
              {/* Node 75 -> 62 & 90 */}
              <line x1="75%" y1="50%" x2="62%" y2="82%" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
              <line x1="75%" y1="50%" x2="88%" y2="82%" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="2" />
            </svg>

            {/* Tree Nodes */}
            {[
              { val: 50, x: 50, y: 20, level: "Root" },
              { val: 25, x: 25, y: 50, level: "L1" },
              { val: 75, x: 75, y: 50, level: "L1" },
              { val: 12, x: 12, y: 82, level: "L2" },
              { val: 38, x: 38, y: 82, level: "L2" },
              { val: 62, x: 62, y: 82, level: "L2" },
              { val: 90, x: 88, y: 82, level: "L2" },
            ].map((node) => {
              const isActive = activeTreeNode === node.val;
              return (
                <motion.div
                  key={node.val}
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                  animate={{
                    scale: isActive ? 1.3 : 1,
                  }}
                  className={`absolute z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border font-mono text-xs font-bold transition-all ${
                    isActive
                      ? "border-emerald-300 bg-emerald-500 text-zinc-950 shadow-[0_0_16px_#34d399]"
                      : "border-blue-500/40 bg-[#0e163b] text-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.2)]"
                  }`}
                >
                  {node.val}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ========================================================
          BOTTOM COMPLEXITY & RUNTIME TELEMETRY
          ======================================================== */}
      <div className="mt-3.5 rounded-xl border border-blue-900/40 bg-[#0a1128]/80 p-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
        {mode === "sort" ? (
          <>
            <div className="flex items-center gap-3 text-zinc-400">
              <span>
                Algoritma: <strong className="text-cyan-300">Quick / Bubble Sort</strong>
              </span>
              <span>•</span>
              <span>
                Steps: <strong className="text-emerald-400">{stepCount} ops</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-blue-950 px-2 py-0.5 text-blue-200 border border-blue-800/40">
                Time: O(n log n)
              </span>
              <span className="rounded bg-indigo-950 px-2 py-0.5 text-indigo-200 border border-indigo-800/40">
                Space: O(1)
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-3 text-zinc-400">
              <span>
                Struktur: <strong className="text-emerald-300">Binary Search Tree (BST)</strong>
              </span>
              <span>•</span>
              <span>
                Traversal: <strong className="text-cyan-300">In-Order / Level Order</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-emerald-950 px-2 py-0.5 text-emerald-200 border border-emerald-800/40">
                Search: O(log n)
              </span>
              <span className="rounded bg-teal-950 px-2 py-0.5 text-teal-200 border border-teal-800/40">
                Height: O(h)
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
