"use client";

import { useState } from "react";
import { TIMELINE_ENTRIES } from "@/src/data/timeline";
import ScrollReveal from "@/src/components/motion/ScrollReveal";

const FILTERS = ["All", "Work", "Education"] as const;

export default function TimelineSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const entries =
    filter === "All"
      ? TIMELINE_ENTRIES
      : TIMELINE_ENTRIES.filter((entry) => entry.type === filter);

  return (
    <section
      id="timeline"
      className="container mx-auto px-6 lg:px-16 py-24 border-t border-subtle"
    >
      <ScrollReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono tracking-[0.2em] text-muted uppercase mb-2">
              Experience &amp; Education
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Career{" "}
              <span className="font-serif italic font-normal text-muted">
                journey
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  filter === item
                    ? "bg-fg text-bg border-fg"
                    : "border-subtle text-muted hover:text-fg hover:bg-elevated"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* Vertical Timeline Rail */}
      <div className="relative pl-6 sm:pl-10 border-l border-subtle space-y-6">
        {entries.map((entry, idx) => (
          <ScrollReveal key={entry.id} delay={idx * 0.08}>
            <article className="relative rounded-3xl border border-subtle bg-surface/85 p-6 sm:p-8 space-y-4 hover:border-fg/25 transition-all duration-300 hover:-translate-y-0.5">
              {/* Glowing Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[30px] sm:-left-[46px] top-8 w-3 h-3 rounded-full bg-accent ring-4 ring-bg shadow-[0_0_14px_rgba(59,130,246,0.75)]"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-mono text-accent mb-1">
                    {entry.organization}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-fg">
                    {entry.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono border border-subtle bg-elevated text-fg">
                    {entry.badge}
                  </span>
                  <span className="text-xs font-mono text-muted">
                    {entry.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-1.5 text-sm text-muted leading-relaxed">
                {entry.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-accent mt-1">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-subtle text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
