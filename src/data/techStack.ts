export type SkillLevel = "Expert" | "Advanced" | "Intermediate" | "Basic";
export type SkillCategory = "Frontend" | "Backend & DB" | "Tools & Design";

export interface TechItem {
  name: string;
  level: SkillLevel;
  category: SkillCategory;
}

export const TECH_STACK: TechItem[] = [
  { name: "Vue.js", level: "Expert", category: "Frontend" },
  { name: "Next.js", level: "Expert", category: "Frontend" },
  { name: "React.js", level: "Expert", category: "Frontend" },
  { name: "Angular", level: "Expert", category: "Frontend" },
  { name: "TypeScript", level: "Expert", category: "Frontend" },
  { name: "JavaScript", level: "Expert", category: "Frontend" },
  { name: "Tailwind CSS", level: "Expert", category: "Frontend" },
  { name: "Node.js", level: "Expert", category: "Backend & DB" },
  { name: "Laravel", level: "Advanced", category: "Backend & DB" },
  { name: "PHP", level: "Intermediate", category: "Backend & DB" },
  { name: "MySQL", level: "Basic", category: "Backend & DB" },
  { name: "PostgreSQL", level: "Basic", category: "Backend & DB" },
  { name: "Docker", level: "Basic", category: "Tools & Design" },
  { name: "Figma", level: "Basic", category: "Tools & Design" },
];
