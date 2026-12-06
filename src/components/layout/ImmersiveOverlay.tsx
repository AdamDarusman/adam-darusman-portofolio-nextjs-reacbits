"use client";

import { useEffect, useRef } from "react";

export default function ImmersiveOverlay() {
  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;

    const aura = auraRef.current;
    const ring = ringRef.current;
    if (!aura || !ring) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let auraX = targetX;
    let auraY = targetY;
    let ringX = targetX;
    let ringY = targetY;
    let isHoveringInteractive = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      aura.style.opacity = "1";
      ring.style.opacity = "1";

      const el = e.target as HTMLElement | null;
      isHoveringInteractive = !!el?.closest("a, button, [role='button'], article");
    };

    const handleLeave = () => {
      aura.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    const tick = () => {
      auraX += (targetX - auraX) * 0.08;
      auraY += (targetY - auraY) * 0.08;
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;

      aura.style.transform = `translate3d(${auraX - 220}px, ${auraY - 220}px, 0)`;

      const scale = isHoveringInteractive ? 1.7 : 1;
      ring.style.transform = `translate3d(${ringX - 14}px, ${ringY - 14}px, 0) scale(${scale})`;
      ring.style.borderColor = isHoveringInteractive
        ? "var(--accent-primary)"
        : "var(--border-subtle)";

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <>
      {/* Subtle Editorial Film/Noise Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.03] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Ambient Cursor Aura (Desktop pointer: fine only) */}
      <div
        ref={auraRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          background:
            "radial-gradient(circle, rgba(59,130,246,0.08) 0%, rgba(99,102,241,0.03) 40%, transparent 70%)",
        }}
        className="pointer-events-none fixed top-0 left-0 z-30 w-[440px] h-[440px] rounded-full will-change-transform transition-opacity duration-500 hidden md:block"
      />

      {/* Minimal Trailing Cursor Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none fixed top-0 left-0 z-50 w-7 h-7 rounded-full border border-subtle will-change-transform transition-[opacity,border-color] duration-200 hidden md:block"
      />
    </>
  );
}
