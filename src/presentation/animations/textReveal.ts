import { gsap } from "./gsap";
import { ANIMATION_CONFIG } from "./config/animation-config";

export interface TextRevealOptions {
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  scrollTrigger?: gsap.DOMTarget | ScrollTrigger.Vars;
}

/**
 * Creates a clipped container text reveal animation (overflow: hidden, translateY(100%) -> 0%).
 * Extremely performant because it only mutates transform & opacity without layout recalculations.
 */
export function animateTextReveal(
  elements: gsap.DOMTarget,
  options: TextRevealOptions = {}
): gsap.core.Tween | gsap.core.Timeline {
  const {
    duration = ANIMATION_CONFIG.durations.base,
    delay = 0,
    stagger = ANIMATION_CONFIG.staggers.base,
    ease = ANIMATION_CONFIG.easings.smooth,
    scrollTrigger,
  } = options;

  if (scrollTrigger) {
    return gsap.fromTo(
      elements,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration,
        delay,
        stagger,
        ease,
        scrollTrigger:
          typeof scrollTrigger === "object" && "trigger" in scrollTrigger
            ? { toggleActions: "play none none none", ...scrollTrigger }
            : {
                trigger: scrollTrigger as gsap.DOMTarget,
                start: "top 85%",
                toggleActions: "play none none none",
              },
      }
    );
  }

  return gsap.fromTo(
    elements,
    { yPercent: 100, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      delay,
      stagger,
      ease,
    }
  );
}
