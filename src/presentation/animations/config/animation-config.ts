export const ANIMATION_CONFIG = {
  durations: {
    fast: 0.3,
    base: 0.6,
    slow: 1.0,
    cinematic: 1.4,
  },
  easings: {
    default: "power2.out",
    smooth: "power3.out",
    cinematic: "power4.out",
    bounce: "back.out(1.7)",
  },
  staggers: {
    tight: 0.05,
    base: 0.1,
    loose: 0.2,
  },
  lenis: {
    duration: 1.0,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: "vertical" as const,
    gestureOrientation: "vertical" as const,
    smoothWheel: true,
    touchMultiplier: 1.5,
  },
} as const;

export type AnimationConfig = typeof ANIMATION_CONFIG;
