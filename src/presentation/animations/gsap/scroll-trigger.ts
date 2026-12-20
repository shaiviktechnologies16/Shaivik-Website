import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getGsap } from "./gsap";

export function getScrollTrigger(): typeof ScrollTrigger {
  getGsap();
  return ScrollTrigger;
}

export function refreshScrollTrigger(): void {
  if (typeof window !== "undefined") {
    ScrollTrigger.refresh();
  }
}
