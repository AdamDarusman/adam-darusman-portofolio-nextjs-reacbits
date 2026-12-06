export interface TimelineEntry {
  id: string;
  type: "Work" | "Education";
  period: string;
  title: string;
  organization: string;
  badge: string;
  points: string[];
  tags: string[];
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "solu-contract",
    type: "Work",
    period: "07/2024 – Present",
    title: "Frontend Developer (Contract)",
    organization: "PT Solu Filantropi Teknologi",
    badge: "Current",
    points: [
      "Developed and customized web applications using PHP, Vue.js, and Docker based on client requirements.",
      "Drove project planning by proposing UI/UX design concepts and recommending suitable development tools.",
      "Created engaging animations and interactive elements aligned with design requirements to boost engagement.",
      "Conducted QA, debugging, and managed application data with MySQL and PostgreSQL.",
    ],
    tags: ["Vue.js", "PHP", "Docker", "MySQL", "PostgreSQL"],
  },
  {
    id: "unpam",
    type: "Education",
    period: "07/2024 – Present",
    title: "Bachelor's Degree in Informatics Engineering",
    organization: "Universitas Pamulang",
    badge: "1st Place Crowd IT 2025",
    points: [
      "1st Place Winner – Crowd IT 2025 (Student Category).",
      "Developed EcoBuddy mobile application prototype using Design Thinking methodology.",
      "Focused on Frontend Development, UI/UX Design, and Web Application Development.",
    ],
    tags: ["Informatics Engineering", "UI/UX Design", "Design Thinking"],
  },
  {
    id: "solu-intern",
    type: "Work",
    period: "02/2024 – 06/2024",
    title: "Frontend Developer (Internship)",
    organization: "PT Solu Filantropi Teknologi",
    badge: "Internship",
    points: [
      "Assisted in developing and maintaining web applications using Vue.js and Laravel.",
      "Designed and enhanced user-friendly web interfaces to improve UX and accessibility.",
      "Improved website responsiveness across devices, refined UI components, and fixed bugs.",
    ],
    tags: ["Vue.js", "Laravel", "Responsive UI"],
  },
  {
    id: "matra-intern",
    type: "Work",
    period: "02/2023 – 12/2023",
    title: "Frontend Developer (Internship)",
    organization: "PT Matra Hillindo Teknologi",
    badge: "Internship",
    points: [
      "Developed and maintained web applications using Laravel, Next.js, Angular, and JavaScript.",
      "Designed responsive user interfaces using Tailwind CSS across devices and screen sizes.",
      "Completed a 3-month on-site support assignment, handling installation, troubleshooting, and user training.",
    ],
    tags: ["Next.js", "Angular", "Laravel", "Tailwind CSS"],
  },
];
