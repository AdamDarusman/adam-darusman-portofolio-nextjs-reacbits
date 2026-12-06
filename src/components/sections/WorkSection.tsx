"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROJECTS, type ProjectItem } from "@/src/data/projects";
import CaseStudyModal from "@/src/components/modals/CaseStudyModal";

gsap.registerPlugin(ScrollTrigger);

function HorizontalProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  return (
    <article
      onClick={() => onSelect(project)}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setSpot({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="work-card relative group cursor-pointer shrink-0 w-[84vw] sm:w-[70vw] md:w-[52vw] lg:w-[44vw] max-w-[640px] snap-center rounded-3xl border border-subtle bg-surface/90 overflow-hidden transition-all duration-300 hover:border-fg/35 flex flex-col shadow-lg"
    >
      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${spot.x}px ${spot.y}px, rgba(59,130,246,0.14), transparent 65%)`,
        }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      />

      {/* Top Card Bar */}
      <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-subtle bg-elevated/40">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-accent font-semibold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-[11px] font-mono text-muted uppercase tracking-wider">
            {project.category} • {project.year}
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-surface border border-subtle text-[10px] font-mono text-fg">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {project.status}
        </span>
      </div>

      {/* Preview Media */}
      <div className="relative w-full aspect-[16/9] bg-elevated overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 84vw, 44vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-emerald-500/20 via-blue-500/15 to-indigo-500/20 p-6 text-center transition-transform duration-700 group-hover:scale-105">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted mb-1">
              Crowd IT 2025 • 1st Place
            </span>
            <span className="font-serif italic text-4xl sm:text-5xl text-fg">
              {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="relative z-10 p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <p className="text-[11px] font-mono text-accent mb-1 truncate">
            {project.role}
          </p>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-muted line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-subtle">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-elevated text-muted border border-subtle"
              >
                {t}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 text-xs font-mono text-fg group-hover:translate-x-1 transition-transform">
            Case Study →
          </span>
        </div>
      </div>
    </article>
  );
}

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const totalCount = String(PROJECTS.length).padStart(2, "0");

  useGSAP(
    () => {
      const trigger = triggerRef.current;
      const track = trackRef.current;
      if (!trigger || !track) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - trigger.clientWidth + 48);

        if (getDistance() <= 10) {
          gsap.set(track, { x: 0 });
          return;
        }

        gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger,
            pin: true,
            scrub: true,
            start: "top 76px",
            end: () => `+=${getDistance() * 1.15}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
              if (counterRef.current) {
                const step = Math.min(
                  PROJECTS.length,
                  Math.max(1, Math.round(self.progress * (PROJECTS.length - 1)) + 1)
                );
                counterRef.current.textContent = `${String(step).padStart(2, "0")} / ${totalCount}`;
              }
            },
          },
        });
      });

      ScrollTrigger.refresh();
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="border-t border-subtle overflow-x-clip"
    >
      <div ref={triggerRef} className="py-16 sm:py-20">
        {/* Section Header */}
        <div className="container mx-auto px-6 lg:px-16 mb-10">
          <div>
            <p className="text-xs font-mono tracking-[0.2em] text-muted uppercase mb-2">
              Selected Works ({totalCount})
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Featured{" "}
              <span className="font-serif italic font-normal text-muted">
                case studies
              </span>
            </h2>
          </div>

          {/* Horizontal Scroll Progress Indicator */}
          <div className="flex items-center gap-4 mt-5 sm:mt-6">
            <span ref={counterRef} className="text-[11px] font-mono text-muted shrink-0">
              01 / {totalCount}
            </span>
            <div className="h-[2px] flex-1 bg-subtle rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                style={{ transform: "scaleX(0)" }}
                className="h-full w-full origin-left bg-accent will-change-transform"
              />
            </div>
            <span className="text-[10px] font-mono tracking-[0.2em] text-muted uppercase shrink-0">
              Scroll to Slide →
            </span>
          </div>
        </div>

        {/* Horizontal Track (Pinned scrub on mobile & desktop) */}
        <div className="w-full overflow-visible px-5 sm:px-6 lg:px-16 pb-4">
          <div ref={trackRef} className="flex items-stretch gap-6 w-max will-change-transform">
            {PROJECTS.map((project, idx) => (
              <HorizontalProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
