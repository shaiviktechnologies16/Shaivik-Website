import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isRegistered = false;

export function getGsap(): typeof gsap {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
  return gsap;
}

export function createGsapContext(
  func: gsap.ContextFunc,
  scope?: Element | string | object
): gsap.Context {
  const instance = getGsap();
  return instance.context(func, scope);
}

export { gsap };
