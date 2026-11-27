# Premium Developer Portfolio — Next.js 16 + React 19 + TypeScript

Personal portfolio website untuk **Parisan Apro**, Full-Stack Web Developer & Mahasiswa Informatika **Institut Teknologi Nasional Bandung (ITENAS)**. Dibangun dengan Next.js 16, React 19, TypeScript, Tailwind CSS, GSAP, Motion, dan switcher bahasa `ID | EN`.

---

## ⚡ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript (Strict Typing)
- **Styling**: Tailwind CSS (PostCSS)
- **Animation**: Motion for React (`motion/react`)
- **Icons**: Lucide React + Custom Brand SVGs
- **Linting**: ESLint Flat Config (`eslint.config.mjs`)
- **Deployment**: Vercel-ready

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser.

### 3. Type Checking
```bash
npm run typecheck
```

### 4. Code Linting
```bash
npm run lint
```

### 5. Production Build
```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```text
├── app/
│   ├── globals.css            # Design tokens, radial glow, custom scrollbars, reduced-motion
│   ├── layout.tsx             # Root layout with comprehensive SEO, OpenGraph, viewport & custom cursor
│   └── page.tsx               # Main single-page portfolio layout
├── components/
│   ├── about.tsx              # 2-column about narrative + 4 engineering highlight cards
│   ├── case-study-modal.tsx   # AnimatePresence case study modal with scroll lock & escape listener
│   ├── contact.tsx            # High-impact CTA with 1-click email copy & social links
│   ├── currently.tsx          # Real-time focus deck (Studying @ ITENAS, Learning, Building)
│   ├── custom-cursor.tsx      # Desktop-only spring follower cursor with hover interactions
│   ├── footer.tsx             # Minimal footer with back-to-top action & social links
│   ├── hero.tsx               # Hero section with typing terminal code card, status pill & parallax
│   ├── icons.tsx              # Sharp SVG icons for GitHub, LinkedIn & brands
│   ├── magnetic-button.tsx    # Reusable spring physics magnetic button
│   ├── navbar.tsx             # Floating blur navbar with active section scroll spy & mobile drawer
│   ├── project-card.tsx       # 3D tilt, spotlight, and rich CSS mockups
│   ├── project-showcase.tsx   # Featured project + Desktop horizontal scroll showcase + Mobile fallback
│   ├── reveal.tsx             # Viewport scroll-triggered reveal wrapper
│   ├── scroll-progress.tsx    # Top viewport scroll progress indicator (scaleX)
│   └── timeline.tsx           # Vertical education/experience timeline with animated line drawing
├── data/
│   └── site.ts                # Central data file containing all portfolio content and types
├── eslint.config.mjs          # Native ESLint 9+ Flat Config
├── package.json
└── tsconfig.json
```

---

## 🛠️ Data Customization (`data/site.ts`)

Seluruh data konten dipusatkan pada `data/site.ts` sehingga kamu dapat dengan mudah mengubah data tanpa menyentuh JSX komponen:

- **Identitas & Kontak**: Ganti placeholder `[EMAIL]`, `[GITHUB URL]`, `[LINKEDIN]`, dan URL CV.
- **Projects**: Tambahkan atau ubah data project, teknologi, live demo, dan studi kasus (Problem, Approach, Challenges, Results, Lessons Learned).
- **Skills**: Tambahkan atau sesuaikan badge skill di kategori Frontend, Backend, Database, dan Tools.
- **Timeline**: Tambahkan pencapaian akademik, kepanitiaan, magang, atau project milestone.
- **Currently**: Sesuaikan status apa yang sedang kamu pelajari atau bangun saat ini.

---

## 🎨 Fitur Utama & Design Highlights

1. **Scroll Animation System**:
   - **Global Progress Bar**: Indikator progress horizontal tipis di bagian paling atas layar.
   - **Parallax Hero**: Efek depth halus antara teks, visual card, dan ambient orb saat scrolling.
   - **Desktop Horizontal Project Showcase**: Translasi horizontal yang responsif saat vertical scroll, dengan fallback vertikal rapi di mobile.
   - **Animated Timeline**: Garis progress vertikal yang menggambar mengikuti posisi scroll user.
2. **Interactive Micro-Interactions**:
   - Cursor spotlight pada kartu dan hero.
   - 3D tilt pada project card dan code terminal.
   - Magnetic button dengan fisika spring alami.
   - 1-click email copy dengan animated feedback ("Copied to clipboard!").
3. **Deep Technical Case Study Modal**:
   - Membuka studi kasus arsitektur lengkap (Problem, Approach, Challenges, Result, Lessons Learned) dengan backdrop blur dan keyboard accessibility (Escape key).
4. **CSS Mockup Previews**:
   - Visual preview project dibangun murni dengan CSS & SVG tanpa ketergantungan pada gambar eksternal yang rentan broken.
5. **Strict Accessibility**:
   - Mendukung penuh `prefers-reduced-motion` untuk user dengan sensitivitas gerak.
   - Semantic HTML5 (`<main>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<nav>`).
   - Single `<h1>` tag untuk SEO optimal.
