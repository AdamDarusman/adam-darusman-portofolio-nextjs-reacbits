"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { PROFILE } from "@/src/data/profile";

const Lanyard = dynamic(() => import("@/app/components/Lanyard/Lanyard"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-xs font-mono text-muted">
      Loading 3D Badge...
    </div>
  ),
});

class LanyardErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function FallbackCard() {
  return (
    <div className="relative w-56 aspect-[3/4] rounded-2xl overflow-hidden border border-subtle shadow-xl">
      <Image
        src={PROFILE.portraitImage}
        alt={PROFILE.portraitAlt}
        fill
        sizes="224px"
        className="object-cover object-top"
      />
    </div>
  );
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export default function LanyardCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !hasWebGLSupport()) {
      setWebglReady(false);
      return;
    }

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300px] sm:h-[420px] rounded-3xl border border-subtle bg-surface/60 overflow-hidden flex items-center justify-center"
    >
      {webglReady && shouldMount ? (
        <LanyardErrorBoundary fallback={<FallbackCard />}>
          <Lanyard
            position={[0, 0, 22]}
            gravity={[0, -40, 0]}
            frontImage={PROFILE.portraitImage}
            backImage="/assets/lanyard/card.png"
            imageFit="cover"
            lanyardImage="/assets/lanyard/lanyard.png"
            lanyardWidth={1}
          />
        </LanyardErrorBoundary>
      ) : (
        <FallbackCard />
      )}

      <div className="pointer-events-none absolute bottom-3 inset-x-0 text-center">
        <span className="px-3 py-1 rounded-full bg-bg/70 backdrop-blur-md border border-subtle text-[10px] font-mono tracking-[0.2em] text-muted uppercase">
          Drag 3D Badge to Interact
        </span>
      </div>
    </div>
  );
}
