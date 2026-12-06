"use client";

import { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function LoadingScreen() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [displayProgress, setDisplayProgress] = useState(0);
  
  const container = useRef<HTMLDivElement>(null);
  const progressLine = useRef<HTMLDivElement>(null);
  const loadingText = useRef<HTMLHeadingElement>(null);
  const waitingSection = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    // Prevent scrolling during load
    document.body.style.overflow = "hidden";

    // Setup a GSAP timeline for perfectly choreographed sequences
    const tl = gsap.timeline({
      onComplete: () => setIsLoaded(true)
    });

    // 1. Initial fade in for the loading text and wait icon
    tl.fromTo([loadingText.current, waitingSection.current], {
      opacity: 0,
      y: 20
    }, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.2
    }, 0);

    // 2. Animate the progress number
    const progressProxy = { value: 0 };
    tl.to(progressProxy, {
      value: 100,
      duration: 3,
      ease: "power2.inOut",
      onUpdate: () => {
        setDisplayProgress(Math.floor(progressProxy.value));
      }
    }, 0);

    // 3. Animate the progress line width simultaneously
    tl.to(progressLine.current, {
      width: "100%",
      duration: 3,
      ease: "power2.inOut"
    }, 0);

    // 4. Fade out waiting icon
    tl.to(waitingSection.current, {
      opacity: 0,
      y: -20,
      scale: 0.9,
      filter: "blur(10px)",
      duration: 0.5,
      ease: "power2.in"
    }, "+=0.1");

    // 5. Spring in the Start button
    tl.fromTo(startButton.current, {
      opacity: 0,
      y: 20,
      scale: 0.8,
      display: "none"
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      display: "block",
      duration: 1,
      ease: "elastic.out(1, 0.5)"
    });

    return () => {
      document.body.style.overflow = "";
    };
  }, { scope: container });

  const handleStart = () => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIsDismissed(true);
        document.body.style.overflow = "";
      }
    });

    // 1. Button and text zip away rapidly
    tl.to([startButton.current, loadingText.current], {
      scale: 0.5,
      opacity: 0,
      filter: "blur(10px)",
      duration: 0.5,
      ease: "power3.in",
      stagger: 0.1
    });

    // 2. The progress line flashes brightly
    tl.to(progressLine.current, {
      height: "8px",
      boxShadow: "0 0 50px rgba(96,165,250,1), 0 0 100px rgba(255,255,255,1)",
      duration: 0.2,
      ease: "power2.out"
    }, "-=0.1");

    // 3. The line collapses inward (zips to the center)
    tl.to(progressLine.current, {
      scaleX: 0,
      opacity: 0,
      duration: 0.4,
      ease: "power3.in"
    });

    // 4. The entire container slides up elegantly
    tl.to(container.current, {
      yPercent: -100,
      opacity: 0,
      duration: 1.2,
      ease: "expo.inOut"
    }, "-=0.1");
  };

  if (isDismissed) return null;

  return (
    <div
      ref={container}
      className="fixed inset-0 z-[100] bg-slate-950 text-white flex flex-col font-sans overflow-hidden"
    >
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/4 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }} />
      </div>

      {/* Top Half */}
      <div className="flex-1 relative flex items-end justify-center pb-16 sm:pb-24 z-10">
        <div ref={waitingSection} className={`flex flex-col items-center gap-6 absolute ${isLoaded ? 'pointer-events-none' : ''}`}>
          <div className="relative w-24 h-24 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-blue-500/20" />
            <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-transparent border-t-blue-400 animate-[spin_3s_linear_infinite]" />
            <div className="absolute inset-2 rounded-full border-b-2 border-l-2 border-transparent border-b-indigo-400 animate-[spin_4s_linear_infinite_reverse]" />
            <div className="w-4 h-4 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.8)] animate-pulse" />
          </div>
          <span className="tracking-[0.5em] text-xs font-medium text-blue-200 uppercase opacity-80">
            Initializing
          </span>
        </div>
        
        <button
          ref={startButton}
          onClick={handleStart}
          style={{ display: "none" }}
          className="group relative px-12 py-4 bg-transparent border border-blue-500/30 rounded-2xl overflow-hidden hover:border-blue-400/80 transition-all duration-500 z-20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-blue-400/5 backdrop-blur-sm" />
          <span className="relative z-10 tracking-[0.4em] font-bold text-sm text-blue-100 group-hover:text-white transition-colors duration-300">
            START EXPERIENCE
          </span>
        </button>
      </div>

      {/* Progress Line */}
      <div className="w-full h-[1px] bg-slate-800/50 relative z-20">
        <div
          ref={progressLine}
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 shadow-[0_0_15px_rgba(96,165,250,0.8)]"
          style={{ width: "0%" }}
        />
      </div>

      {/* Bottom Half */}
      <div className="flex-1 flex items-start justify-start p-8 sm:p-16 relative z-10">
        <div className="flex flex-col">
          <h1
            ref={loadingText}
            className="text-7xl sm:text-[10rem] md:text-[14rem] font-bold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-100 to-slate-500"
          >
            {displayProgress}%
          </h1>
          <div className="mt-4 flex gap-4 items-center opacity-40">
            <div className="h-[1px] w-12 bg-white" />
            <span className="text-xs tracking-[0.2em] font-light">SYSTEM READY</span>
          </div>
        </div>
      </div>
    </div>
  );
}
