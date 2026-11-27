import type { Lang } from "@/components/i18n/language-provider";

export interface SectionTheme {
  id: string;
  name: string;
  background: string;
  foreground: string;
  accent: string;
  border: string;
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  process: string;
  architecture: string;
  technologies: string[];
  challenges: string;
  result: string;
  lessonsLearned: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  year: number;
  category: string;
  technologies: string[];
  github: string;
  live: string;
  slug: string;
  technicalFocus: string;
  caseStudy: ProjectCaseStudy;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SkillNode {
  name: string;
  group: "frontend" | "backend" | "database" | "tools";
  description?: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  treeStage?: string;
  badge?: string;
  iconName?: "book" | "school" | "code" | "graduation" | "laptop";
}

export interface JourneyItem {
  id: string;
  year: string;
  displayYear: string;
  type: "education" | "project" | "experience" | "achievement" | "learning";
  stageTitle: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  side: "left" | "right";
  isCurrent?: boolean;
}

export interface CurrentlyItem {
  title: string;
  description: string;
  tags?: string[];
}

export interface SiteConfig {
  name: string;
  titleName: string;
  role: string;
  university: string;
  major: string;
  location: string;
  address: string;
  phone: string;
  whatsappUrl: string;
  headline: string;
  subheadline: string;
  about: {
    intro: string;
    details: string;
  };
  email: string;
  github: string;
  linkedin: string;
  cvUrl: string;
}

export interface UiLabels {
  nav: {
    about: string;
    skills: string;
    work: string;
    experience: string;
    contact: string;
  };
  hero: {
    campusTag: string;
    line1: string;
    line2: string;
    line3: string;
    line4: string;
    ctaWork: string;
    ctaAbout: string;
  };
  about: {
    headerRight: string;
    education: string;
    degree: string;
    location: string;
    pillars: string;
    pillarItems: [string, string, string];
  };
  skills: {
    heading: string;
    subtitle: string;
    canvasHint: string;
    groups: {
      frontend: string;
      backend: string;
      database: string;
      tools: string;
    };
  };
  work: {
    scrollHint: string;
    heading: string;
    subtitle: string;
    viewCaseStudy: string;
  };
  experience: {
    headerRight: string;
    heading: string;
    subtitle: string;
    activeStageLabel: string;
    currentStateBadge: string;
    highlightsLabel: string;
  };
  contact: {
    heading: string;
    subtitle: string;
    copy: string;
    copied: string;
    footerRole: string;
  };
  caseStudy: {
    backToWork: string;
    projectLabel: string;
    viewRepo: string;
    liveDemo: string;
    overview: string;
    problem: string;
    process: string;
    architecture: string;
    challenges: string;
    results: string;
    lessons: string;
    nextCaseStudy: string;
  };
}

export const siteThemes: Record<string, SectionTheme> = {
  hero: {
    id: "hero",
    name: "Digital Origin",
    background: "#121b56",
    foreground: "#ffffff",
    accent: "#60a5fa",
    border: "rgba(96, 165, 250, 0.25)",
  },
  about: {
    id: "about",
    name: "Editorial Paper",
    background: "#eeeae1",
    foreground: "#151515",
    accent: "#c76b3b",
    border: "rgba(0, 0, 0, 0.12)",
  },
  skills: {
    id: "skills",
    name: "Tech Blueprint",
    background: "#10264b",
    foreground: "#eef4ff",
    accent: "#6ba8ff",
    border: "rgba(107, 168, 255, 0.2)",
  },
  work: {
    id: "work",
    name: "Creative Burgundy",
    background: "#211414",
    foreground: "#fff4f0",
    accent: "#ff695c",
    border: "rgba(255, 105, 92, 0.2)",
  },
  experience: {
    id: "experience",
    name: "Digital Growth",
    background: "#08110D",
    foreground: "#E8F2EC",
    accent: "#34d399",
    border: "rgba(52, 211, 153, 0.18)",
  },
  contact: {
    id: "contact",
    name: "Final Night",
    background: "#040404",
    foreground: "#f5f5f5",
    accent: "#ffffff",
    border: "rgba(255, 255, 255, 0.12)",
  },
};

export const uiText: Record<Lang, UiLabels> = {
  id: {
    nav: {
      about: "Tentang",
      skills: "Keahlian",
      work: "Proyek",
      experience: "Perjalanan",
      contact: "Kontak",
    },
    hero: {
      campusTag: "MAHASISWA INFORMATIKA — ITENAS BANDUNG",
      line1: "MEMBANGUN SOFTWARE,",
      line2: "MENGEKSPLORASI TEKNOLOGI,",
      line3: "DAN MEWUJUDKAN IDE JADI",
      line4: "PRODUK DIGITAL.",
      ctaWork: "Lihat Proyek Saya",
      ctaAbout: "Tentang Saya",
    },
    about: {
      headerRight: "TENTANG SAYA",
      education: "PENDIDIKAN",
      degree: "S1 - Teknik Informatika",
      location: "LOKASI",
      pillars: "PILAR REKAYASA",
      pillarItems: [
        "• Arsitektur perangkat lunak yang terstruktur",
        "• Sistem full-stack modular & aman (VAPT-ready)",
        "• Antarmuka web cepat & responsif",
      ],
    },
    skills: {
      heading: "Tech Stack & Ekosistem Rekayasa.",
      subtitle:
        "Teknologi lintas ekosistem untuk membangun aplikasi web type-safe, API backend, keamanan sistem, hingga integrasi IoT.",
      canvasHint: "Jaringan Skill 3D Interaktif (Arahkan Kursor)",
      groups: {
        frontend: "01 / FRONTEND",
        backend: "02 / BACKEND",
        database: "03 / DATABASE",
        tools: "04 / TOOLS & CLOUD",
      },
    },
    work: {
      scrollHint: "Scroll ke bawah untuk menggeser proyek →",
      heading: "Proyek Pilihan & Studi Kasus.",
      subtitle:
        "Portal enterprise, remediasi keamanan VAPT, sistem IoT ESP32 + Mobile, serta aplikasi web modern berbasis Laravel 12, Next.js 16, TypeScript, dan Python.",
      viewCaseStudy: "Lihat Studi Kasus Lengkap",
    },
    experience: {
      headerRight: "DARI RASA INGIN TAHU KE REKAYASA",
      heading: "Pohon Perjalanan Digital & Rekayasa Perangkat Lunak.",
      subtitle:
        "Setiap keahlian berakar dari rasa ingin tahu: dari bangku sekolah, pengalaman ritel & acara, pendalaman Informatika di ITENAS Bandung, hingga magang industri di PT. Dirgantara Indonesia.",
      activeStageLabel: "TAHAP PERTUMBUHAN AKTIF",
      currentStateBadge: "● TERBARU",
      highlightsLabel: "FOKUS & PENCAPAIAN",
    },
    contact: {
      heading: "MARI BERKOLABORASI.",
      subtitle:
        "Terbuka untuk peluang kerja remote Full-Stack, Backend, Frontend, proyek freelance web, maupun kolaborasi teknologi.",
      copy: "Salin",
      copied: "Tersalin",
      footerRole: "Full-Stack Developer & Mahasiswa Informatika",
    },
    caseStudy: {
      backToWork: "KEMBALI KE DAFTAR PROYEK",
      projectLabel: "PROYEK",
      viewRepo: "Lihat Repositori GitHub",
      liveDemo: "Demo Langsung",
      overview: "01 — RINGKASAN",
      problem: "02 — PERMASALAHAN",
      process: "03 — PROSES REKAYASA",
      architecture: "04 — ARSITEKTUR SISTEM",
      challenges: "05 — TANTANGAN UTAMA",
      results: "06 — HASIL & DAMPAK",
      lessons: "07 — PEMBELAJARAN",
      nextCaseStudy: "STUDI KASUS BERIKUTNYA →",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      work: "Work",
      experience: "Experience",
      contact: "Contact",
    },
    hero: {
      campusTag: "INFORMATICS STUDENT — ITENAS BANDUNG",
      line1: "BUILDING SOFTWARE,",
      line2: "SECURING SYSTEMS,",
      line3: "AND TURNING IDEAS INTO",
      line4: "DIGITAL PRODUCTS.",
      ctaWork: "Explore My Work",
      ctaAbout: "About Me",
    },
    about: {
      headerRight: "ABOUT ME",
      education: "EDUCATION",
      degree: "Bachelor of Informatics Engineering",
      location: "LOCATION",
      pillars: "ENGINEERING PILLARS",
      pillarItems: [
        "• Thoughtful & maintainable software architecture",
        "• Modular, type-safe, VAPT-hardened full-stack systems",
        "• Fast, responsive digital & IoT experiences",
      ],
    },
    skills: {
      heading: "Engineering Stack & Technical Ecosystem.",
      subtitle:
        "Cross-ecosystem technologies for building type-safe web apps, secure backend APIs, relational data models, and connected IoT devices.",
      canvasHint: "Interactive 3D Skill Network (Hover Nodes)",
      groups: {
        frontend: "01 / FRONTEND",
        backend: "02 / BACKEND",
        database: "03 / DATABASE",
        tools: "04 / TOOLS & CLOUD",
      },
    },
    work: {
      scrollHint: "Scroll vertically to navigate showcase →",
      heading: "Selected Engineering Projects.",
      subtitle:
        "Enterprise portals, VAPT security hardening, ESP32 MQTT IoT & Flutter systems, and full-stack web apps built with Laravel 12, Next.js 16, TypeScript, and Python.",
      viewCaseStudy: "View Full Case Study",
    },
    experience: {
      headerRight: "FROM CURIOSITY TO ENGINEERING",
      heading: "Digital Growth & Software Engineering Journey.",
      subtitle:
        "Every engineering skill grows from curiosity: from school foundations, retail & event operations, Informatics at ITENAS Bandung, to enterprise internship at Indonesian Aerospace (PTDI).",
      activeStageLabel: "ACTIVE GROWTH STAGE",
      currentStateBadge: "● LATEST",
      highlightsLabel: "FOCUS & HIGHLIGHTS",
    },
    contact: {
      heading: "LET'S BUILD TOGETHER.",
      subtitle:
        "Open to remote Full-Stack, Backend, or Frontend opportunities, freelance web development projects, and technical collaborations.",
      copy: "Copy",
      copied: "Copied",
      footerRole: "Full-Stack Developer & Informatics Undergraduate",
    },
    caseStudy: {
      backToWork: "BACK TO SELECTED WORK",
      projectLabel: "PROJECT",
      viewRepo: "View Source on GitHub",
      liveDemo: "Live Demonstration",
      overview: "01 — OVERVIEW",
      problem: "02 — PROBLEM STATEMENT",
      process: "03 — ENGINEERING PROCESS",
      architecture: "04 — ARCHITECTURE",
      challenges: "05 — KEY CHALLENGES",
      results: "06 — RESULTS & OUTCOMES",
      lessons: "07 — LESSONS LEARNED",
      nextCaseStudy: "NEXT CASE STUDY →",
    },
  },
};

const siteByLang: Record<Lang, SiteConfig> = {
  id: {
    name: "Parisan Apro",
    titleName: "Parisan Apro — Full-Stack Web Developer & Mahasiswa Informatika",
    role: "Full-Stack Web Developer | Ex-Web Developer Intern @ PT. Dirgantara Indonesia",
    university: "Institut Teknologi Nasional (ITENAS) Bandung",
    major: "S1 - Informatika",
    location: "Kota Bandung, Jawa Barat, Indonesia",
    address: "Jl. PHH Mustofa, Cikutra, Cibeunying Kidul, Kota Bandung",
    phone: "082268970504",
    whatsappUrl: "https://wa.me/6282268970504",
    headline: "Parisan Apro",
    subheadline:
      "Mahasiswa S1 Informatika ITENAS Bandung & Ex-Web Developer Intern di PT. Dirgantara Indonesia (Persero). Berfokus pada pengembangan web Full-Stack (Laravel 12, Next.js, TypeScript, Python), keamanan web (VAPT Remediation), serta integrasi sistem IoT.",
    about: {
      intro:
        "Saya adalah Mahasiswa S1 Informatika ITENAS Bandung dengan pengalaman industri membangun dan mengamankan sistem informasi web skala enterprise.",
      details:
        "Selama magang di PT. Dirgantara Indonesia (Persero), saya mengembangkan Portal Web PTDI, sistem Assessment Test berbasis Laravel 12 & Livewire, serta mengeksekusi remediasi keamanan (VAPT) pada aplikasi PPID dan Web Publik. Selain web, saya juga membangun proyek IoT ESP32 + Flutter serta aplikasi Python terenkripsi AES-256, dan siap berkontribusi penuh secara remote sebagai Full-Stack, Backend, maupun Frontend Developer.",
    },
    email: "parisanapro@gmail.com",
    github: "https://github.com/cubadakanda",
    linkedin: "https://linkedin.com/in/parisanapro",
    cvUrl: "https://www.canva.com/d/WoKWLxyT1dXxcTH",
  },
  en: {
    name: "Parisan Apro",
    titleName: "Parisan Apro — Full-Stack Web Developer & Informatics Undergraduate",
    role: "Full-Stack Web Developer | Ex-Web Developer Intern @ PT. Dirgantara Indonesia",
    university: "Institut Teknologi Nasional (ITENAS) Bandung",
    major: "B.Sc. in Informatics Engineering",
    location: "Bandung, West Java, Indonesia",
    address: "Jl. PHH Mustofa, Cikutra, Cibeunying Kidul, Bandung",
    phone: "+62 822-6897-0504",
    whatsappUrl: "https://wa.me/6282268970504",
    headline: "Parisan Apro",
    subheadline:
      "Final-year Informatics Engineering student at ITENAS Bandung & Ex-Web Developer Intern at Indonesian Aerospace (PT. Dirgantara Indonesia). Focused on Full-Stack web engineering (Laravel 12, Next.js, TypeScript, Python), VAPT security hardening, and IoT systems.",
    about: {
      intro:
        "I am an Informatics Engineering undergraduate at ITENAS Bandung with real-world industry experience building and securing enterprise web platforms.",
      details:
        "During my internship at Indonesian Aerospace (PT. Dirgantara Indonesia), I contributed to the Corporate Web Portal, Online Assessment System (Laravel 12 & Livewire), and executed VAPT security remediation for public and PPID portals. Beyond web apps, I have built ESP32 MQTT IoT + Flutter Smart Home prototypes and AES-256 encrypted Python applications, ready for remote Full-Stack, Backend, or Frontend roles.",
    },
    email: "parisanapro@gmail.com",
    github: "https://github.com/cubadakanda",
    linkedin: "https://linkedin.com/in/parisanapro",
    cvUrl: "https://www.canva.com/d/WoKWLxyT1dXxcTH",
  },
};

const skillNodesByLang: Record<Lang, SkillNode[]> = {
  id: [
    { name: "TypeScript & JavaScript", group: "frontend", description: "UI type-safe & interaktivitas modern" },
    { name: "React 19 & Next.js 16", group: "frontend", description: "App Router, SSR/SSG, & performa web" },
    { name: "Tailwind CSS & Livewire", group: "frontend", description: "Styling utilitas & komponen reaktif" },
    { name: "Flutter (Mobile IoT)", group: "frontend", description: "Antarmuka mobile lintas platform" },

    { name: "PHP & Laravel 12", group: "backend", description: "MVC enterprise, Filament Admin, & RBAC" },
    { name: "Python (Flask, ML & MicroPython)", group: "backend", description: "Backend API, SVR ML, AES-256 & ESP32" },
    { name: "Node.js", group: "backend", description: "Runtime server & integrasi REST API" },
    { name: "Web Security (VAPT)", group: "backend", description: "Sanitasi XSS/HTML, rate limit, hardening" },

    { name: "MySQL & HeidiSQL", group: "database", description: "Desain skema relasional & tuning query" },
    { name: "PostgreSQL & SQLite", group: "database", description: "Pemodelan terstruktur & integritas data" },
    { name: "MQTT & Excel Automation", group: "database", description: "Telemetri IoT & OpenSpout import/export" },

    { name: "Git, GitHub & GitLab CI/CD", group: "tools", description: "Version control, patch & rilis" },
    { name: "Docker & Arch Linux", group: "tools", description: "Kontainerisasi & workflow Linux harian" },
    { name: "Google Ads & Analytics", group: "tools", description: "Search Ads & pelacakan konversi GA4" },
    { name: "Canva & Figma", group: "tools", description: "Wireframing UI & aset presentasi" },
  ],
  en: [
    { name: "TypeScript & JavaScript", group: "frontend", description: "Type-safe UI & modern interactivity" },
    { name: "React 19 & Next.js 16", group: "frontend", description: "App Router, SSR/SSG & web performance" },
    { name: "Tailwind CSS & Livewire", group: "frontend", description: "Utility styling & reactive components" },
    { name: "Flutter (Mobile IoT)", group: "frontend", description: "Cross-platform mobile control interfaces" },

    { name: "PHP & Laravel 12", group: "backend", description: "Enterprise MVC, Filament Admin & RBAC" },
    { name: "Python (Flask, ML & MicroPython)", group: "backend", description: "Backend APIs, SVR ML, AES-256 & ESP32" },
    { name: "Node.js", group: "backend", description: "Server runtime & REST API integrations" },
    { name: "Web Security (VAPT)", group: "backend", description: "XSS/HTML sanitization, rate limit, hardening" },

    { name: "MySQL & HeidiSQL", group: "database", description: "Relational schema design & query tuning" },
    { name: "PostgreSQL & SQLite", group: "database", description: "Structured modeling & ACID integrity" },
    { name: "MQTT & Excel Automation", group: "database", description: "IoT telemetry & OpenSpout import/export" },

    { name: "Git, GitHub & GitLab CI/CD", group: "tools", description: "Version control, patching & pipelines" },
    { name: "Docker & Arch Linux", group: "tools", description: "Containerized workflows & Linux tooling" },
    { name: "Google Ads & Analytics", group: "tools", description: "Search Ads & GA4 conversion tracking" },
    { name: "Canva & Figma", group: "tools", description: "UI wireframing & visual decks" },
  ],
};

const projectsByLang: Record<Lang, Project[]> = {
  id: [
    {
      id: "ptdi-assessment-portal",
      number: "01",
      title: "Web Portal & Sistem Assessment Test PTDI",
      subtitle: "Pengembangan Sistem Informasi & Rekrutmen — PT. Dirgantara Indonesia (Persero)",
      shortDescription:
        "Pengembangan portal informasi korporat dan sistem Assessment Test di unit TI PT. Dirgantara Indonesia menggunakan Laravel 12, Livewire, Filament Admin, otomatisasi data Excel, hingga UAT & GitLab CI/CD.",
      year: 2026,
      category: "Enterprise Full-Stack (Magang BUMN)",
      technologies: ["Laravel 12", "Livewire", "Filament Admin", "MySQL", "RBAC & reCAPTCHA", "GitLab CI/CD"],
      github: "",
      live: "",
      slug: "ptdi-assessment-portal",
      technicalFocus: "Redesain portal tes, otomatisasi impor/ekspor peserta & job title, keamanan RBAC, serta CI/CD.",
      caseStudy: {
        overview:
          "Dilaksanakan selama Kerja Praktek (10 Juli – 10 Oktober 2026) di unit Teknologi Informasi PT. Dirgantara Indonesia (Persero) Bandung, mencakup pemeliharaan Web Publik PTDI dan pengembangan Portal Assessment Test.",
        problem:
          "Proses pengelolaan bank soal K3LH/job title dan data peserta masih membutuhkan input manual yang rawan kesalahan, disertai kendala autentikasi CMS dan aset gambar rusak.",
        process:
          "Setup environment lokal dan branch development GitLab, redesain modul asesmen berbasis Laravel 12 & Livewire Volt, implementasi impor/ekspor Excel otomatis, hingga pengujian UAT bersama pembimbing lapangan.",
        architecture:
          "Arsitektur modular Laravel 12 dengan admin panel Filament, kontrol akses Role-Based Access Control (RBAC), integrasi Google reCAPTCHA, dan pipeline GitLab CI/CD.",
        technologies: ["PHP 8.2", "Laravel 12", "Livewire", "Filament Admin", "MySQL", "OpenSpout / Excel", "GitLab CI/CD"],
        challenges:
          "Menyelaraskan konfigurasi environment lokal dengan standar produksi perusahaan serta memastikan validasi data impor Excel tetap akurat.",
        result:
          "Portal Assessment Test berjalan stabil dengan alur impor data peserta yang jauh lebih cepat, modul autentikasi teratasi, dan laporan berkala 7 periode terselesaikan untuk serah terima proyek.",
        lessonsLearned:
          "Memahami standar kerja rekayasa perangkat lunak di lingkungan BUMN kedirgantaraan, kolaborasi Git terstruktur, dan pentingnya UAT sebelum rilis.",
      },
    },
    {
      id: "vapt-security-remediation",
      number: "02",
      title: "Remediasi Keamanan VAPT — PPID & Web PTDI",
      subtitle: "Security Hardening Berdasarkan Audit CSIRT & Bug Bounty",
      shortDescription:
        "Perbaikan menyeluruh temuan kerentanan VAPT (PPID-04.1 s.d PPID-04.8 & Web PTDI) mencakup proteksi XSS, HTML sanitizer allowlist, CSV formula guard, rate limiting, dan logging Fail2ban.",
      year: 2026,
      category: "Web Security & Hardening",
      technologies: ["Laravel Security", "HTML Sanitizer", "RateLimiter", "Fail2ban Logs", "CSV Formula Guard"],
      github: "",
      live: "",
      slug: "vapt-security-remediation",
      technicalFocus: "Mitigasi HTML/XSS Injection, Excel Formula Injection, Brute-Force Lockout, dan Error Leakage.",
      caseStudy: {
        overview:
          "Menindaklanjuti laporan audit Vulnerability Assessment & Penetration Testing (VAPT) dari Len-CSIRT pada aplikasi PPID dan Web Publik PT. Dirgantara Indonesia.",
        problem:
          "Ditemukan potensi penyisipan payload HTML/XSS pada form publik dan konten CMS, risiko formula injection saat ekspor CSV/Excel, serta endpoint login admin yang belum memiliki rate limiter dan log terstruktur.",
        process:
          "Mengimplementasikan strip_tags() & PermohonanRequest regex strict validation, membangun HtmlSanitizerService (allowlist) pada model FAQ, membuat trait SanitizesCsvFormula, menambah RateLimiter login CMS, serta format log AUTH_FAIL/AUTH_SUCCESS untuk Fail2ban.",
        architecture:
          "Defense-in-depth di lapisan validasi FormRequest, service sanitization sebelum penyimpanan database, output escaping Blade, dan template error 404/500 generik tanpa kebocoran stack trace.",
        technologies: ["PHP 8.2", "Laravel FormRequest", "Filament Auth", "HtmlSanitizerService", "Fail2ban Logging"],
        challenges:
          "Menutup seluruh titik celah keamanan (CMS list, detail, PDF ekspor, email notifikasi, dan status publik) tanpa merusak fungsi bisnis yang sudah berjalan.",
        result:
          "100% item remediasi aspek developer selesai diverifikasi bebas error sintaks beserta Artisan command pembersih payload uji (ppid:clean-payloads).",
        lessonsLearned:
          "Mendalami standar keamanan aplikasi web modern (OWASP mindset), pentingnya defense-in-depth, dan penyusunan dokumentasi evidence teknis.",
      },
    },
    {
      id: "esp32-mqtt-iot",
      number: "03",
      title: "AquaMate IoT & ESP32 MQTT Ecosystem",
      subtitle: "Pemberi Pakan Ikan Otomatis + Weather Logger & Aplikasi Flutter",
      shortDescription:
        "Ekosistem IoT end-to-end mencakup AquaMate (pakan ikan & lampu UV otomatis berbasis web/mobile), firmware MicroPython ESP32 MQTT Weather Logger, backend Python + MySQL, hingga aplikasi Flutter Smart Home.",
      year: 2025,
      category: "IoT & Mobile / Backend Integration",
      technologies: ["MicroPython", "ESP32", "MQTT Protocol", "Python & MySQL", "Flutter (Dart)"],
      github: "https://github.com/cubadakanda/UTS_IOT",
      live: "",
      slug: "esp32-mqtt-iot",
      technicalFocus: "Komunikasi publish/subscribe MQTT real-time, aktuator terjadwal, dan kontrol mobile lintas platform.",
      caseStudy: {
        overview:
          "Rangkaian proyek Internet of Things termasuk sistem AquaMate (pemberian pakan ikan otomatis & kontrol lampu UV via web/mobile), Weather Logger ESP32 MicroPython via broker MQTT, backend pencatat sensor Python + MySQL, serta antarmuka Flutter Smart Home.",
        problem:
          "Data pembacaan sensor cuaca/lingkungan dan status sakelar relay perlu dikirim secara ringan, real-time, dan tersimpan rapi untuk dipantau dari web maupun smartphone.",
        process:
          "Merancang rangkaian & firmware MicroPython ESP32 (diuji pada Wokwi & modul fisik Relay ESP32), membangun receiver/dashboard Python + skema MySQL, serta menyusun antarmuka mobile Smart Home berbasis Flutter.",
        architecture:
          "Perangkat ESP32 mem-publish data telemetri ke broker MQTT, layanan Python memproses dan menyimpan log ke MySQL untuk disajikan di web dashboard, sementara aplikasi Flutter mengirim perintah kontrol perangkat.",
        technologies: ["MicroPython", "ESP32", "MQTT / MQTTBox", "Python", "MySQL", "Flutter & Dart"],
        challenges:
          "Menjaga kestabilan koneksi broker MQTT dan memastikan sinkronisasi state antara perangkat keras, database, dan tampilan aplikasi.",
        result:
          "Prototipe logging cuaca real-time, modul kontrol relay ESP32, dan aplikasi mobile Smart Home lintas platform berfungsi terintegrasi.",
        lessonsLearned:
          "Menguasai arsitektur komunikasi IoT berbasis publish-subscribe (MQTT) serta menghubungkan layer hardware ke aplikasi web & mobile.",
      },
    },
    {
      id: "genecare-aes256",
      number: "04",
      title: "GeneCare — Encrypted Health & DNA Platform",
      subtitle: "Aplikasi Web Kesehatan Python Flask dengan Enkripsi AES-256",
      shortDescription:
        "Platform manajemen data pasien dan analisis sekuens DNA berbasis Python, Flask, dan SQLite yang menerapkan enkripsi AES-256 untuk melindungi rekam medis sensitif.",
      year: 2025,
      category: "Backend Python & Data Security",
      technologies: ["Python", "Flask", "SQLite", "AES-256 Encryption", "HTML/CSS"],
      github: "https://github.com/cubadakanda",
      live: "",
      slug: "genecare-aes256",
      technicalFocus: "Kriptografi simetris AES-256 pada data medis, validasi integritas sekuens DNA, dan ekspor aman.",
      caseStudy: {
        overview:
          "GeneCare dibangun menggunakan Python dan Flask sebagai platform pengelolaan rekam medis pasien dan data sekuens DNA yang mengutamakan kerahasiaan data.",
        problem:
          "Data kesehatan pasien dan informasi genetik sangat sensitif sehingga tidak boleh disimpan dalam bentuk plaintext di database lokal.",
        process:
          "Merancang arsitektur MVC Python/Flask, mengimplementasikan modul manajemen kunci dan enkripsi AES-256 sebelum penyimpanan ke SQLite, serta menyediakan indikator visual status enkripsi pada UI.",
        architecture:
          "Lapisan controller Flask meneruskan payload melalui service enkripsi AES-256 ke database SQLite dengan utilitas perbaikan dan diagnostik integritas data.",
        technologies: ["Python 3", "Flask", "SQLite", "AES-256", "Bootstrap / HTML5"],
        challenges:
          "Menjaga konsistensi proses enkripsi-dekripsi saat data di-render di antarmuka sekaligus menangani perbaikan format data DNA yang korup.",
        result:
          "Aplikasi berjalan stabil dengan proteksi AES-256 pada identitas pasien, rekam medis, hingga hasil analisis DNA beserta fitur ekspor aman.",
        lessonsLearned:
          "Memperdalam implementasi kriptografi praktis dalam backend Python dan pentingnya pemisahan kunci enkripsi dari data.",
      },
    },
    {
      id: "orizzdev-hub",
      number: "05",
      title: "Orizzdev Hub — Productivity & Dev Toolkit",
      subtitle: "Aplikasi Web Alat Bantu & Manajemen Tugas Harian",
      shortDescription:
        "Aplikasi web open-source untuk mengelola catatan tugas harian dan utilitas produktivitas developer, dibangun dengan Next.js dan TypeScript.",
      year: 2026,
      category: "Frontend & Full-Stack Web",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/cubadakanda/orizzdev-hub",
      live: "",
      slug: "orizzdev-hub",
      technicalFocus: "Antarmuka cepat berbasis TypeScript strict dan arsitektur komponen App Router modular.",
      caseStudy: {
        overview:
          "Orizzdev Hub adalah proyek web utilitas untuk menyatukan pencatatan tugas harian dan micro-tools produktivitas dalam satu antarmuka web yang ringan.",
        problem:
          "Berpindah-pindah antar banyak tab hanya untuk mencatat tugas singkat dan memakai utilitas kecil sering memecah fokus saat coding.",
        process:
          "Merancang antarmuka modular dengan Next.js App Router dan TypeScript, memisahkan state management lokal agar responsif tanpa delay.",
        architecture:
          "Single-repo Next.js + TypeScript dengan komponen UI reusable dan styling Tailwind CSS yang siap di-deploy ke platform edge seperti Vercel.",
        technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
        challenges:
          "Menjaga tampilan tetap minimalis dan cepat digunakan sehari-hari tanpa bloat fitur yang tidak perlu.",
        result:
          "Tersedia secara publik di GitHub sebagai toolkit produktivitas pribadi yang terus dikembangkan.",
        lessonsLearned:
          "Memperkuat pola struktur komponen TypeScript yang bersih dan siap skala produksi.",
      },
    },
    {
      id: "dynamic-island",
      number: "06",
      title: "Dynamic Island Desktop HUD",
      subtitle: "Smart Notch Utility untuk Desktop Windows",
      shortDescription:
        "Utilitas desktop interaktif bergaya Dynamic Island untuk menampilkan status sistem dan kontrol cepat secara real-time di Windows, dirilis di GitHub.",
      year: 2026,
      category: "Desktop UI & System Scripting",
      technologies: ["PowerShell", "WPF / Desktop UI", "System Events", "GitHub"],
      github: "https://github.com/cubadakanda/dynamic-island",
      live: "",
      slug: "dynamic-island",
      technicalFocus: "Interaksi animasi jendela transparan, state morphing kapsul, dan integrasi sistem OS.",
      caseStudy: {
        overview:
          "Proyek eksperimen antarmuka desktop yang menghadirkan pengalaman kapsul interaktif ala Dynamic Island ke lingkungan desktop Windows.",
        problem:
          "Notifikasi dan status pemutar media/sistem standar desktop terasa statis dan kurang intuitif saat multitasking.",
        process:
          "Membangun overlay transparan dengan animasi ekspansi halus dan penanganan event sistem tanpa membebani memori.",
        architecture:
          "Skrip modular berbasis PowerShell yang mengelola rendering kapsul, timer event, dan transisi ukuran dinamis.",
        technologies: ["PowerShell", "Desktop Overlay", "UI Physics", "Git"],
        challenges:
          "Menghindari clipping grafis dan menjaga animasi transisi tetap mulus saat ukuran kapsul berubah.",
        result:
          "Berhasil dirilis sebagai repositori open-source di GitHub cubadakanda/dynamic-island.",
        lessonsLearned:
          "Memahami optimasi rendering UI di level OS dan pentingnya menjaga penggunaan RAM tetap efisien.",
      },
    },
  ],
  en: [
    {
      id: "ptdi-assessment-portal",
      number: "01",
      title: "PTDI Corporate Web & Assessment Portal",
      subtitle: "Enterprise Information & Recruitment System — Indonesian Aerospace (PTDI)",
      shortDescription:
        "Built and maintained the Corporate Web Portal and Online Assessment System at PT. Dirgantara Indonesia using Laravel 12, Livewire, Filament Admin, automated Excel pipelines, UAT, and GitLab CI/CD.",
      year: 2026,
      category: "Enterprise Full-Stack (Aerospace Intern)",
      technologies: ["Laravel 12", "Livewire", "Filament Admin", "MySQL", "RBAC & reCAPTCHA", "GitLab CI/CD"],
      github: "",
      live: "",
      slug: "ptdi-assessment-portal",
      technicalFocus: "Portal redesign, automated participant & job-title Excel sync, RBAC hardening, and CI/CD delivery.",
      caseStudy: {
        overview:
          "Completed during a 3-month Software Engineering internship (Jul – Oct 2026) at PT. Dirgantara Indonesia (Indonesian Aerospace) IT division in Bandung, covering both Corporate Web and Assessment Test portals.",
        problem:
          "Managing K3LH/job-title question banks and candidate rosters previously required error-prone manual entry alongside CMS auth glitches and broken asset paths.",
        process:
          "Configured local dev environments and GitLab branches, redesigned assessment workflows with Laravel 12 & Livewire Volt, implemented OpenSpout Excel automation, and ran User Acceptance Testing (UAT).",
        architecture:
          "Modular Laravel 12 architecture paired with Filament Admin, Role-Based Access Control (RBAC), Google reCAPTCHA protection, and GitLab CI/CD pipelines.",
        technologies: ["PHP 8.2", "Laravel 12", "Livewire", "Filament Admin", "MySQL", "OpenSpout / Excel", "GitLab CI/CD"],
        challenges:
          "Aligning local development parity with enterprise production configurations while enforcing strict Excel import validation.",
        result:
          "Delivered a stable Assessment Portal with dramatically faster participant onboarding, resolved CMS login issues, and handed over 7 bi-weekly engineering reports.",
        lessonsLearned:
          "Learned enterprise aerospace IT standards, disciplined Git branching workflows, and structured UAT verification prior to deployment.",
      },
    },
    {
      id: "vapt-security-remediation",
      number: "02",
      title: "VAPT Security Remediation — PPID & PTDI Web",
      subtitle: "CSIRT Security Audit Hardening & Developer Remediation",
      shortDescription:
        "Remediated VAPT findings (PPID-04.1 to PPID-04.8 & PTDI Web) covering XSS/HTML allowlist sanitization, CSV formula injection guards, CMS brute-force rate limiting, and Fail2ban audit logging.",
      year: 2026,
      category: "Web Security & Hardening",
      technologies: ["Laravel Security", "HTML Sanitizer", "RateLimiter", "Fail2ban Logs", "CSV Formula Guard"],
      github: "",
      live: "",
      slug: "vapt-security-remediation",
      technicalFocus: "HTML/XSS mitigation, Excel Formula Injection defense, login lockout, and stack-trace suppression.",
      caseStudy: {
        overview:
          "Executed developer-side security fixes following Len-CSIRT Vulnerability Assessment & Penetration Testing (VAPT) reports for PTDI's PPID and Public Web applications.",
        problem:
          "Audit surfaced stored HTML/XSS injection vectors across public submission forms and CMS fields, Excel/CSV formula injection risks, and unthrottled admin auth endpoints.",
        process:
          "Implemented FormRequest strict regex validation, built a custom HtmlSanitizerService allowlist, created a SanitizesCsvFormula trait, added Filament Login RateLimiter, and structured Fail2ban AUTH_FAIL/AUTH_SUCCESS logs.",
        architecture:
          "Defense-in-depth across request validation, service-layer sanitization before persistence, strict Blade output escaping, and generic 404/500 error pages.",
        technologies: ["PHP 8.2", "Laravel FormRequest", "Filament Auth", "HtmlSanitizerService", "Fail2ban Logging"],
        challenges:
          "Securing every output vector (CMS tables, admin views, PDF exports, email alerts, public status lookups) without disrupting live administrative workflows.",
        result:
          "Verified 100% completion across all assigned CSIRT items alongside a custom Artisan cleanup command (ppid:clean-payloads) for test payloads.",
        lessonsLearned:
          "Gained practical mastery of OWASP mitigation patterns, defense-in-depth engineering, and producing verifiable security audit evidence.",
      },
    },
    {
      id: "esp32-mqtt-iot",
      number: "03",
      title: "AquaMate IoT & ESP32 MQTT Ecosystem",
      subtitle: "Automated Smart Feeder + MicroPython Telemetry & Flutter App",
      shortDescription:
        "End-to-end IoT ecosystem featuring AquaMate (automated fish feeder & UV light via web/mobile), MicroPython ESP32 MQTT Weather Logger, Python + MySQL backend, and a Flutter Smart Home app.",
      year: 2025,
      category: "IoT & Mobile / Backend Integration",
      technologies: ["MicroPython", "ESP32", "MQTT Protocol", "Python & MySQL", "Flutter (Dart)"],
      github: "https://github.com/cubadakanda/UTS_IOT",
      live: "",
      slug: "esp32-mqtt-iot",
      technicalFocus: "Real-time MQTT publish/subscribe telemetry, scheduled actuators, and mobile hardware control.",
      caseStudy: {
        overview:
          "Suite of IoT projects featuring AquaMate (scheduled automatic fish feeding & UV lighting via web/mobile), MicroPython ESP32 MQTT Weather Logger, Python + MySQL telemetry storage, and a Flutter Smart Home interface.",
        problem:
          "Sensor readings and relay switch states needed lightweight, real-time bi-directional syncing across embedded hardware, web dashboards, and mobile clients.",
        process:
          "Built MicroPython firmware for ESP32 (validated in Wokwi and physical relay modules), implemented a Python telemetry listener with MySQL storage, and crafted a Flutter mobile control UI.",
        architecture:
          "ESP32 publishes telemetry over MQTT; Python ingests and persists readings into MySQL for dashboard visualization while Flutter dispatches device state commands.",
        technologies: ["MicroPython", "ESP32", "MQTT / MQTTBox", "Python", "MySQL", "Flutter & Dart"],
        challenges:
          "Maintaining reliable MQTT reconnect loops and keeping device state synchronized across mobile, web, and hardware layers.",
        result:
          "Delivered working real-time weather telemetry logging, ESP32 relay switching, and a multi-platform Flutter Smart Home interface.",
        lessonsLearned:
          "Mastered lightweight IoT messaging protocols (MQTT) and full vertical integration from microcontrollers up to mobile UIs.",
      },
    },
    {
      id: "genecare-aes256",
      number: "04",
      title: "GeneCare — Encrypted Health & DNA Platform",
      subtitle: "Python Flask Healthcare System with AES-256 Data Encryption",
      shortDescription:
        "Healthcare data management and DNA sequence analysis platform built with Python, Flask, and SQLite, enforcing AES-256 encryption across sensitive patient records.",
      year: 2025,
      category: "Python Backend & Data Security",
      technologies: ["Python", "Flask", "SQLite", "AES-256 Encryption", "HTML/CSS"],
      github: "https://github.com/cubadakanda",
      live: "",
      slug: "genecare-aes256",
      technicalFocus: "AES-256 symmetric encryption for medical records, DNA integrity utilities, and secure exports.",
      caseStudy: {
        overview:
          "GeneCare is a Python Flask web application designed for managing patient clinical records and DNA sequence analysis with strong confidentiality guarantees.",
        problem:
          "Personal medical histories and genetic sequences require cryptographic protection rather than plaintext storage inside relational tables.",
        process:
          "Structured a modular Flask MVC architecture, integrated AES-256 encryption helpers prior to SQLite persistence, and added visual encryption indicators in the UI.",
        architecture:
          "Flask controllers route patient and DNA payloads through an AES-256 cipher service backed by SQLite, supported by data-repair and diagnostic scripts.",
        technologies: ["Python 3", "Flask", "SQLite", "AES-256", "Bootstrap / HTML5"],
        challenges:
          "Ensuring seamless encrypt/decrypt round-trips for authorized views while gracefully repairing malformed legacy DNA strings.",
        result:
          "Produced a functional encrypted healthcare portal protecting PII, medical histories, and DNA outputs with secure export capabilities.",
        lessonsLearned:
          "Applied symmetric encryption design cleanly inside web backends and learned key-management separation best practices.",
      },
    },
    {
      id: "orizzdev-hub",
      number: "05",
      title: "Orizzdev Hub — Productivity & Dev Toolkit",
      subtitle: "Daily Task Workspace & Web Utilities Suite",
      shortDescription:
        "Open-source web application for managing daily engineering tasks and lightweight developer utilities, built with Next.js and TypeScript.",
      year: 2026,
      category: "Frontend & Full-Stack Web",
      technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
      github: "https://github.com/cubadakanda/orizzdev-hub",
      live: "",
      slug: "orizzdev-hub",
      technicalFocus: "Fast strict-TypeScript UI and modular App Router component architecture.",
      caseStudy: {
        overview:
          "Orizzdev Hub consolidates lightweight task tracking and developer micro-utilities into a single distraction-free Next.js workspace.",
        problem:
          "Switching between heavy project managers and scattered browser tabs slows down quick daily coding workflows.",
        process:
          "Architected reusable TypeScript components on Next.js App Router with instant client-side responsiveness.",
        architecture:
          "Single-repo Next.js + TypeScript application styled with Tailwind CSS, ready for zero-config edge deployment on Vercel.",
        technologies: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
        challenges:
          "Keeping interactions crisp and uncluttered while remaining extensible for additional utilities.",
        result:
          "Published open-source on GitHub as an ongoing personal developer productivity hub.",
        lessonsLearned:
          "Reinforced clean TypeScript interface design and composable React component patterns.",
      },
    },
    {
      id: "dynamic-island",
      number: "06",
      title: "Dynamic Island Desktop HUD",
      subtitle: "Interactive Smart Notch Utility for Windows Desktop",
      shortDescription:
        "Open-source interactive desktop HUD inspired by Dynamic Island to display live system telemetry and quick controls smoothly on Windows.",
      year: 2026,
      category: "Desktop UI & System Scripting",
      technologies: ["PowerShell", "WPF / Desktop UI", "System Events", "GitHub"],
      github: "https://github.com/cubadakanda/dynamic-island",
      live: "",
      slug: "dynamic-island",
      technicalFocus: "Transparent window morphing physics, zero-clipping rendering, and OS event integration.",
      caseStudy: {
        overview:
          "An interactive desktop HUD experiment bringing fluid pill animations and quick glanceable telemetry to Windows desktops.",
        problem:
          "Standard desktop notifications and media status popups are fragmented and static during heavy multitasking.",
        process:
          "Engineered a borderless transparent overlay with smooth capsule morphing animations and low memory overhead.",
        architecture:
          "Modular PowerShell scripts handling OS event hooks, capsule state transitions, and layout geometry.",
        technologies: ["PowerShell", "Desktop Overlay", "UI Physics", "Git"],
        challenges:
          "Preventing visual box-clipping during rapid expand/collapse animations while keeping CPU/RAM usage minimal.",
        result:
          "Released publicly on GitHub at cubadakanda/dynamic-island.",
        lessonsLearned:
          "Gained deep insight into OS-level window compositing performance and responsive UI animation curves.",
      },
    },
  ],
};

const journeyByLang: Record<Lang, JourneyItem[]> = {
  id: [
    {
      id: "journey-sd",
      year: "2011 — 2017",
      displayYear: "2011",
      type: "education",
      stageTitle: "AKAR / RASA INGIN TAHU",
      title: "SDN 04 Pasar Taluk",
      organization: "Pendidikan Dasar",
      location: "Indonesia",
      description:
        "Awal mula mengenal komputer, matematika dasar, serta rasa ingin tahu terhadap cara kerja teknologi digital.",
      highlights: [
        "Pondasi literasi sains & berhitung",
        "Ketertarikan awal pada perangkat komputer",
      ],
      side: "left",
    },
    {
      id: "journey-smp-sma",
      year: "2017 — 2022",
      displayYear: "2019",
      type: "education",
      stageTitle: "PONDASI / LOGIKA",
      title: "SMPN 3 & SMAN 1 Batang Kapas",
      organization: "Pendidikan Menengah (IPA)",
      location: "Sumatera Barat, Indonesia",
      description:
        "Membangun penalaran logika analitis, sains komputasi dasar, dan memantapkan pilihan menuju teknik informatika.",
      highlights: [
        "Penguatan logika matematika & sains",
        "Eksplorasi internet dan produktivitas digital",
      ],
      side: "right",
    },
    {
      id: "journey-work-2022",
      year: "2022",
      displayYear: "2022",
      type: "experience",
      stageTitle: "PENGALAMAN / RITEL & ACARA",
      title: "Operasional Ritel & Wedding Organizer Crew",
      organization: "Pengalaman Kerja & Lapangan",
      location: "Indonesia",
      description:
        "Terjun langsung melayani pelanggan di operasional toko serta mengoordinasikan alur acara dan vendor sebagai kru Wedding Organizer.",
      highlights: [
        "Pelayanan pelanggan, transaksi kasir (POS), & rekap stok",
        "Koordinasi rundown acara pernikahan & komunikasi lintas vendor",
      ],
      side: "left",
    },
    {
      id: "journey-itenas",
      year: "2023 — SEKARANG",
      displayYear: "2023",
      type: "education",
      stageTitle: "REKAYASA / KAMPUS",
      title: "S1 Informatika @ ITENAS Bandung",
      organization: "Institut Teknologi Nasional Bandung",
      location: "Kota Bandung, Indonesia",
      description:
        "Mendalami rekayasa web Full-Stack, IoT ESP32 & Flutter, Flask AES-256, Docker/Kubernetes, riset Machine Learning (SVR), dan aktif di HMIF ITENAS, KMI, serta Dies Natalis ke-52.",
      highlights: [
        "Proyek IoT, Python, Spring Boot, & Next.js di GitHub (@cubadakanda)",
        "HMIF ITENAS (Sponsorship), KMI, & LO Guest Star Dies Natalis ke-52",
      ],
      side: "right",
    },
    {
      id: "journey-ptdi",
      year: "JUL — OKT 2026",
      displayYear: "2026",
      type: "experience",
      stageTitle: "INDUSTRI / MAGANG PTDI",
      title: "Web Developer Intern @ PT. Dirgantara Indonesia",
      organization: "PT. Dirgantara Indonesia (Persero)",
      location: "Kota Bandung, Indonesia",
      description:
        "Mengembangkan Portal Assessment Test & Web PTDI berbasis Laravel 12/Livewire serta mengeksekusi remediasi keamanan VAPT dari audit CSIRT pada aplikasi PPID & Web Publik.",
      highlights: [
        "Laravel 12, Livewire Volt, Filament Admin, MySQL & GitLab CI/CD",
        "Mitigasi VAPT: XSS Sanitizer, CSV Formula Guard, RateLimiter & Fail2ban logs",
      ],
      side: "left",
      isCurrent: true,
    },
  ],
  en: [
    {
      id: "journey-sd",
      year: "2011 — 2017",
      displayYear: "2011",
      type: "education",
      stageTitle: "ROOT / FIRST CURIOSITY",
      title: "SDN 04 Pasar Taluk",
      organization: "Elementary Education",
      location: "Indonesia",
      description:
        "First sparked curiosity in computers, foundational mathematics, and how digital tools work behind the scenes.",
      highlights: [
        "Core science & numeracy foundations",
        "Early curiosity in personal computing",
      ],
      side: "left",
    },
    {
      id: "journey-smp-sma",
      year: "2017 — 2022",
      displayYear: "2019",
      type: "education",
      stageTitle: "FOUNDATION / LOGIC",
      title: "SMPN 3 & SMAN 1 Batang Kapas",
      organization: "High School (Natural Sciences)",
      location: "West Sumatra, Indonesia",
      description:
        "Developed analytical reasoning, quantitative problem-solving, and committed to pursuing Informatics Engineering.",
      highlights: [
        "Analytical math & scientific reasoning",
        "Digital literacy & web exploration",
      ],
      side: "right",
    },
    {
      id: "journey-work-2022",
      year: "2022",
      displayYear: "2022",
      type: "experience",
      stageTitle: "OPERATIONS / RETAIL & EVENTS",
      title: "Retail Operations & Wedding Organizer Crew",
      organization: "Field & Customer Operations",
      location: "Indonesia",
      description:
        "Worked hands-on in retail cashier & inventory operations alongside coordinating live wedding event rundowns and cross-vendor logistics.",
      highlights: [
        "Customer service, POS cashier transactions, & daily inventory tracking",
        "Live event rundown execution & multi-vendor coordination",
      ],
      side: "left",
    },
    {
      id: "journey-itenas",
      year: "2023 — PRESENT",
      displayYear: "2023",
      type: "education",
      stageTitle: "ENGINEERING / CAMPUS",
      title: "B.Sc. Informatics @ ITENAS Bandung",
      organization: "Institut Teknologi Nasional Bandung",
      location: "Bandung, Indonesia",
      description:
        "Built full-stack web apps, ESP32 MQTT + Flutter IoT projects, encrypted Flask backends, Docker/Kubernetes labs, and ML (SVR) thesis research while active in HMIF, KMI, & Dies Natalis 52.",
      highlights: [
        "Open-source & academic engineering repos on GitHub (@cubadakanda)",
        "HMIF ITENAS (Sponsorship), KMI, & Guest Star Liaison Officer",
      ],
      side: "right",
    },
    {
      id: "journey-ptdi",
      year: "JUL — OCT 2026",
      displayYear: "2026",
      type: "experience",
      stageTitle: "INDUSTRY / AEROSPACE INTERN",
      title: "Web Developer Intern @ PT. Dirgantara Indonesia",
      organization: "Indonesian Aerospace (PTDI)",
      location: "Bandung, Indonesia",
      description:
        "Engineered Laravel 12/Livewire Assessment & Corporate Web portals and delivered CSIRT VAPT security remediation across PTDI public and PPID systems.",
      highlights: [
        "Laravel 12, Livewire Volt, Filament Admin, MySQL & GitLab CI/CD",
        "VAPT fixes: XSS Sanitizer, CSV Formula Guard, RateLimiter & Fail2ban logs",
      ],
      side: "left",
      isCurrent: true,
    },
  ],
};

const timelineByLang: Record<Lang, TimelineItem[]> = {
  id: [
    {
      id: "stage-sma",
      year: "2019 — 2022",
      role: "Ilmu Pengetahuan Alam (IPA)",
      organization: "SMAN 1 Batang Kapas",
      location: "Sumatera Barat, Indonesia",
      description:
        "Pendidikan menengah atas jurusan IPA sebagai pondasi logika analitis, matematika, dan minat awal di bidang teknologi informasi.",
      highlights: ["Penalaran analitis & sains komputasi dasar", "Memilih jalur sarjana S1 Informatika"],
      treeStage: "FOUNDATION",
      badge: "SMAN 1 Batang Kapas",
      iconName: "school",
    },
    {
      id: "stage-work-2022",
      year: "2022",
      role: "Penjaga Toko & Kasir (Pengalaman Kerja)",
      organization: "Operasional Toko Ritel",
      location: "Indonesia",
      description:
        "Pengalaman kerja nyata melayani pelanggan, mengoperasikan transaksi kasir tunai/non-tunai, serta mengelola rekap stok barang harian.",
      highlights: ["Operasional kasir (POS) & pelayanan ramah", "Rekap inventaris & disiplin operasional"],
      treeStage: "WORK ETHIC",
      badge: "Retail Operations 2022",
      iconName: "laptop",
    },
    {
      id: "stage-itenas",
      year: "2023 — SEKARANG",
      role: "Mahasiswa S1 Informatika (Semester 7)",
      organization: "Institut Teknologi Nasional (ITENAS) Bandung",
      location: "Kota Bandung, Indonesia",
      description:
        "Mendalami rekayasa web Full-Stack, IoT ESP32 & Flutter, Flask AES-256, Docker/Kubernetes, dan riset Machine Learning (SVR). Aktif di HMIF, KMI, serta Dies Natalis ke-52.",
      highlights: [
        "Full-Stack Web (Next.js, TypeScript, Laravel, Python) & IoT",
        "HMIF ITENAS (Sponsorship), LO Dies Natalis 52, & Wedding Organizer",
      ],
      treeStage: "ENGINEERING / DEGREE",
      badge: "S1 Informatika ITENAS",
      iconName: "graduation",
    },
    {
      id: "stage-ptdi",
      year: "JUL — OKT 2026",
      role: "Web Developer Intern (Kerja Praktek)",
      organization: "PT. Dirgantara Indonesia (Persero)",
      location: "Kota Bandung, Indonesia",
      description:
        "Mengembangkan dan mengamankan aplikasi web internal & publik BUMN kedirgantaraan menggunakan Laravel 12, Livewire, Filament Admin, dan MySQL.",
      highlights: [
        "Redesain Portal Assessment Test & otomatisasi import/export Excel",
        "Remediasi VAPT (XSS/HTML sanitizer, CSV guard, RateLimiter, Fail2ban)",
      ],
      treeStage: "INDUSTRY / ENTERPRISE",
      badge: "Magang BUMN PTDI",
      iconName: "code",
    },
  ],
  en: [
    {
      id: "stage-sma",
      year: "2019 — 2022",
      role: "Natural Sciences Track",
      organization: "SMAN 1 Batang Kapas",
      location: "West Sumatra, Indonesia",
      description:
        "High school science foundation focused on analytical logic, mathematics, and early computing.",
      highlights: ["Quantitative logic & problem solving", "Prepared for Informatics Engineering"],
      treeStage: "FOUNDATION",
      badge: "SMAN 1 Batang Kapas",
      iconName: "school",
    },
    {
      id: "stage-work-2022",
      year: "2022",
      role: "Retail Store Operator & Cashier",
      organization: "Retail Operations",
      location: "Indonesia",
      description:
        "Hands-on retail experience handling POS transactions, daily inventory tracking, and customer service.",
      highlights: ["POS cash/non-cash handling", "Daily stock reconciliation & discipline"],
      treeStage: "WORK ETHIC",
      badge: "Retail Operations 2022",
      iconName: "laptop",
    },
    {
      id: "stage-itenas",
      year: "2023 — PRESENT",
      role: "B.Sc. Informatics Student (7th Semester)",
      organization: "Institut Teknologi Nasional (ITENAS) Bandung",
      location: "Bandung, Indonesia",
      description:
        "Focused on Full-Stack web systems, ESP32 + Flutter IoT, encrypted Python/Flask, Docker/Kubernetes, and Machine Learning (SVR) thesis research.",
      highlights: [
        "Full-Stack Web (Next.js, TypeScript, Laravel, Python) & IoT",
        "HMIF ITENAS (Sponsorship), Dies Natalis LO, & Wedding Organizer",
      ],
      treeStage: "ENGINEERING / DEGREE",
      badge: "Informatics ITENAS",
      iconName: "graduation",
    },
    {
      id: "stage-ptdi",
      year: "JUL — OCT 2026",
      role: "Web Developer Intern",
      organization: "PT. Dirgantara Indonesia (Indonesian Aerospace)",
      location: "Bandung, Indonesia",
      description:
        "Engineered and hardened corporate & public aerospace portals using Laravel 12, Livewire, Filament Admin, and MySQL.",
      highlights: [
        "Redesigned Assessment Test Portal & Excel import/export pipelines",
        "Executed CSIRT VAPT security fixes (XSS, CSV guard, RateLimiter, Fail2ban)",
      ],
      treeStage: "INDUSTRY / ENTERPRISE",
      badge: "Indonesian Aerospace Intern",
      iconName: "code",
    },
  ],
};

const currentlyByLang: Record<Lang, CurrentlyItem[]> = {
  id: [
    {
      title: "Skripsi & Riset Semester 7",
      description: "Menyusun riset Machine Learning (Support Vector Regression / SVR) di S1 Informatika ITENAS Bandung.",
      tags: ["Skripsi ITENAS", "Python", "Machine Learning (SVR)"],
    },
    {
      title: "Remote Full-Stack Readiness",
      description: "Memperkuat portofolio Next.js, TypeScript, Laravel 12, Docker, & IoT siap kerja remote.",
      tags: ["Next.js 16", "TypeScript", "Laravel 12", "Docker"],
    },
    {
      title: "Growth, Ads & Tech Content",
      description: "Mempelajari Google Ads Search & Measurement (Skillshop) serta membangun kanal konten teknologi.",
      tags: ["Google Ads", "GA4 / GTM", "Content Creation"],
    },
  ],
  en: [
    {
      title: "7th-Semester Thesis Research",
      description: "Conducting Machine Learning forecasting research (Support Vector Regression / SVR) at ITENAS Bandung.",
      tags: ["ITENAS Thesis", "Python", "Machine Learning (SVR)"],
    },
    {
      title: "Remote Full-Stack Readiness",
      description: "Polishing production Next.js, TypeScript, Laravel 12, Docker, and IoT systems for remote engineering roles.",
      tags: ["Next.js 16", "TypeScript", "Laravel 12", "Docker"],
    },
    {
      title: "Growth, Ads & Tech Content",
      description: "Studying Google Ads Search & Measurement (Skillshop) and creating technical short-form content.",
      tags: ["Google Ads", "GA4 / GTM", "Tech Content"],
    },
  ],
};

/** Returns all localized portfolio data and UI labels for the active language. */
export function getSiteData(lang: Lang) {
  return {
    site: siteByLang[lang],
    ui: uiText[lang],
    skillNodes: skillNodesByLang[lang],
    projects: projectsByLang[lang],
    journeyMilestones: journeyByLang[lang],
    timeline: timelineByLang[lang],
    currentlyData: currentlyByLang[lang],
  };
}

// Default Indonesian exports kept for static routing and backward compatibility
export const site: SiteConfig = siteByLang.id;
export const skillNodes: SkillNode[] = skillNodesByLang.id;
export const projects: Project[] = projectsByLang.id;
export const journeyMilestones: JourneyItem[] = journeyByLang.id;
export const timeline: TimelineItem[] = timelineByLang.id;
export const currentlyData: CurrentlyItem[] = currentlyByLang.id;

export const skillsGrouped: SkillGroup[] = [
  {
    category: "BAHASA & FRONTEND",
    items: ["TypeScript", "JavaScript", "React 19", "Next.js 16", "Tailwind CSS", "Livewire", "Flutter"],
  },
  {
    category: "BACKEND & KEAMANAN WEB",
    items: ["PHP", "Laravel 12", "Filament Admin", "Python (Flask)", "Node.js", "VAPT Remediation", "AES-256"],
  },
  {
    category: "IOT, DATABASE & DATA",
    items: ["ESP32 & MicroPython", "MQTT", "MySQL", "PostgreSQL", "SQLite", "Machine Learning (SVR)"],
  },
  {
    category: "DEVOPS, TOOLS & GROWTH",
    items: ["Git & GitHub", "GitLab CI/CD", "Docker", "Linux (Arch)", "Google Ads & Measurement", "Figma & Canva"],
  },
  {
    category: "KOMPETENSI NON-TEKNIS",
    items: ["UAT & Dokumentasi Teknis", "Event & Vendor Coordination", "Komunikasi Klien", "Kerja Tim & Remote"],
  },
];
