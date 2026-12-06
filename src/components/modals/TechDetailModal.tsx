"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { TechItem } from "@/src/data/techStack";
import { PROJECTS } from "@/src/data/projects";
import { TIMELINE_ENTRIES } from "@/src/data/timeline";
import { usePortfolio } from "@/src/context/PortfolioContext";

interface TechDetailModalProps {
  skill: TechItem | null;
  onClose: () => void;
}

export default function TechDetailModal({ skill, onClose }: TechDetailModalProps) {
  const { lenisRef } = usePortfolio();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!skill) return;

    lenisRef.current?.stop();
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: 20, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }
      );
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [skill, onClose, lenisRef]);

  if (!skill) return null;

  const needle = skill.name.toLowerCase().replace(/\.js$/i, "");

  const matchedProjects = PROJECTS.filter((p) =>
    p.tech.some((t) => t.toLowerCase().includes(needle))
  );

  const matchedExperience = TIMELINE_ENTRIES.filter(
    (e) =>
      e.tags.some((t) => t.toLowerCase().includes(needle)) ||
      e.points.some((pt) => pt.toLowerCase().includes(needle))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tech-detail-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-3xl border border-subtle bg-surface text-fg shadow-2xl overflow-hidden"
      >
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-subtle bg-surface">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              {skill.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-subtle bg-elevated text-accent">
              {skill.level}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close skill detail"
            className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-colors"
          >
            ✕
          </button>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6"
        >
          <div>
            <p className="text-xs font-mono text-accent mb-1">Proven Skill</p>
            <h3 id="tech-detail-title" className="text-2xl sm:text-3xl font-semibold">
              {skill.name}
            </h3>
          </div>

          {/* Matched Projects */}
          <div className="space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              Verified Projects ({matchedProjects.length})
            </p>
            {matchedProjects.length > 0 ? (
              <div className="space-y-2.5">
                {matchedProjects.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-2xl border border-subtle bg-elevated/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-fg">{proj.title}</p>
                      <p className="text-xs text-muted">{proj.role}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full bg-fg text-bg text-[11px] font-medium hover:opacity-90"
                        >
                          Live ↗
                        </a>
                      )}
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full border border-subtle text-fg text-[11px] font-medium hover:bg-elevated"
                        >
                          Code ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted rounded-2xl border border-subtle bg-elevated/30 p-4">
                Digunakan dalam pengembangan aplikasi internal &amp; proyek klien di perusahaan.
              </p>
            )}
          </div>

          {/* Matched Work Experience */}
          {matchedExperience.length > 0 && (
            <div className="space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
                Applied in Experience ({matchedExperience.length})
              </p>
              <div className="space-y-2.5">
                {matchedExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-subtle bg-elevated/40 p-4 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-fg">{exp.title}</p>
                      <span className="text-[11px] font-mono text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-accent">
                      {exp.organization}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
