import { Navbar } from "@/components/navigation/navbar";
import { HeroSection } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { SkillsSection } from "@/components/sections/skills";
import { WorkSection } from "@/components/sections/work";
import { ExperienceSection } from "@/components/sections/experience";
import { ContactSection } from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Dynamic Navbar */}
      <Navbar />

      {/* World 01 — Dark Digital */}
      <HeroSection />

      {/* World 02 — Editorial Paper */}
      <AboutSection />

      {/* World 03 — Tech Blueprint */}
      <SkillsSection />

      {/* World 04 — Creative Burgundy */}
      <WorkSection />

      {/* World 05 — Archive Timeline */}
      <ExperienceSection />

      {/* World 06 — Final Night */}
      <ContactSection />
    </main>
  );
}
