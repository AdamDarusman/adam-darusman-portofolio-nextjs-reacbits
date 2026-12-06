"use client";

import { useEffect, useRef } from "react";
import { usePortfolio } from "@/src/context/PortfolioContext";

export default function DotMatrixCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = usePortfolio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let isVisible = true;
    const mouse = { x: -9999, y: -9999 };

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

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const dotRgb =
      getComputedStyle(document.documentElement).getPropertyValue("--dot-color").trim() ||
      "148, 163, 184";

    const draw = (time: number) => {
      if (isVisible) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        ctx.clearRect(0, 0, w, h);

        const spacing = 28;
        const cols = Math.ceil(w / spacing);
        const rows = Math.ceil(h / spacing);

        for (let i = 0; i <= cols; i++) {
          for (let j = 0; j <= rows; j++) {
            const x = i * spacing;
            const y = j * spacing;
            const dx = mouse.x - x;
            const dy = mouse.y - y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 140;

            let alpha = 0.14;
            let radius = 1;

            if (!prefersReduced) {
              const wave = Math.sin(time * 0.0015 + i * 0.35 + j * 0.25) * 0.04;
              alpha += wave;
            }

            if (dist < maxDist) {
              const factor = 1 - dist / maxDist;
              alpha += factor * 0.45;
              radius += factor * 1.4;
            }

            ctx.fillStyle = `rgba(${dotRgb}, ${Math.max(0.05, alpha)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    if (prefersReduced) {
      draw(0);
    } else {
      animationId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
