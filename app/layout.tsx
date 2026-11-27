import type { Metadata, Viewport } from "next";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { ThemeController } from "@/components/motion/theme-controller";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { SectionIndicator } from "@/components/navigation/section-indicator";
import { ScrollProgress } from "@/components/scroll-progress";
import { site } from "@/data/site";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: `${site.name} — Mahasiswa Informatika ITENAS Bandung & Web Developer`,
  description:
    "Portfolio profesional Parisan Apro, Mahasiswa Informatika di Institut Teknologi Nasional (ITENAS) Bandung dengan minat pada sistem informasi, pengolahan data, dan pengembangan aplikasi web.",
  keywords: [
    "Parisan Apro",
    "Informatika ITENAS",
    "ITENAS Bandung",
    "Mahasiswa Informatika",
    "Web Developer",
    "Laravel",
    "Next.js",
    "Python",
    "MySQL",
    "HeidiSQL",
    "HMIF ITENAS",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://parisanapro.dev",
    title: `${site.name} — Mahasiswa Informatika ITENAS & Web Developer`,
    description:
      "Portfolio profesional Parisan Apro, Mahasiswa Informatika di Institut Teknologi Nasional (ITENAS) Bandung dengan minat pada sistem informasi, pengolahan data, dan pengembangan aplikasi web.",
    siteName: `${site.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Mahasiswa Informatika ITENAS & Web Developer`,
    description:
      "Portfolio profesional Parisan Apro, Mahasiswa Informatika di Institut Teknologi Nasional (ITENAS) Bandung dengan minat pada sistem informasi, pengolahan data, dan pengembangan aplikasi web.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth">
      <body className="bg-[var(--bg-world)] text-[var(--text-world)] antialiased transition-colors duration-500">
        <LanguageProvider>
          <SmoothScroll>
            <ThemeController />
            <ScrollProgress />
            <SectionIndicator />
            {children}
          </SmoothScroll>
        </LanguageProvider>
      </body>
    </html>
  );
}
