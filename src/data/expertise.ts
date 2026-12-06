export interface ExpertiseItem {
  number: string;
  title: string;
  summary: string;
  tools: string[];
}

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    number: "01",
    title: "Frontend Architecture & SPA",
    summary:
      "Building scalable, maintainable single-page and SSR web applications with clean component boundaries, TypeScript safety, and modern web standards.",
    tools: ["Vue.js", "Next.js", "React.js", "Angular", "TypeScript"],
  },
  {
    number: "02",
    title: "Interactive UI/UX & Motion",
    summary:
      "Designing responsive, user-friendly interfaces and crafting smooth 60fps animations that elevate usability and receive strong client adoption.",
    tools: ["Tailwind CSS", "GSAP", "Lenis", "Figma", "Design Thinking"],
  },
  {
    number: "03",
    title: "Full-Stack & Data Integration",
    summary:
      "Connecting frontend interfaces with reliable backend services, REST APIs, and relational databases to support real-time business operations.",
    tools: ["Laravel", "PHP", "Node.js", "MySQL", "PostgreSQL"],
  },
  {
    number: "04",
    title: "Quality Assurance & On-Site Delivery",
    summary:
      "Conducting structured debugging, cross-device testing, Dockerized workflows, and hands-on client training for smooth production rollout.",
    tools: ["Docker", "QA & Debugging", "User Training", "On-Site Support"],
  },
];
