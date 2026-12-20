"use client";

import { useRef } from "react";
import { useGsapContext } from "../../hooks/useGsapContext";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "../../animations/config/animation-config";
import { gsap } from "../../animations/gsap";

export function AnimationTestSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const fadeInRef = useRef<HTMLDivElement>(null);
  const verticalRevealRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<HTMLDivElement>(null);

  const isReducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      if (isReducedMotion) {
        return;
      }

      // 1. Simple fade-in
      if (fadeInRef.current) {
        gsap.to(fadeInRef.current, {
          opacity: 1,
          duration: ANIMATION_CONFIG.durations.base,
          ease: ANIMATION_CONFIG.easings.default,
        });
      }

      // 2. Vertical reveal
      if (verticalRevealRef.current) {
        gsap.to(verticalRevealRef.current, {
          y: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.durations.base,
          ease: ANIMATION_CONFIG.easings.smooth,
          delay: 0.2,
        });
      }

      // 3. Subtle scale animation
      if (scaleRef.current) {
        gsap.to(scaleRef.current, {
          scale: 1,
          opacity: 1,
          duration: ANIMATION_CONFIG.durations.base,
          ease: ANIMATION_CONFIG.easings.bounce,
          delay: 0.4,
        });
      }

      // 4. ScrollTrigger-based animation
      if (scrollTriggerRef.current) {
        gsap.to(scrollTriggerRef.current, {
          scrollTrigger: {
            trigger: scrollTriggerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          opacity: 1,
          y: 0,
          scale: 1,
          duration: ANIMATION_CONFIG.durations.slow,
          ease: ANIMATION_CONFIG.easings.cinematic,
        });
      }
    },
    containerRef,
    [isReducedMotion]
  );

  return (
    <section
      ref={containerRef}
      className="w-full max-w-4xl mx-auto py-16 px-6 space-y-24 text-left"
    >
      <div className="border border-blue-900/40 rounded-lg p-6 bg-slate-950/50 backdrop-blur">
        <h2 className="text-xl font-semibold text-blue-400 mb-2">
          Animation Infrastructure Validation
        </h2>
        <p className="text-sm text-slate-400">
          Temporary test section validating GSAP, ScrollTrigger, Lenis smooth scrolling, and
          reduced-motion handling.
        </p>
      </div>

      {/* 1. Simple Fade-in */}
      <div
        ref={fadeInRef}
        style={{ opacity: isReducedMotion ? 1 : 0 }}
        className="p-6 rounded bg-slate-900/60 border border-slate-800"
      >
        <span className="text-xs font-mono text-cyan-400 block mb-1">TEST 1</span>
        <h3 className="text-lg font-medium text-white">Simple Fade-in Animation</h3>
      </div>

      {/* 2. Vertical Reveal */}
      <div
        ref={verticalRevealRef}
        style={{
          transform: isReducedMotion ? "none" : "translateY(40px)",
          opacity: isReducedMotion ? 1 : 0,
        }}
        className="p-6 rounded bg-slate-900/60 border border-slate-800"
      >
        <span className="text-xs font-mono text-cyan-400 block mb-1">TEST 2</span>
        <h3 className="text-lg font-medium text-white">Vertical Reveal Animation</h3>
      </div>

      {/* 3. Subtle Scale */}
      <div
        ref={scaleRef}
        style={{
          transform: isReducedMotion ? "none" : "scale(0.92)",
          opacity: isReducedMotion ? 1 : 0,
        }}
        className="p-6 rounded bg-slate-900/60 border border-slate-800"
      >
        <span className="text-xs font-mono text-cyan-400 block mb-1">TEST 3</span>
        <h3 className="text-lg font-medium text-white">Subtle Scale Animation</h3>
      </div>

      {/* Spacer to allow scrolling test */}
      <div className="h-64 flex items-center justify-center text-xs text-slate-600 font-mono">
        ↓ Scroll down to trigger ScrollTrigger test ↓
      </div>

      {/* 4. ScrollTrigger Animation */}
      <div
        ref={scrollTriggerRef}
        style={{
          transform: isReducedMotion ? "none" : "translateY(50px) scale(0.95)",
          opacity: isReducedMotion ? 1 : 0,
        }}
        className="p-8 rounded-lg bg-blue-950/30 border border-blue-500/30 shadow-lg shadow-blue-950/20"
      >
        <span className="text-xs font-mono text-blue-400 block mb-1">TEST 4</span>
        <h3 className="text-xl font-bold text-white mb-2">ScrollTrigger Synchronized Animation</h3>
        <p className="text-sm text-slate-300">
          This block animates via GSAP ScrollTrigger synchronized with Lenis smooth scrolling.
        </p>
      </div>
    </section>
  );
}
