export interface TechnologyCategory {
  category: string;
  items: string[];
}

export const TECHNOLOGIES_DATA: TechnologyCategory[] = [
  {
    category: "Mobile",
    items: ["Flutter", "Kotlin", "Jetpack Compose", "Kotlin Multiplatform", "iOS / Android Native"],
  },
  {
    category: "Web & Frontend",
    items: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Three.js / WebGL"],
  },
  {
    category: "Backend & Cloud",
    items: ["Node.js", "NestJS", "PostgreSQL", "Firebase", "AWS", "Docker"],
  },
  {
    category: "AI & Data",
    items: [
      "AI / LLM Integration",
      "Conversational AI",
      "Python",
      "Vector Databases",
      "Automation",
    ],
  },
];
