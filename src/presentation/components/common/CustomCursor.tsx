"use client";

import { useEffect, useRef } from "react";
import { createCustomCursor } from "@/presentation/animations/cursor";

export function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !dotRef.current) return;

    const controller = createCustomCursor(containerRef.current, dotRef.current);
    controller.init();

    return () => {
      controller.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 pointer-events-none z-80 -translate-x-1/2 -translate-y-1/2 hidden md:block"
      style={{ willChange: "transform" }}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="w-6.5 h-6.5 rounded-full bg-cyan-400/20 border border-cyan-400/80 transition-all duration-150 shadow-sm shadow-cyan-500/40 flex items-center justify-center"
      />
    </div>
  );
}
