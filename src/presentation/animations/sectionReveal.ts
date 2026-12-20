import { gsap } from "./gsap";
import { ANIMATION_CONFIG } from "./config/animation-config";

export interface SectionRevealOptions {
  type?: "fade-up" | "clip-inset" | "scale-up" | "editorial";
  duration?: number;
  delay?: number;
  stagger?: number;
  trigger?: gsap.DOMTarget;
  start?: string;
}

/**
 * Performant section visual transition helper for varied visual rhythm across homepage sections.
 */
export function animateSectionReveal(
  target: gsap.DOMTarget,
  options: SectionRevealOptions = {}
): gsap.core.Tween | gsap.core.Timeline {
  const {
    type = "fade-up",
    duration = ANIMATION_CONFIG.durations.base,
    delay = 0,
    stagger = 0.1,
    trigger = target,
    start = "top 85%",
  } = options;

  const scrollTriggerConfig = {
    trigger,
    start,
    toggleActions: "play none none none",
  };

  switch (type) {
    case "clip-inset":
      return gsap.fromTo(
        target,
        { clipPath: "inset(100% 0 0 0)", opacity: 0, scale: 1.04 },
        {
          clipPath: "inset(0% 0 0 0)",
          opacity: 1,
          scale: 1,
          duration: ANIMATION_CONFIG.durations.slow,
          delay,
          stagger,
          ease: ANIMATION_CONFIG.easings.cinematic,
          scrollTrigger: scrollTriggerConfig,
        }
      );

    case "scale-up":
      return gsap.fromTo(
        target,
        { opacity: 0, scale: 0.96, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: ANIMATION_CONFIG.easings.smooth,
          scrollTrigger: scrollTriggerConfig,
        }
      );

    case "editorial":
      return gsap.fromTo(
        target,
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: ANIMATION_CONFIG.durations.slow,
          delay,
          stagger,
          ease: ANIMATION_CONFIG.easings.cinematic,
          scrollTrigger: scrollTriggerConfig,
        }
      );

    case "fade-up":
    default:
      return gsap.fromTo(
        target,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          stagger,
          ease: ANIMATION_CONFIG.easings.smooth,
          scrollTrigger: scrollTriggerConfig,
        }
      );
  }
}
