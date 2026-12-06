'use client'

import { useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedContentProps {
  children: ReactNode;
  distance?: number;
  direction?: "vertical" | "horizontal";
  reverse?: boolean;
  config?: any; // Kept for prop backwards compatibility
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  threshold?: number;
  delay?: number;
}

const AnimatedContent: React.FC<AnimatedContentProps> = ({
  children,
  distance = 100,
  direction = "vertical",
  reverse = false,
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0.1,
  delay = 0,
}) => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!container.current) return;

    const translateValue = reverse ? -distance : distance;
    const isVertical = direction === "vertical";

    // Prepare initial state (hidden)
    gsap.set(container.current, {
      opacity: animateOpacity ? initialOpacity : 1,
      x: isVertical ? 0 : translateValue,
      y: isVertical ? translateValue : 0,
      scale: scale
    });

    // Create the ScrollTrigger animation for buttery smooth reveals
    gsap.to(container.current, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1.2,
      delay: delay / 1000, // Convert ms to seconds
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: `top ${100 - (threshold * 100)}%`, // e.g. "top 90%" if threshold is 0.1
        toggleActions: "play reverse play reverse"
      }
    });
  }, { scope: container });

  return (
    <div ref={container} style={{ willChange: "transform, opacity" }}>
      {children}
    </div>
  );
};

export default AnimatedContent;
