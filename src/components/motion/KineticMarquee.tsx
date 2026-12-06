"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface KineticMarqueeProps {
  items: string[];
  speedSeconds?: number;
  reverse?: boolean;
  variant?: "editorial" | "pills";
}

export default function KineticMarquee({
  items,
  speedSeconds = 26,
  reverse = false,
  variant = "editorial",
}: KineticMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        track,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: speedSeconds,
          ease: "none",
          repeat: -1,
        }
      );
    },
    { scope: trackRef }
  );

  const repeated = [...items, ...items];

  return (
    <div className="w-full overflow-hidden select-none">
      <div ref={trackRef} className="flex w-max items-center gap-6 will-change-transform">
        {repeated.map((text, idx) =>
          variant === "editorial" ? (
            <span
              key={`${text}-${idx}`}
              className="inline-flex items-center gap-6 text-2xl sm:text-4xl font-semibold tracking-tight text-muted/40 whitespace-nowrap"
            >
              <span className={idx % 2 === 1 ? "font-serif italic font-normal text-fg/55" : ""}>
                {text}
              </span>
              <span className="text-accent/60 text-lg">✦</span>
            </span>
          ) : (
            <span
              key={`${text}-${idx}`}
              className="px-4 py-2 rounded-full border border-subtle bg-surface/90 text-xs font-mono text-fg/85 whitespace-nowrap shadow-sm"
            >
              {text}
            </span>
          )
        )}
      </div>
    </div>
  );
}
