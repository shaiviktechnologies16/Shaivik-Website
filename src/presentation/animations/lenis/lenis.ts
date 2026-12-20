import Lenis from "lenis";
import { getGsap } from "../gsap/gsap";
import { getScrollTrigger } from "../gsap/scroll-trigger";
import { ANIMATION_CONFIG } from "../config/animation-config";

let lenisInstance: Lenis | null = null;
let gsapTickerCallback: ((time: number) => void) | null = null;
let lenisScrollCallback: (() => void) | null = null;

export function initLenis(isReducedMotion: boolean = false): Lenis | null {
  if (typeof window === "undefined") return null;

  if (lenisInstance) {
    return lenisInstance;
  }

  const gsap = getGsap();
  const ScrollTrigger = getScrollTrigger();

  lenisInstance = new Lenis({
    duration: isReducedMotion ? 0 : ANIMATION_CONFIG.lenis.duration,
    easing: ANIMATION_CONFIG.lenis.easing,
    orientation: ANIMATION_CONFIG.lenis.orientation,
    gestureOrientation: ANIMATION_CONFIG.lenis.gestureOrientation,
    smoothWheel: !isReducedMotion,
    touchMultiplier: ANIMATION_CONFIG.lenis.touchMultiplier,
  });

  lenisScrollCallback = () => {
    ScrollTrigger.update();
  };
  lenisInstance.on("scroll", lenisScrollCallback);

  gsapTickerCallback = (time: number) => {
    lenisInstance?.raf(time * 1000);
  };

  gsap.ticker.add(gsapTickerCallback);
  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function destroyLenis(): void {
  if (typeof window === "undefined") return;

  const gsap = getGsap();

  if (gsapTickerCallback) {
    gsap.ticker.remove(gsapTickerCallback);
    gsapTickerCallback = null;
  }

  if (lenisInstance) {
    if (lenisScrollCallback) {
      lenisInstance.off("scroll", lenisScrollCallback);
      lenisScrollCallback = null;
    }
    lenisInstance.destroy();
    lenisInstance = null;
  }
}
