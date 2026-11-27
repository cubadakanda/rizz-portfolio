"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteThemes } from "@/data/site";

export function ThemeController() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const applyTheme = (theme: typeof siteThemes.hero) => {
      const root = document.documentElement;
      gsap.to(root, {
        "--bg-world": theme.background,
        "--text-world": theme.foreground,
        "--accent-world": theme.accent,
        "--border-world": theme.border,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    const sections = [
      { id: "hero", theme: siteThemes.hero },
      { id: "about", theme: siteThemes.about },
      { id: "skills", theme: siteThemes.skills },
      { id: "work", theme: siteThemes.work },
      { id: "experience", theme: siteThemes.experience },
      { id: "contact", theme: siteThemes.contact },
    ];

    const ctx = gsap.context(() => {
      sections.forEach(({ id, theme }) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onEnter: () => applyTheme(theme),
          onEnterBack: () => applyTheme(theme),
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
