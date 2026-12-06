"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE } from "@/src/data/profile";
import { TIMELINE_ENTRIES } from "@/src/data/timeline";
import { TECH_STACK } from "@/src/data/techStack";
import { usePortfolio } from "@/src/context/PortfolioContext";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { lenisRef } = usePortfolio();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose, lenisRef]);

  if (!open) return null;

  const workEntries = TIMELINE_ENTRIES.filter((e) => e.type === "Work");
  const eduEntries = TIMELINE_ENTRIES.filter((e) => e.type === "Education");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl border border-subtle bg-surface text-fg shadow-2xl overflow-hidden"
      >
        {/* Sticky Top Action Bar */}
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-subtle bg-surface">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              Curriculum Vitae
            </p>
            <h3 id="resume-modal-title" className="text-base font-semibold">
              {PROFILE.name} {PROFILE.lastName}
            </h3>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-full bg-fg text-bg text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Print / Save PDF ↓
            </button>
            <button
              onClick={onClose}
              aria-label="Close resume modal"
              className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Scrollable CV Sheet */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-10 space-y-8"
        >
          {/* CV Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-subtle">
            <div>
              <h4 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {PROFILE.name} {PROFILE.lastName}
              </h4>
              <p className="text-sm font-mono text-accent mt-1">
                Web Development — Frontend
              </p>
            </div>
            <div className="text-xs font-mono text-muted space-y-1 sm:text-right">
              <p>{PROFILE.location}</p>
              <p>{PROFILE.email}</p>
              <p>{PROFILE.phone}</p>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
              Summary
            </p>
            <p className="text-sm text-fg/90 leading-relaxed">{PROFILE.bio}</p>
          </div>

          {/* Experience */}
          <div className="space-y-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
              Experience
            </p>
            <div className="space-y-6">
              {workEntries.map((job) => (
                <div key={job.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h5 className="text-base font-semibold text-fg">
                        {job.title}
                      </h5>
                      <p className="text-xs font-mono text-accent">
                        {job.organization}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-muted">
                      {job.period}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-muted">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="text-accent mt-0.5">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
              Education &amp; Achievement
            </p>
            {eduEntries.map((edu) => (
              <div key={edu.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h5 className="text-base font-semibold text-fg">
                      {edu.title}
                    </h5>
                    <p className="text-xs font-mono text-accent">
                      {edu.organization}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-muted">
                    {edu.period}
                  </span>
                </div>
                <ul className="space-y-1 text-xs sm:text-sm text-muted">
                  {edu.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-accent mt-0.5">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted">
              Skills
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {TECH_STACK.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between px-3 py-2 rounded-xl border border-subtle bg-elevated/50 text-xs"
                >
                  <span className="font-medium text-fg">{s.name}</span>
                  <span className="font-mono text-[10px] text-muted">
                    {s.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
