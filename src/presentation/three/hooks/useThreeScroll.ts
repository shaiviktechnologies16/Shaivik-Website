"use client";

import { useEffect, useRef } from "react";
import { getLenis } from "@/presentation/animations/lenis/lenis";

export interface ScrollProgress {
  progress: number;
  scrollY: number;
}

export function useThreeScroll(): React.MutableRefObject<ScrollProgress> {
  const scrollRef = useRef<ScrollProgress>({ progress: 0, scrollY: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateScroll = (scrollY: number) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
      scrollRef.current.progress = progress;
      scrollRef.current.scrollY = scrollY;
    };

    const lenis = getLenis();
    if (lenis) {
      const onLenisScroll = (e: { scroll: number }) => {
        updateScroll(e.scroll);
      };
      lenis.on("scroll", onLenisScroll);
      return () => {
        lenis.off("scroll", onLenisScroll);
      };
    } else {
      const onWindowScroll = () => {
        updateScroll(window.scrollY);
      };
      window.addEventListener("scroll", onWindowScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onWindowScroll);
      };
    }
  }, []);

  return scrollRef;
}
