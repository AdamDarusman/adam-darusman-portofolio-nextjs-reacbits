"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { ProjectItem } from "@/src/data/projects";
import { usePortfolio } from "@/src/context/PortfolioContext";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { lenisRef } = usePortfolio();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    lenisRef.current?.stop();
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [project, onClose, lenisRef]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl border border-subtle bg-surface text-fg shadow-2xl overflow-hidden"
      >
        {/* Sticky Header Bar */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-subtle bg-surface">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              {project.category} • {project.year}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono border border-subtle bg-elevated text-fg">
              {project.status}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
          {/* Media Preview */}
          <div className="relative w-full aspect-[16/9] bg-elevated overflow-hidden">
            {project.image ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-500/20 via-blue-500/15 to-indigo-500/20 p-8 text-center">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted mb-2">
                  Design Thinking Prototype
                </span>
                <span className="font-serif italic text-4xl sm:text-5xl text-fg">
                  {project.title}
                </span>
              </div>
            )}
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-mono text-accent mb-1">{project.role}</p>
              <h3 id="case-study-title" className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {project.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-muted">
                Key Contributions
              </p>
              <ul className="space-y-1.5 text-sm text-fg/90">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-accent mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-mono border border-subtle bg-elevated text-muted"
                >
                  {t}
                </span>
              ))}
            </div>

            {(project.live || project.github) && (
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-subtle">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-fg text-bg text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    Open Live Site ↗
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full border border-subtle text-fg text-xs font-medium hover:bg-elevated transition-colors"
                  >
                    GitHub Repository ↗
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
