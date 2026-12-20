export type PerformanceTier = "HIGH" | "MEDIUM" | "LOW";

export interface PerformanceTierConfig {
  dpr: [number, number];
  antialias: boolean;
  powerPreference: "high-performance" | "default" | "low-power";
  shadows: boolean;
  maxParticles: number;
}

export const PERFORMANCE_TIERS: Record<PerformanceTier, PerformanceTierConfig> = {
  HIGH: {
    dpr: [1, 1.5],
    antialias: true,
    powerPreference: "high-performance",
    shadows: true,
    maxParticles: 5000,
  },
  MEDIUM: {
    dpr: [1, 1.5],
    antialias: true,
    powerPreference: "default",
    shadows: false,
    maxParticles: 2500,
  },
  LOW: {
    dpr: [1, 1],
    antialias: false,
    powerPreference: "low-power",
    shadows: false,
    maxParticles: 1000,
  },
};
