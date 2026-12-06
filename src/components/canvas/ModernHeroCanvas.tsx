"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/src/context/PortfolioContext";

export default function ModernHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = usePortfolio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let isVisible = true;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
    };

    const handleLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    canvas.addEventListener("mouseleave", handleLeave);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const isLight = theme === "light";

    // Soft organic bokeh / dust particles (no boxes, no lines)
    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -(Math.random() * 0.00025 + 0.00008),
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.5 ? "59, 130, 246" : "99, 102, 241",
    }));

    const draw = (time: number) => {
      if (isVisible) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        ctx.clearRect(0, 0, w, h);

        if (mouse.tx > -500) {
          mouse.x += (mouse.tx - mouse.x) * 0.08;
          mouse.y += (mouse.ty - mouse.y) * 0.08;
        } else {
          mouse.x = -9999;
          mouse.y = -9999;
        }

        const t = prefersReduced ? 0 : time * 0.0004;

        // 1. Organic Drifting Aurora / Mesh Orbs
        const orbs = [
          {
            x: w * 0.22 + Math.cos(t) * 90,
            y: h * 0.28 + Math.sin(t * 1.15) * 65,
            r: Math.max(w, h) * 0.42,
            color: isLight ? "rgba(59, 130, 246, 0.13)" : "rgba(59, 130, 246, 0.18)",
          },
          {
            x: w * 0.78 + Math.sin(t * 0.85) * 95,
            y: h * 0.48 + Math.cos(t * 0.75) * 70,
            r: Math.max(w, h) * 0.46,
            color: isLight ? "rgba(99, 102, 241, 0.11)" : "rgba(99, 102, 241, 0.16)",
          },
          {
            x: w * 0.48 + Math.cos(t * 0.65) * 75,
            y: h * 0.8 + Math.sin(t * 1.05) * 55,
            r: Math.max(w, h) * 0.36,
            color: isLight ? "rgba(14, 165, 233, 0.10)" : "rgba(6, 182, 212, 0.12)",
          },
        ];

        for (const orb of orbs) {
          const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
          grad.addColorStop(0, orb.color);
          grad.addColorStop(0.55, orb.color.replace(/[\d.]+\)$/, "0.03)"));
          grad.addColorStop(1, "transparent");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
        }

        // 2. Soft Interactive Cursor Glow
        if (mouse.x > -500) {
          const cursorGrad = ctx.createRadialGradient(
            mouse.x,
            mouse.y,
            0,
            mouse.x,
            mouse.y,
            260
          );
          cursorGrad.addColorStop(
            0,
            isLight ? "rgba(59, 130, 246, 0.10)" : "rgba(96, 165, 250, 0.13)"
          );
          cursorGrad.addColorStop(1, "transparent");
          ctx.fillStyle = cursorGrad;
          ctx.fillRect(0, 0, w, h);
        }

        // 3. Soft Floating Bokeh Particles
        for (const p of particles) {
          if (!prefersReduced) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -0.02) p.y = 1.02;
            if (p.x < -0.02) p.x = 1.02;
            if (p.x > 1.02) p.x = -0.02;
          }

          const px = p.x * w;
          const py = p.y * h;
          const twinkle = 0.25 + Math.sin(time * 0.0018 + p.phase) * 0.2;

          ctx.fillStyle = `rgba(${p.hue}, ${Math.max(0.08, isLight ? twinkle * 0.85 : twinkle)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (prefersReduced) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
      canvas.removeEventListener("mouseleave", handleLeave);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, var(--bg-primary) 100%)",
        }}
      />
      {/* Seamless bottom gradient blend into next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-36"
        style={{
          background: "linear-gradient(to bottom, transparent, var(--bg-primary))",
        }}
      />
    </div>
  );
}
