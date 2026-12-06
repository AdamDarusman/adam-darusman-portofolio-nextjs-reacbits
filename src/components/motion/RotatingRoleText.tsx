"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface RotatingRoleTextProps {
  texts: string[];
  interval?: number;
  className?: string;
}

export default function RotatingRoleText({
  texts,
  interval = 2800,
  className = "",
}: RotatingRoleTextProps) {
  const [index, setIndex] = useState(0);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (texts.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => clearInterval(timer);
  }, [texts.length, interval]);

  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.fromTo(
      el,
      { yPercent: 75, opacity: 0, filter: "blur(4px)" },
      {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.55,
        ease: "power3.out",
      }
    );
  }, [index]);

  return (
    <span className="inline-flex overflow-hidden align-bottom">
      <span
        ref={textRef}
        className={`inline-block font-serif italic text-fg underline decoration-accent/60 underline-offset-4 ${className}`}
      >
        {texts[index]}
      </span>
    </span>
  );
}
