export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "mobile-app-dev",
    number: "01",
    title: "Mobile App Development",
    description:
      "Build high-performance mobile applications for Android, iOS and cross-platform environments using modern native and multiplatform frameworks.",
    tags: ["Flutter", "Kotlin", "iOS", "Android"],
  },
  {
    id: "web-dev",
    number: "02",
    title: "Web Development",
    description:
      "Modern, responsive and scalable web applications for businesses and digital products engineered with Next.js and React.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "ai-solutions",
    number: "03",
    title: "AI Solutions",
    description:
      "AI-powered products, automation, conversational AI and intelligent business solutions built for enterprise integration.",
    tags: ["LLM Integration", "AI Agents", "Python", "Automation"],
  },
  {
    id: "cloud-solutions",
    number: "04",
    title: "Cloud Solutions",
    description:
      "Scalable cloud infrastructure, backend systems, microservices, APIs and seamless deployment solutions.",
    tags: ["AWS", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "ui-ux-design",
    number: "05",
    title: "UI/UX Design",
    description:
      "Modern user experiences with strong visual hierarchy, interactive prototyping, usability and responsive systems.",
    tags: ["Design Systems", "Prototyping", "User Research", "Wireframing"],
  },
  {
    id: "digital-marketing",
    number: "06",
    title: "Digital Marketing",
    description:
      "Digital strategies, content engineering, performance marketing and technology-driven growth architectures.",
    tags: ["SEO", "Performance Marketing", "Analytics", "Growth Strategy"],
  },
];
