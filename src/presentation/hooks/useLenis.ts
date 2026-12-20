"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { getLenis } from "../animations/lenis/lenis";

export function useLenis(): Lenis | null {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const instance = getLenis();
    setLenis(instance);

    if (!instance) {
      const timer = setTimeout(() => {
        setLenis(getLenis());
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  return lenis;
}
