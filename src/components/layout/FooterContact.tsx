"use client";

import { useState } from "react";
import { PROFILE } from "@/src/data/profile";
import StarfieldCanvas from "@/src/components/canvas/StarfieldCanvas";
import KineticMarquee from "@/src/components/motion/KineticMarquee";
import ScrollReveal from "@/src/components/motion/ScrollReveal";

const MARQUEE_WORDS = [
  "BUILDING THE FUTURE",
  "FRONTEND CRAFT",
  "60FPS INTERACTION",
  "UI/UX PRECISION",
];

export default function FooterContact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="pt-16 pb-12 border-t border-subtle overflow-hidden">
      {/* Kinetic Editorial Marquee */}
      <div className="py-8 mb-12 border-b border-subtle">
        <KineticMarquee items={MARQUEE_WORDS} speedSeconds={24} variant="editorial" />
      </div>

      <div className="container mx-auto px-6 lg:px-16">
        <ScrollReveal>
          <div className="relative rounded-3xl border border-subtle bg-surface/85 p-6 sm:p-12 lg:p-16 text-center space-y-8 overflow-hidden">
            {/* Lightweight 2D Starfield Backdrop */}
            <StarfieldCanvas />

            <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
              <p className="text-xs font-mono tracking-[0.22em] text-muted uppercase">
                Ready to Collaborate?
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1]">
                Let&apos;s build your next{" "}
                <span className="font-serif italic font-normal text-muted">
                  digital product
                </span>{" "}
                together.
              </h2>
              <p className="text-sm sm:text-base text-muted">
                Based in {PROFILE.location}. Open for Frontend Developer roles, freelance projects,
                and UI/UX collaborations.
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleCopyEmail}
                className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-full bg-fg text-bg text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity shadow-lg break-all"
              >
                {copied ? "Email Copied ✓" : PROFILE.email}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-subtle bg-elevated/90 text-fg text-xs sm:text-sm font-medium hover:border-fg/30 transition-colors"
              >
                Send Email ↗
              </a>

              <a
                href={`tel:${PROFILE.phone}`}
                className="w-full sm:w-auto px-6 py-3 rounded-full border border-subtle bg-surface/80 text-muted hover:text-fg text-xs sm:text-sm font-mono transition-colors"
              >
                {PROFILE.phone}
              </a>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-muted">
          <p>
            © 2026 {PROFILE.name} {PROFILE.lastName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {PROFILE.socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="hover:text-fg transition-colors"
              >
                {item.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
