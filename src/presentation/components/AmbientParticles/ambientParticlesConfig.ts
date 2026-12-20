import { PerformanceTier } from "@/presentation/three/config/performance-tier";

export interface AmbientParticlesConfig {
  count: number;
  speed: number;
  twinkleSpeed: number;
  enablePointerInteraction: boolean;
}

export const AMBIENT_PARTICLES_CONFIG: Record<
  PerformanceTier | "REDUCED_MOTION",
  AmbientParticlesConfig
> = {
  HIGH: {
    count: 300, // Desktop: 300 falling star sparkles
    speed: 0.008,
    twinkleSpeed: 1.6,
    enablePointerInteraction: true,
  },
  MEDIUM: {
    count: 200, // Tablet: 200 falling star sparkles
    speed: 0.006,
    twinkleSpeed: 1.3,
    enablePointerInteraction: false,
  },
  LOW: {
    count: 120, // Mobile: 120 falling star sparkles
    speed: 0.004,
    twinkleSpeed: 1.0,
    enablePointerInteraction: false,
  },
  REDUCED_MOTION: {
    count: 100,
    speed: 0,
    twinkleSpeed: 0,
    enablePointerInteraction: false,
  },
};

// Shaivik Diamond & Cyan Falling Star Palette
export const SPARKLE_COLORS = [
  "#22D3EE", // Luminous Cyan
  "#38BDF8", // Sky Blue
  "#60A5FA", // Shaivik Bright Blue
  "#818CF8", // Indigo Sparkle
  "#A5F3FC", // Ice Cyan Star
  "#FFFFFF", // Pure Diamond White Star
  "#E0F2FE", // Soft Star Glow
];
