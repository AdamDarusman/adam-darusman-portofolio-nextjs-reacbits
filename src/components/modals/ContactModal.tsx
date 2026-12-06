"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PROFILE } from "@/src/data/profile";
import { usePortfolio } from "@/src/context/PortfolioContext";
import StarfieldCanvas from "@/src/components/canvas/StarfieldCanvas";

const TOPICS = [
  "Full-Time Role",
  "Frontend Project",
  "UI/UX Design",
  "Freelance",
] as const;

export default function ContactModal() {
  const { contactOpen, closeContactModal, lenisRef } = usePortfolio();
  const panelRef = useRef<HTMLDivElement>(null);

  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("Frontend Project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!contactOpen) return;

    lenisRef.current?.stop();
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContactModal();
    };
    window.addEventListener("keydown", handleKey);

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: 24, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [contactOpen, closeContactModal, lenisRef]);

  if (!contactOpen) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name || "Portfolio Visitor"}`);
    const body = encodeURIComponent(
      `Hi ${PROFILE.name},\n\nName: ${name || "-"}\nEmail: ${email || "-"}\nTopic: ${topic}\n\nMessage:\n${message || "I'd love to discuss an opportunity with you."}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsApp = () => {
    const waNumber = PROFILE.phone.replace(/^0/, "62");
    const text = encodeURIComponent(
      `Halo ${PROFILE.name}, saya ${name || "pengunjung portofolio"} ingin berdiskusi mengenai [${topic}].\n\n${message || ""}`
    );
    window.open(`https://wa.me/${waNumber}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      data-lenis-prevent
      onClick={closeContactModal}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-subtle bg-surface text-fg shadow-2xl overflow-hidden"
      >
        <StarfieldCanvas />

        {/* Header */}
        <div className="relative z-10 shrink-0 flex items-center justify-between px-6 py-4 border-b border-subtle bg-surface/85 backdrop-blur-md">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-accent">
              Available for Opportunities
            </p>
            <h3 id="contact-modal-title" className="text-lg font-semibold">
              Start a conversation
            </h3>
          </div>
          <button
            onClick={closeContactModal}
            aria-label="Close contact modal"
            className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          onSubmit={handleSendEmail}
          data-lenis-prevent
          className="relative z-10 flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6"
        >
          {/* Topic Selector */}
          <div className="space-y-2.5">
            <label className="block text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              What are you looking for?
            </label>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setTopic(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    topic === item
                      ? "bg-fg text-bg border-fg"
                      : "border-subtle bg-elevated/50 text-muted hover:text-fg"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-xs font-mono text-muted">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-bg/70 text-sm text-fg placeholder:text-muted/60 focus:outline-none focus:border-accent"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-xs font-mono text-muted">
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full px-4 py-2.5 rounded-xl border border-subtle bg-bg/70 text-sm text-fg placeholder:text-muted/60 focus:outline-none focus:border-accent"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-xs font-mono text-muted">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project, role, or timeline..."
              className="w-full px-4 py-3 rounded-xl border border-subtle bg-bg/70 text-sm text-fg placeholder:text-muted/60 focus:outline-none focus:border-accent resize-none"
            />
          </div>

          {/* Submit & Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-subtle">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-fg text-bg text-xs font-medium hover:opacity-90 transition-opacity"
              >
                Send via Email ↗
              </button>
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="px-5 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-500 transition-colors"
              >
                WhatsApp ↗
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 py-2 rounded-full border border-subtle text-[11px] font-mono text-muted hover:text-fg transition-colors"
            >
              {copied ? "Copied ✓" : `Copy: ${PROFILE.email}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
