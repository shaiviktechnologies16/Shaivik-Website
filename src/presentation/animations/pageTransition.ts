import { gsap } from "./gsap";
import { ANIMATION_CONFIG } from "./config/animation-config";

export interface PageTransitionConfig {
  duration?: number;
  ease?: string;
  onComplete?: () => void;
}

/**
 * Reusable architecture foundation for page & route transitions.
 * Provides clean entry/exit animation triggers without blocking user interaction or creating long loading screens.
 */
export function createPageTransitionController() {
  let isTransitioning = false;

  return {
    animateOut: (container: HTMLElement, config: PageTransitionConfig = {}) => {
      if (isTransitioning) return Promise.resolve();
      isTransitioning = true;

      const { duration = ANIMATION_CONFIG.durations.fast, ease = "power2.in", onComplete } = config;

      return new Promise<void>((resolve) => {
        gsap.to(container, {
          opacity: 0,
          y: -20,
          duration,
          ease,
          onComplete: () => {
            isTransitioning = false;
            if (onComplete) onComplete();
            resolve();
          },
        });
      });
    },

    animateIn: (container: HTMLElement, config: PageTransitionConfig = {}) => {
      const {
        duration = ANIMATION_CONFIG.durations.base,
        ease = ANIMATION_CONFIG.easings.smooth,
        onComplete,
      } = config;

      return new Promise<void>((resolve) => {
        gsap.fromTo(
          container,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration,
            ease,
            onComplete: () => {
              isTransitioning = false;
              if (onComplete) onComplete();
              resolve();
            },
          }
        );
      });
    },
  };
}
