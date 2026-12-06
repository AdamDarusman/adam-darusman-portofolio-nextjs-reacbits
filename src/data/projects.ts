export interface ProjectItem {
  id: string;
  title: string;
  category: "Full-Stack" | "Frontend" | "UI/UX & Mobile";
  role: string;
  year: string;
  description: string;
  highlights: string[];
  tech: string[];
  status: "Active" | "Completed" | "1st Place Winner";
  image: string | null;
  github: string | null;
  live: string | null;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "gracia",
    title: "GRACIA",
    category: "Frontend",
    role: "Frontend Developer • PT Solu Filantropi Teknologi",
    year: "2024 – Present",
    description:
      "Internal operations and security monitoring system for G4S featuring real-time situation reporting, interactive geographic mapping, risk analytics dashboards, and comprehensive user management.",
    highlights: [
      "Built responsive, user-friendly interfaces using Vue.js and Tailwind CSS.",
      "Integrated real-time monitoring dashboards with Go & Swagger REST APIs.",
      "Implemented interactive animations and QA/debugging for production stability.",
    ],
    tech: ["Vue.js", "Tailwind CSS", "Go", "Swagger"],
    status: "Active",
    image: "/assets/projects/gracia.jpeg",
    github: "https://github.com/sholludev/hse-frontend",
    live: "https://hse.solu.co.id/",
  },
  {
    id: "g4s-smartpatrol",
    title: "G4S Smartpatrol",
    category: "Frontend",
    role: "Frontend Developer • PT Solu Filantropi Teknologi",
    year: "2024",
    description:
      "Centralized guard tour management system for G4S to monitor real-time patrol operations across client sites with ad-hoc tasks, checkpoint scheduling, geofencing parameters, and SOS alert tracking.",
    highlights: [
      "Developed modular TypeScript + Vue.js views for guard tour statistics & geofencing.",
      "Optimized live patrol table & SOS alert monitoring across screen sizes.",
      "Collaborated closely with backend engineers via Swagger API contracts.",
    ],
    tech: ["Vue.js", "TypeScript", "Tailwind CSS", "Go", "Swagger"],
    status: "Completed",
    image: "/assets/projects/g4s-smartpatrol.jpeg",
    github: "https://github.com/sholludev/g4s-smartpatrol-frontend",
    live: "https://smartpatrol.g4sindonesia.com",
  },
  {
    id: "sijempol",
    title: "SIJEMPOL",
    category: "Frontend",
    role: "Frontend Developer • PT Solu Filantropi Teknologi",
    year: "2024",
    description:
      "Comprehensive web-based HSE and operational management system designed to monitor, manage, and analyze workplace safety data in real-time through Situation Reports, Hazard Findings, Vehicle Inspections, and interactive Google Maps.",
    highlights: [
      "Implemented interactive Google Maps work-site mapping and statistical tracking.",
      "Crafted clean, accessible multi-module workflows for safety reporting.",
      "Ensured cross-device responsiveness and smooth UI transitions.",
    ],
    tech: ["Vue.js", "Tailwind CSS", "Go", "Swagger"],
    status: "Completed",
    image: "/assets/projects/sijempol.jpeg",
    github: "https://github.com/sholludev/sijempol-frontend",
    live: "https://sijempol.solu.co.id/dashboard",
  },
  {
    id: "ecobuddy",
    title: "EcoBuddy",
    category: "UI/UX & Mobile",
    role: "UI/UX & Product Designer • Crowd IT 2025",
    year: "2025",
    description:
      "Mobile application prototype built using Design Thinking methodology to encourage sustainable daily habits and environmental awareness — awarded 1st Place Winner at Crowd IT 2025 (Student Category).",
    highlights: [
      "Won 1st Place Winner – Crowd IT 2025 (Student Category).",
      "Applied end-to-end Design Thinking: empathy, ideation, prototyping, and usability testing.",
      "Designed intuitive mobile user flows and visual system in Figma.",
    ],
    tech: ["Figma", "Design Thinking", "UI/UX Design", "Mobile Prototype"],
    status: "1st Place Winner",
    image: null,
    github: null,
    live: null,
  },
];
