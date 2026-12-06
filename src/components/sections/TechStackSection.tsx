"use client";

import { useState } from "react";
import {
  TECH_STACK,
  type SkillCategory,
  type SkillLevel,
  type TechItem,
} from "@/src/data/techStack";
import KineticMarquee from "@/src/components/motion/KineticMarquee";
import ScrollReveal from "@/src/components/motion/ScrollReveal";
import TechDetailModal from "@/src/components/modals/TechDetailModal";

const TABS: ("All" | SkillCategory)[] = ["All", "Frontend", "Backend & DB", "Tools & Design"];

const LEVEL_STYLES: Record<SkillLevel, string> = {
  Expert: "bg-emerald-500/10 text-emerald-400 border-emerald-500/25",
  Advanced: "bg-blue-500/10 text-blue-400 border-blue-500/25",
  Intermediate: "bg-amber-500/10 text-amber-400 border-amber-500/25",
  Basic: "bg-slate-500/10 text-muted border-subtle",
};

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState<"All" | SkillCategory>("All");
  const [selectedSkill, setSelectedSkill] = useState<TechItem | null>(null);

  const items =
    activeTab === "All"
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeTab);

  return (
    <section
      id="tech-stack"
      className="py-24 border-t border-subtle overflow-hidden"
    >
      {/* Kinetic Skill Marquee */}
      <div className="mb-14 space-y-3">
        <KineticMarquee
          items={TECH_STACK.map((s) => `${s.name} • ${s.level}`)}
          speedSeconds={32}
          variant="pills"
        />
      </div>

      <div className="container mx-auto px-6 lg:px-16">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-mono tracking-[0.2em] text-muted uppercase mb-2">
                Ecosystem &amp; Proficiency • Click to Inspect
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                Tools &amp;{" "}
                <span className="font-serif italic font-normal text-muted">
                  technologies
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    activeTab === tab
                      ? "bg-fg text-bg border-fg"
                      : "border-subtle text-muted hover:text-fg hover:bg-elevated"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {items.map((skill) => (
              <button
                type="button"
                key={skill.name}
                onClick={() => setSelectedSkill(skill)}
                className="group text-left rounded-2xl border border-subtle bg-surface/85 p-4 sm:p-5 flex flex-col justify-between gap-3 sm:gap-4 hover:border-accent/45 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-lg cursor-pointer"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-2 w-full">
                  <span className="text-sm sm:text-lg font-medium text-fg group-hover:text-accent transition-colors break-words">
                    {skill.name}
                  </span>
                  <span
                    className={`w-fit px-2.5 py-0.5 rounded-full text-[10px] font-mono border shrink-0 ${LEVEL_STYLES[skill.level]}`}
                  >
                    {skill.level}
                  </span>
                </div>
                <div className="flex items-center justify-between w-full">
                  <p className="text-[10px] sm:text-[11px] font-mono text-muted uppercase tracking-wider">
                    {skill.category}
                  </p>
                  <span className="text-[11px] font-mono text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <TechDetailModal
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </section>
  );
}
