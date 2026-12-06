"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { EXPERTISE_ITEMS } from "@/src/data/expertise";

gsap.registerPlugin(ScrollTrigger);

export default function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const trigger = triggerRef.current;
      if (!trigger) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const isMobile = window.innerWidth < 768;
        ScrollTrigger.create({
          trigger,
          pin: true,
          start: "top 76px",
          end: `+=${EXPERTISE_ITEMS.length * (isMobile ? 180 : 260)}`,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              EXPERTISE_ITEMS.length - 1,
              Math.floor(self.progress * EXPERTISE_ITEMS.length)
            );
            setActiveIndex((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="border-t border-subtle overflow-x-clip"
    >
      <div ref={triggerRef} className="container mx-auto px-6 lg:px-16 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono tracking-[0.2em] text-muted uppercase mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              How I bring{" "}
              <span className="font-serif italic font-normal text-muted">
                ideas to life
              </span>
            </h2>
          </div>

          <span className="text-xs font-mono text-muted">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(EXPERTISE_ITEMS.length).padStart(2, "0")}
          </span>
        </div>

        <div className="divide-y divide-subtle border-y border-subtle">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={item.number}
                onClick={() => setActiveIndex(idx)}
                className={`py-5 sm:py-6 cursor-pointer group transition-all duration-300 ${
                  isOpen
                    ? "pl-4 sm:pl-6 border-l-2 border-l-accent bg-surface/40"
                    : "hover:pl-2"
                }`}
              >
                <div className="flex items-center justify-between gap-4 pr-2">
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className={`text-xs font-mono transition-colors ${
                        isOpen ? "text-accent" : "text-muted"
                      }`}
                    >
                      {item.number}
                    </span>
                    <h3
                      className={`text-xl sm:text-3xl font-medium tracking-tight transition-colors ${
                        isOpen ? "text-fg" : "text-muted group-hover:text-fg"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <span
                    className={`w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-sm font-mono shrink-0 transition-all duration-300 ${
                      isOpen
                        ? "bg-fg text-bg border-fg"
                        : "text-muted group-hover:text-fg"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </div>

                {/* Smooth CSS Grid Row Accordion Expand/Collapse */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-4 pl-8 sm:pl-14 max-w-3xl space-y-4">
                      <p className="text-sm sm:text-base text-muted leading-relaxed">
                        {item.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-3 py-1 rounded-full text-xs font-mono border border-subtle bg-elevated text-fg/85"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
