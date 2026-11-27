"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, MessageCircle, Phone, MapPin } from "lucide-react";
import { CanvasWrapper } from "@/components/three/canvas-wrapper";
import { FinalScene } from "@/components/three/final-scene";
import { useLanguage } from "@/components/i18n/language-provider";
import { getSiteData } from "@/data/site";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const { lang } = useLanguage();
  const { site, ui } = getSiteData(lang);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      className="relative isolate min-h-screen px-6 pt-28 pb-16 md:pt-36 md:px-8 border-t border-[var(--border-world)] transition-colors duration-500 overflow-hidden flex flex-col justify-between"
    >
      <div className="mx-auto max-w-6xl w-full">
        {/* World Header */}
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-[var(--accent-world)]/60 mb-12">
          <span>06 — FINAL SCENE</span>
          <span>/</span>
          <span>NIGHT UNIVERSE</span>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
          {/* Left: Statement & Actions */}
          <div className="space-y-8">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.08]">
              {ui.contact.heading}
            </h2>
            <p className="text-base leading-relaxed text-zinc-400 sm:text-lg max-w-lg">
              {ui.contact.subtitle}
            </p>

            {/* Direct Contact Info */}
            <div className="space-y-2 text-xs font-mono text-zinc-400 pt-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>{site.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>{site.phone}</span>
              </div>
            </div>

            {/* Email, WhatsApp & Copy Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <span>{site.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 px-4 py-3 text-xs font-semibold text-white transition shadow-sm"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-world)] bg-white/[0.04] px-4 py-3 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">{ui.contact.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{ui.contact.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Final Returning 3D Geometry in Stars */}
          <div className="relative h-[320px] w-full sm:h-[380px] lg:h-[420px]">
            <CanvasWrapper>
              <FinalScene />
            </CanvasWrapper>
          </div>
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="mt-20 border-t border-[var(--border-world)] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-500 max-w-6xl mx-auto w-full">
        <span>{site.name} — {ui.contact.footerRole} @ {site.university}</span>
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
      </footer>
    </section>
  );
}
