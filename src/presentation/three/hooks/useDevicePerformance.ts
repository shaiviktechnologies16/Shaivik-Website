"use client";

import { useEffect, useState } from "react";
import {
  PERFORMANCE_TIERS,
  PerformanceTier,
  PerformanceTierConfig,
} from "../config/performance-tier";
import { BREAKPOINTS } from "@/core/constants/breakpoints";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";

export function useDevicePerformance(): {
  tier: PerformanceTier;
  config: PerformanceTierConfig;
} {
  const isReducedMotion = useReducedMotion();
  const [tier, setTier] = useState<PerformanceTier>("HIGH");

  useEffect(() => {
    if (typeof window === "undefined") return;

    const width = window.innerWidth;
    const hardwareConcurrency = navigator.hardwareConcurrency || 4;

    if (isReducedMotion || width <= BREAKPOINTS.mobile.max || hardwareConcurrency <= 2) {
      setTier("LOW");
    } else if (width <= BREAKPOINTS.tablet.max || hardwareConcurrency <= 4) {
      setTier("MEDIUM");
    } else {
      setTier("HIGH");
    }
  }, [isReducedMotion]);

  return {
    tier,
    config: PERFORMANCE_TIERS[tier],
  };
}
