"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { usePortfolio } from "@/src/context/PortfolioContext";
import { PROFILE } from "@/src/data/profile";

const WORDS = ["Design", "Create", "Inspire"];

export default function Preloader() {
  const { setPreloaderDone } = usePortfolio();
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const [wordIndex, setWordIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        setPreloaderDone(true);
        setDismissed(true);
        return;
      }

      document.body.style.overflow = "hidden";
      const progress = { value: 0 };
      let lastWordIdx = 0;

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDismissed(true);
        },
      });

      // Animate counter 000 -> 100 and progress bar
      tl.to(progress, {
        value: 100,
        duration: 2.0,
        ease: "power2.inOut",
        onUpdate: () => {
          const val = Math.round(progress.value);
          if (counterRef.current) {
            counterRef.current.textContent = String(val).padStart(3, "0");
          }
          const nextIdx = val >= 72 ? 2 : val >= 35 ? 1 : 0;
          if (nextIdx !== lastWordIdx) {
            lastWordIdx = nextIdx;
            setWordIndex(nextIdx);
          }
        },
      });

      tl.to(
        barRef.current,
        {
          scaleX: 1,
          duration: 2.0,
          ease: "power2.inOut",
        },
        0
      );

      // Subtle pause at 100 then curtain slide up + trigger Hero reveal together
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 0.85,
        ease: "expo.inOut",
        delay: 0.2,
        onStart: () => {
          setPreloaderDone(true);
        },
      });

      return () => {
        document.body.style.overflow = "";
      };
    },
    { scope: containerRef }
  );

  if (dismissed) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Loading portfolio"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#070709] text-[#f4f4f6] px-6 py-6 sm:px-12 sm:py-8 select-none"
    >
      {/* Top Metadata Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono tracking-[0.22em] text-slate-400 uppercase">
        <span>
          PORTFOLIO <span className="mx-2 text-slate-600">•</span> {PROFILE.brand}
        </span>
        <span>2026</span>
      </div>

      {/* Center Editorial Word */}
      <div className="flex items-center justify-center">
        <span
          ref={wordRef}
          key={WORDS[wordIndex]}
          className="font-serif italic text-5xl sm:text-7xl tracking-tight text-white/95 animate-fade-in"
        >
          {WORDS[wordIndex]}
        </span>
      </div>

      {/* Bottom Counter & Progress Line */}
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-slate-500 uppercase">
            Loading Interactive Experience
          </span>
          <span
            ref={counterRef}
            className="text-5xl sm:text-7xl font-light font-mono tracking-tighter tabular-nums text-white"
          >
            000
          </span>
        </div>

        <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
          <div
            ref={barRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-gradient-to-r from-blue-500 via-indigo-400 to-white"
          />
        </div>
      </div>
    </div>
  );
}
