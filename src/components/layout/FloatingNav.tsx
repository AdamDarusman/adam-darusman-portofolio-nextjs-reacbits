"use client";

import { useEffect, useMemo, useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/src/data/profile";
import { usePortfolio } from "@/src/context/PortfolioContext";
import GooeyNav from "@/app/components/GooeyNav/GooeyNav";

export default function FloatingNav() {
  const { theme, toggleTheme, scrollToSection, openContactModal } = usePortfolio();
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeIndex = useMemo(() => {
    const idx = NAV_ITEMS.findIndex((item) => item.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [activeId]);

  const gooeyItems = useMemo(
    () =>
      NAV_ITEMS.map((item) => ({
        label: item.label,
        onClick: () => {
          setActiveId(item.id);
          scrollToSection(item.id);
        },
      })),
    [scrollToSection]
  );

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        style={{ backgroundColor: "var(--nav-bg)" }}
        className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-full border border-subtle backdrop-blur-xl shadow-lg shadow-black/10 transition-colors duration-300 max-w-full"
      >
        {/* Brand Monogram */}
        <button
          onClick={() => handleNavClick("home")}
          className="flex items-center justify-center w-8 h-8 rounded-full bg-fg text-bg font-mono text-xs font-bold tracking-tight shrink-0 hover:scale-105 transition-transform"
          title={`${PROFILE.name} ${PROFILE.lastName}`}
        >
          {PROFILE.brand}
        </button>

        {/* Desktop GooeyNav */}
        <div className="hidden md:flex items-center">
          <GooeyNav
            items={gooeyItems}
            initialActiveIndex={activeIndex}
            theme={theme}
            size="md"
            frame
            particleCount={15}
            spread={56}
            animationTime={600}
            timeVariance={300}
            gooeyness={0.5}
            wobble={0.5}
            hoverEffect
          />
        </div>

        {/* Right Actions: Theme Toggle + Say Hi */}
        <div className="flex items-center gap-1.5 pl-1 border-l border-subtle">
          <button
            onClick={(e) => toggleTheme(e)}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="w-8 h-8 rounded-full flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-all duration-300 active:scale-90"
            title={`Theme: ${theme}`}
          >
            <span
              className={`inline-flex transition-transform duration-500 ${
                theme === "dark" ? "rotate-0" : "rotate-180"
              }`}
            >
              {theme === "dark" ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </span>
          </button>

          <button
            onClick={() => {
              setMobileOpen(false);
              openContactModal();
            }}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-accent text-white hover:opacity-90 transition-opacity shrink-0"
          >
            Say Hi
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          style={{ backgroundColor: "var(--nav-bg)" }}
          className="pointer-events-auto md:hidden absolute top-14 left-4 right-4 p-3 rounded-2xl border border-subtle backdrop-blur-xl shadow-xl flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                activeId === item.id ? "bg-fg text-bg" : "text-muted hover:text-fg hover:bg-elevated"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
