"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { Globe } from "lucide-react";

export type Lang = "id" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  toggleLang: () => {},
});

const STORAGE_KEY = "parisan-portfolio-lang";

/** Provides reactive ID/EN language state persisted in localStorage. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restrictions
    }
  };

  const toggleLang = () => {
    setLang(lang === "id" ? "en" : "id");
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** Returns current portfolio language and switchers. */
export function useLanguage() {
  return useContext(LanguageContext);
}

/** Compact pill switcher allowing visitors to toggle between ID and EN. */
export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center gap-1 rounded-full border border-[var(--border-world)] bg-white/[0.06] p-0.5 font-mono text-[11px] backdrop-blur-sm ${className}`}
    >
      <Globe className="ml-1.5 mr-0.5 h-3 w-3 text-[var(--accent-world)]" />
      <button
        type="button"
        onClick={() => setLang("id")}
        className={`rounded-full px-2 py-0.5 transition-all ${
          lang === "id"
            ? "bg-[var(--accent-world)] font-bold text-zinc-950 shadow-sm"
            : "text-[var(--text-world)]/70 hover:text-[var(--text-world)]"
        }`}
        aria-pressed={lang === "id"}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-full px-2 py-0.5 transition-all ${
          lang === "en"
            ? "bg-[var(--accent-world)] font-bold text-zinc-950 shadow-sm"
            : "text-[var(--text-world)]/70 hover:text-[var(--text-world)]"
        }`}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
    </div>
  );
}
