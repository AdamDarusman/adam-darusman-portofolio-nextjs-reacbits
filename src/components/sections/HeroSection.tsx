"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/src/data/profile";
import { usePortfolio } from "@/src/context/PortfolioContext";
import ModernHeroCanvas from "@/src/components/canvas/ModernHeroCanvas";
import RotatingRoleText from "@/src/components/motion/RotatingRoleText";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const { preloaderDone, scrollToSection, openContactModal } = usePortfolio();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      if (!preloaderDone) {
        gsap.set(".hero-stagger", { y: 28, opacity: 0 });
        return;
      }

      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      gsap.to(".hero-stagger", {
        y: 0,
        opacity: 1,
        duration: 0.85,
        delay: 0.25,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Subtle Editorial Scroll Parallax
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(".hero-parallax-text", {
          y: -42,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-parallax-card", {
          y: -84,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-scroll-cue", {
          opacity: 0,
          y: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "25% top",
            scrub: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [preloaderDone] }
  );

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleCardLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center pt-24 pb-14 sm:pb-16 overflow-hidden"
    >
      {/* Modern Architectural Mesh & Aurora Background */}
      <ModernHeroCanvas />

      {/* Subtle Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[480px] rounded-full bg-blue-500/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/5 w-[380px] h-[380px] rounded-full bg-indigo-500/10 blur-[120px]"
      />

      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-7 hero-parallax-text">
            <div className="hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-subtle bg-surface/70 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-mono tracking-[0.2em] text-muted uppercase">
                {PROFILE.collectionTag}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="hero-stagger text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-tight leading-[1.06] text-fg">
                {PROFILE.name}{" "}
                <span className="font-serif italic font-normal text-muted">
                  {PROFILE.lastName}
                </span>
              </h1>

              <p className="hero-stagger text-lg sm:text-2xl text-muted font-normal flex flex-wrap items-center gap-2">
                <span>A</span>
                <RotatingRoleText texts={PROFILE.roles} />
                <span>based in {PROFILE.location}.</span>
              </p>
            </div>

            <p className="hero-stagger max-w-xl text-sm sm:text-base text-muted leading-relaxed">
              {PROFILE.bio}
            </p>

            {/* Primary Actions */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => scrollToSection("work")}
                className="px-6 py-3 rounded-full bg-fg text-bg text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
              >
                See Works
              </button>
              <button
                onClick={() => scrollToSection("tech-stack")}
                className="px-6 py-3 rounded-full border border-subtle bg-surface/80 text-fg text-xs sm:text-sm font-medium hover:bg-elevated transition-colors"
              >
                Explore Tech Stack
              </button>
              <button
                onClick={openContactModal}
                className="px-6 py-3 rounded-full border border-subtle text-muted hover:text-fg hover:border-fg/30 text-xs sm:text-sm font-medium transition-colors"
              >
                Reach out
              </button>
            </div>

            {/* Social Links */}
            <div className="hero-stagger flex items-center gap-5 pt-2 text-xs font-mono text-muted">
              {PROFILE.socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="hover:text-fg transition-colors inline-flex items-center gap-1"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Interactive 3D-Tilt Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end hero-parallax-card">
            <div
              ref={cardRef}
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 0.2s ease-out",
              }}
              className="hero-stagger relative w-full max-w-[280px] sm:max-w-[350px] aspect-[3/4] rounded-3xl border border-subtle bg-surface overflow-hidden shadow-2xl select-none"
            >
              {/* Specular Glare */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.16), transparent 55%)`,
                }}
                className="absolute inset-0 z-20 pointer-events-none"
              />

              {/* Top Card Metadata */}
              <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-white/80 uppercase">
                <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10">
                  {PROFILE.brand} — 2026
                </span>
                <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10">
                  ACTIVE
                </span>
              </div>

              <Image
                src={PROFILE.portraitImage}
                alt={PROFILE.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 330px, 360px"
                className="object-cover object-top"
              />

              {/* Bottom Card Caption */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-5 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-white">
                <p className="text-[10px] font-mono tracking-[0.22em] text-white/70 uppercase">
                  IDENTITY_VERIFIED
                </p>
                <p className="text-sm font-medium mt-0.5">
                  {PROFILE.name} {PROFILE.lastName}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Cue */}
      <button
        onClick={() => scrollToSection("highlights")}
        aria-label="Scroll to about and highlights"
        className="hero-scroll-cue hidden sm:flex items-center gap-2.5 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full border border-subtle bg-surface/60 backdrop-blur-md text-[10px] font-mono tracking-[0.22em] text-muted hover:text-fg transition-colors"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-bounce" />
        <span>SCROLL TO EXPLORE</span>
      </button>
    </section>
  );
}
