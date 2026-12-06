"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import type Lenis from "lenis";

export type ThemeMode = "dark" | "light";

interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: (e?: React.MouseEvent<HTMLElement>) => void;
  preloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
  contactOpen: boolean;
  openContactModal: () => void;
  closeContactModal: () => void;
  lenisRef: React.MutableRefObject<Lenis | null>;
  scrollToSection: (id: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const saved = document.documentElement.getAttribute("data-theme") as ThemeMode | null;
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    }
  }, []);

  const toggleTheme = (e?: React.MouseEvent<HTMLElement>) => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";

    const applyTheme = () => {
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("dkwp-theme", next);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition || reduced) {
      applyTheme();
      return;
    }

    const x = e?.clientX ?? window.innerWidth / 2;
    const y = e?.clientY ?? 36;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(applyTheme);
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${maxRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 550,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      const rect = target.getBoundingClientRect();
      const distance = Math.abs(rect.top);
      const duration = Math.min(2.8, Math.max(1.6, distance / 1100));

      lenisRef.current.scrollTo(target, {
        offset: -72,
        duration,
        easing: (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        theme,
        toggleTheme,
        preloaderDone,
        setPreloaderDone,
        contactOpen,
        openContactModal: () => setContactOpen(true),
        closeContactModal: () => setContactOpen(false),
        lenisRef,
        scrollToSection,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
