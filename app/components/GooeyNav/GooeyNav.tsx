"use client";

import { useRef, useState, useEffect, useCallback, useId } from "react";
import "./GooeyNav.css";

export interface GooeyNavItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  initialActiveIndex?: number;
  theme?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  frame?: boolean;
  particleCount?: number;
  spread?: number;
  animationTime?: number;
  timeVariance?: number;
  gooeyness?: number;
  wobble?: number;
  hoverEffect?: boolean;
  onChange?: (index: number, item: GooeyNavItem) => void;
}

interface Particle {
  id: number;
  originX: number;
  originY: number;
  dx: number;
  dy: number;
  r: number;
  progress: number;
  duration: number;
}

export default function GooeyNav({
  items,
  initialActiveIndex = 0,
  theme = "dark",
  size = "md",
  frame = true,
  particleCount = 15,
  spread = 56,
  animationTime = 600,
  timeVariance = 300,
  gooeyness = 0.5,
  wobble = 0.5,
  hoverEffect = true,
  onChange,
}: GooeyNavProps) {
  const filterId = useId().replace(/:/g, "");
  const navRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const animIdRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isWobbling, setIsWobbling] = useState(false);

  useEffect(() => {
    setActiveIndex(initialActiveIndex);
  }, [initialActiveIndex]);

  const updateIndicator = useCallback((index: number) => {
    if (!navRef.current || !indicatorRef.current) return;
    const li = itemRefs.current[index];
    if (!li) return;

    const navRect = navRef.current.getBoundingClientRect();
    const liRect = li.getBoundingClientRect();

    indicatorRef.current.style.left = `${liRect.left - navRect.left}px`;
    indicatorRef.current.style.width = `${liRect.width}px`;
    indicatorRef.current.style.opacity = "1";
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => updateIndicator(activeIndex), 40);
    return () => clearTimeout(timer);
  }, [activeIndex, updateIndicator, size, frame]);

  useEffect(() => {
    const handleResize = () => updateIndicator(activeIndex);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeIndex, updateIndicator]);

  useEffect(() => {
    return () => {
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
      }
    };
  }, []);

  const spawnParticles = useCallback(
    (targetIndex: number) => {
      if (!navRef.current || particleCount <= 0) return;
      const toLi = itemRefs.current[targetIndex];
      if (!toLi) return;

      const navRect = navRef.current.getBoundingClientRect();
      const toRect = toLi.getBoundingClientRect();

      // Burst radially around the target pill (just like the reference video)
      const cx = toRect.left - navRect.left + toRect.width / 2;
      const cy = navRect.height / 2;

      const batch: Particle[] = Array.from({ length: particleCount }, (_, i) => {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const dist = spread * (0.35 + Math.random() * 0.65);

        return {
          id: Date.now() + i,
          originX: cx + (Math.random() - 0.5) * (toRect.width * 0.45),
          originY: cy + (Math.random() - 0.5) * 10,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * (dist * 0.72),
          r: 3.5 + Math.random() * 4.5,
          progress: 0,
          duration: Math.max(250, animationTime + (Math.random() - 0.5) * timeVariance),
        };
      });

      setParticles(batch);

      let lastTime = performance.now();
      const step = (now: number) => {
        const dt = now - lastTime;
        lastTime = now;

        let anyAlive = false;
        setParticles((prev) => {
          const next = prev
            .map((p) => ({
              ...p,
              progress: p.progress + dt / p.duration,
            }))
            .filter((p) => p.progress < 1);
          anyAlive = next.length > 0;
          return next;
        });

        if (anyAlive) {
          animIdRef.current = requestAnimationFrame(step);
        } else {
          animIdRef.current = null;
        }
      };

      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
      }
      animIdRef.current = requestAnimationFrame(step);
    },
    [particleCount, spread, animationTime, timeVariance]
  );

  const handleClick = useCallback(
    (index: number) => {
      const item = items[index];
      if (!item) return;

      if (index !== activeIndex) {
        setActiveIndex(index);
        spawnParticles(index);
        if (wobble > 0) {
          setIsWobbling(false);
          requestAnimationFrame(() => setIsWobbling(true));
        }
      }

      item.onClick?.();
      onChange?.(index, item);
    },
    [activeIndex, items, onChange, spawnParticles, wobble]
  );

  const blurDeviation = Math.max(2, 3 + gooeyness * 7);
  const easingCurve =
    wobble > 0
      ? `cubic-bezier(0.34, ${1 + Math.min(0.6, wobble * 0.55)}, 0.64, 1)`
      : "cubic-bezier(0.22, 1, 0.36, 1)";
  const transitionDuration = `${Math.max(220, animationTime * 0.7)}ms`;

  return (
    <div className="gooey-nav-container" data-gooey-theme={theme}>
      <svg className="gooey-defs" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <filter id={`gooey-fx-${filterId}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation={blurDeviation} result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="gooey"
            />
            <feComposite in="SourceGraphic" in2="gooey" operator="atop" />
          </filter>
        </defs>
      </svg>

      <ul
        ref={navRef}
        className={`gooey-nav-list size-${size}${frame ? " has-frame" : ""}`}
      >
        {/* Gooey Filter Layer (Unified Solid Pill + Radial Burst Droplets) */}
        <div
          className="gooey-nav-fx-layer"
          style={
            gooeyness > 0
              ? { filter: `url(#gooey-fx-${filterId})` }
              : undefined
          }
        >
          <div
            ref={indicatorRef}
            onAnimationEnd={() => setIsWobbling(false)}
            className={`gooey-nav-indicator${isWobbling ? " is-wobbling" : ""}`}
            style={{
              transition: `left ${transitionDuration} ${easingCurve}, width ${transitionDuration} ${easingCurve}, opacity 0.25s ease`,
            }}
          />

          {particles.length > 0 && (
            <svg
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                overflow: "visible",
                pointerEvents: "none",
              }}
            >
              {particles.map((p) => {
                // Fast burst out, then shrink cleanly back to 0
                const easeOut = 1 - Math.pow(1 - p.progress, 3);
                const shrink = p.progress < 0.25 ? p.progress / 0.25 : 1 - (p.progress - 0.25) / 0.75;
                const cx = p.originX + p.dx * easeOut;
                const cy = p.originY + p.dy * easeOut;
                const r = Math.max(0, p.r * shrink);

                return (
                  <circle
                    key={p.id}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="var(--text-primary)"
                  />
                );
              })}
            </svg>
          )}
        </div>

        {items.map((item, index) => (
          <li
            key={item.label}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            className={`gooey-nav-item${activeIndex === index ? " active" : ""}${
              hoverEffect ? " has-hover" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => handleClick(index)}
              aria-current={activeIndex === index ? "page" : undefined}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
