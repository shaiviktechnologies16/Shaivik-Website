export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  gradient: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "neural-ai-platform",
    number: "01",
    title: "Neural Operations & Intelligence Platform",
    category: "AI PLATFORM",
    description:
      "Enterprise AI architecture orchestrating multi-agent automation, semantic knowledge search, and real-time operational insights.",
    techStack: ["Next.js 16", "Python", "TypeScript", "Vector DB"],
    gradient: "from-blue-600/30 via-cyan-500/20 to-slate-900",
  },
  {
    id: "omnichannel-mobile-suite",
    number: "02",
    title: "OmniChannel Cross-Platform Mobile Suite",
    category: "MOBILE APPLICATION",
    description:
      "High-performance native mobile experience with offline-first synchronization, biometrics, and dynamic reactive UI.",
    techStack: ["Flutter", "Kotlin", "Firebase", "Clean Architecture"],
    gradient: "from-cyan-600/30 via-blue-500/20 to-slate-900",
  },
  {
    id: "cloud-engine-infrastructure",
    number: "03",
    title: "High-Scale Distributed Cloud Infrastructure",
    category: "CLOUD / BACKEND",
    description:
      "Microservices architecture handling millions of daily API requests with automated auto-scaling and low-latency data streaming.",
    techStack: ["Node.js", "PostgreSQL", "AWS", "Docker"],
    gradient: "from-indigo-600/30 via-cyan-500/20 to-slate-900",
  },
];
