"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function HeroScrollController() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const heroEl = document.getElementById("hero");
    const headlineEl = document.getElementById("hero-headline-container");
    const sceneEl = document.getElementById("hero-3d-container");
    const panelsEl = document.getElementById("hero-floating-panels");
    const indicatorEl = document.getElementById("hero-scroll-indicator");

    if (!heroEl) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      if (headlineEl) {
        tl.to(
          headlineEl,
          {
            y: -50,
            opacity: 0.35,
            ease: "none",
          },
          0
        );
      }

      if (sceneEl) {
        tl.to(
          sceneEl,
          {
            x: 60,
            scale: 0.95,
            opacity: 0.4,
            ease: "none",
          },
          0
        );
      }

      if (panelsEl) {
        tl.to(
          panelsEl,
          {
            y: -30,
            opacity: 0,
            ease: "none",
          },
          0
        );
      }

      if (indicatorEl) {
        tl.to(
          indicatorEl,
          {
            opacity: 0,
            y: 20,
            ease: "none",
          },
          0
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
