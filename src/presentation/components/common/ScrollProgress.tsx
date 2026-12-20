"use client";

import { useEffect, useRef } from "react";
import { getLenis } from "@/presentation/animations/lenis/lenis";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateProgress = (progress: number) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    };

    const lenis = getLenis();
    if (lenis) {
      const handleScroll = (e: { progress: number }) => {
        updateProgress(e.progress);
      };
      lenis.on("scroll", handleScroll);
      return () => {
        lenis.off("scroll", handleScroll);
      };
    } else {
      const handleWindowScroll = () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const current = window.scrollY;
        updateProgress(total > 0 ? current / total : 0);
      };

      window.addEventListener("scroll", handleWindowScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", handleWindowScroll);
      };
    }
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[2px] bg-transparent z-50 pointer-events-none">
      <div
        ref={barRef}
        className="w-full h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-400 origin-left"
        style={{ transform: "scaleX(0)", willChange: "transform" }}
      />
    </div>
  );
}
