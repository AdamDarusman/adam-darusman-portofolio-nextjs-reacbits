"use client";

import { useState } from "react";
import { PROFILE } from "@/src/data/profile";
import { TECH_STACK } from "@/src/data/techStack";
import { usePortfolio } from "@/src/context/PortfolioContext";
import LanyardCanvas from "@/src/components/three/LanyardCanvas";
import ResumeModal from "@/src/components/modals/ResumeModal";

const METRICS = [
  { label: "Experience", value: "3+ Yrs", detail: "Frontend Web Development" },
  { label: "Industry Roles", value: "03", detail: "PT Solu & PT Matra Hillindo" },
  { label: "Achievement", value: "1st", detail: "Crowd IT 2025 (Student)" },
  { label: "Tech Stack", value: String(TECH_STACK.length), detail: "Frontend, Backend & Tools" },
];

function SpotlightMetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        });
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className="relative rounded-2xl border border-subtle bg-surface/80 p-5 overflow-hidden transition-colors hover:border-fg/25"
    >
      <div
        aria-hidden="true"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${pos.x}px ${pos.y}px, rgba(59,130,246,0.14), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />
      <p className="relative z-10 text-[10px] font-mono tracking-[0.2em] text-muted uppercase">
        {label}
      </p>
      <p className="relative z-10 mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-fg font-mono">
        {value}
      </p>
      <p className="relative z-10 mt-1 text-xs text-muted">{detail}</p>
    </div>
  );
}

export default function HighlightsSection() {
  const { scrollToSection, openContactModal } = usePortfolio();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <section
      id="highlights"
      className="container mx-auto px-6 lg:px-16 py-24"
    >
      {/* Top 4 Spotlight Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {METRICS.map((item) => (
          <SpotlightMetricCard
            key={item.label}
            label={item.label}
            value={item.value}
            detail={item.detail}
          />
        ))}
      </div>

      {/* Editorial About + 3D Interactive Lanyard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-mono tracking-[0.2em] text-muted uppercase">
            About &amp; Craftsmanship
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
            Crafting systems with{" "}
            <span className="font-serif italic font-normal text-muted">
              clarity &amp; motion
            </span>
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            Saya {PROFILE.name} {PROFILE.lastName}, Frontend Developer dengan pengalaman lebih dari 3
            tahun membangun aplikasi web menggunakan Vue.js, Next.js, React.js, Laravel, Angular,
            dan PHP — berfokus pada UI/UX responsif, animasi interaktif, dan performa tinggi.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setResumeOpen(true)}
              className="px-5 py-2.5 rounded-full bg-fg text-bg text-xs font-medium hover:opacity-90 transition-opacity"
            >
              Preview CV
            </button>
            <button
              onClick={() => scrollToSection("work")}
              className="px-5 py-2.5 rounded-full border border-subtle text-fg text-xs font-medium hover:bg-elevated transition-colors"
            >
              Explore Projects
            </button>
            <button
              onClick={openContactModal}
              className="px-5 py-2.5 rounded-full border border-subtle text-muted hover:text-fg text-xs font-medium transition-colors"
            >
              Get in Touch
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <LanyardCanvas />
        </div>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
