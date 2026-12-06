"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import type { CertificateItem } from "@/src/data/certificates";
import { usePortfolio } from "@/src/context/PortfolioContext";

interface CertificateModalProps {
  item: CertificateItem | null;
  onClose: () => void;
}

export default function CertificateModal({ item, onClose }: CertificateModalProps) {
  const { lenisRef } = usePortfolio();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item) return;

    lenisRef.current?.stop();
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { y: 20, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }
      );
    }

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      lenisRef.current?.start();
    };
  }, [item, onClose, lenisRef]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      data-lenis-prevent
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
    >
      <div
        ref={panelRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-subtle bg-surface text-fg shadow-2xl overflow-hidden"
      >
        <div className="shrink-0 flex items-center justify-between px-6 py-4 border-b border-subtle bg-surface">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted">
              {item.category} • {item.year}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close certificate lightbox"
            className="w-8 h-8 rounded-full border border-subtle flex items-center justify-center text-muted hover:text-fg hover:bg-elevated transition-colors"
          >
            ✕
          </button>
        </div>

        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto overscroll-contain p-6 sm:p-8 space-y-6"
        >
          <div className="relative w-full aspect-[16/10] rounded-2xl border border-subtle bg-elevated overflow-hidden">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-contain"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-emerald-500/15">
                <span className="px-3 py-1 rounded-full border border-subtle bg-surface/80 text-[10px] font-mono uppercase tracking-[0.22em] text-accent mb-3">
                  Verified Achievement • {item.year}
                </span>
                <p className="font-serif italic text-2xl sm:text-3xl text-fg max-w-md">
                  {item.title}
                </p>
                <p className="text-xs font-mono text-muted mt-3">{item.issuer}</p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-mono text-accent">{item.issuer}</p>
            <h3 id="cert-modal-title" className="text-xl sm:text-2xl font-semibold">
              {item.title}
            </h3>
            <p className="text-sm text-muted leading-relaxed">{item.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
