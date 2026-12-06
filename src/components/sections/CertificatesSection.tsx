"use client";

import { useState } from "react";
import Image from "next/image";
import { CERTIFICATES, type CertificateItem } from "@/src/data/certificates";
import ScrollReveal from "@/src/components/motion/ScrollReveal";
import CertificateModal from "@/src/components/modals/CertificateModal";

export default function CertificatesSection() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  return (
    <section
      id="credentials"
      className="container mx-auto px-6 lg:px-16 py-24 border-t border-subtle"
    >
      <ScrollReveal>
        <div className="mb-12">
          <p className="text-xs font-mono tracking-[0.2em] text-muted uppercase mb-2">
            Achievements &amp; Credentials
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            Verified{" "}
            <span className="font-serif italic font-normal text-muted">
              milestones
            </span>
          </h2>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CERTIFICATES.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 0.08}>
            <article
              onClick={() => setSelected(item)}
              className="group cursor-pointer rounded-3xl border border-subtle bg-surface/85 overflow-hidden hover:border-fg/30 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative w-full aspect-[16/10] bg-elevated overflow-hidden">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blue-500/12 via-indigo-500/10 to-emerald-500/12 transition-transform duration-500 group-hover:scale-105">
                    <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-accent mb-2">
                      {item.category} • {item.year}
                    </span>
                    <span className="font-serif italic text-xl text-fg line-clamp-2">
                      {item.title}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-[11px] font-mono text-accent mb-1">
                    {item.issuer}
                  </p>
                  <h3 className="text-lg font-semibold tracking-tight text-fg group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-muted line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-subtle flex items-center justify-between text-[11px] font-mono text-muted">
                  <span>{item.year}</span>
                  <span className="text-fg group-hover:translate-x-1 transition-transform">
                    View Lightbox →
                  </span>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <CertificateModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
