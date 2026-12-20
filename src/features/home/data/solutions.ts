export interface SolutionItem {
  id: string;
  category: string;
  title: string;
  description: string;
  features: string[];
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "ai-platforms",
    category: "AI PLATFORMS",
    title: "Intelligent Assistants & AI SaaS",
    description:
      "Intelligent assistants, workflow automation, and custom generative AI products tailored for business scale.",
    features: ["Custom LLM Workflows", "Automated Agents", "Knowledge Retrieval"],
  },
  {
    id: "mobile-apps",
    category: "MOBILE",
    title: "Native & Multiplatform Ecosystems",
    description:
      "Flutter, Kotlin, and cross-platform mobile applications crafted with high fluid performance.",
    features: ["iOS & Android", "Offline Sync", "Smooth 60FPS UI"],
  },
  {
    id: "web-platforms",
    category: "WEB",
    title: "Next-Gen Web Platforms & Dashboards",
    description:
      "Modern web platforms, interactive real-time dashboards, and web applications built with Next.js.",
    features: ["App Router Architecture", "Server Side Rendering", "Interactive 3D"],
  },
  {
    id: "cloud-infrastructure",
    category: "CLOUD",
    title: "Scalable Infrastructure & Backend APIs",
    description:
      "Robust REST and GraphQL APIs, cloud microservices, and containerized backend systems on AWS.",
    features: ["High Throughput", "Database Optimization", "CI/CD Pipelines"],
  },
  {
    id: "automation",
    category: "AUTOMATION",
    title: "Enterprise Process Automation",
    description:
      "Streamlined operational workflows connecting disparate software tools with intelligent automation.",
    features: ["API Integration", "Background Processing", "Data Pipelines"],
  },
  {
    id: "custom-software",
    category: "CUSTOM SOFTWARE",
    title: "End-to-End Enterprise Systems",
    description:
      "Bespoke digital product engineering designed from domain architecture to production launch.",
    features: ["Clean Architecture", "Modular Scale", "Security Hardening"],
  },
];
