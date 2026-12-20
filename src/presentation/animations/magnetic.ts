import { gsap } from "./gsap";

export interface MagneticOptions {
  strength?: number;
  ease?: string;
  duration?: number;
}

/**
 * Attaches ultra-fast magnetic movement to an interactive element (e.g. CTA buttons).
 * Uses gsap.quickTo for high 60-120fps performance without React state re-renders.
 */
export function initMagneticElement(
  element: HTMLElement,
  options: MagneticOptions = {}
): () => void {
  if (typeof window === "undefined") return () => {};

  // Disable on touch devices or reduced motion
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isFinePointer || isReducedMotion) return () => {};

  const { strength = 0.35, ease = "power2.out", duration = 0.4 } = options;

  const xTo = gsap.quickTo(element, "x", { duration, ease });
  const yTo = gsap.quickTo(element, "y", { duration, ease });

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    xTo(deltaX);
    yTo(deltaY);
  };

  const handleMouseLeave = () => {
    xTo(0);
    yTo(0);
  };

  element.addEventListener("mousemove", handleMouseMove, { passive: true });
  element.addEventListener("mouseleave", handleMouseLeave, { passive: true });

  return () => {
    element.removeEventListener("mousemove", handleMouseMove);
    element.removeEventListener("mouseleave", handleMouseLeave);
    xTo(0);
    yTo(0);
  };
}
