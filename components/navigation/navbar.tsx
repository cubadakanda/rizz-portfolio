"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LanguageToggle, useLanguage } from "@/components/i18n/language-provider";
import { getSiteData } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang } = useLanguage();
  const { site, ui } = getSiteData(lang);

  const navLinks = [
    { label: ui.nav.about, href: "#about" },
    { label: ui.nav.skills, href: "#skills" },
    { label: ui.nav.work, href: "#work" },
    { label: ui.nav.experience, href: "#experience" },
    { label: ui.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-world)]/85 border-b border-[var(--border-world)] backdrop-blur-md py-4 shadow-sm"
          : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-8">
        {/* Brand */}
        <a
          href="#hero"
          className="font-mono text-sm font-semibold tracking-wider text-[var(--text-world)] transition-colors"
          aria-label={`${site.name} portfolio home`}
        >
          {site.name.toUpperCase()}
          <span className="text-[var(--accent-world)]">.DEV</span>
        </a>

        {/* Desktop Navigation + Language Switcher */}
        <div className="hidden items-center gap-6 md:flex">
          <nav className="flex items-center gap-7 text-xs font-medium text-[var(--text-world)]/75" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--text-world)] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <LanguageToggle />
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-8 w-8 items-center justify-center text-[var(--text-world)]"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[var(--border-world)] bg-[var(--bg-world)] px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-medium text-[var(--text-world)]">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[var(--accent-world)] transition"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
