import { gsap } from "./gsap";

export type CursorState = "default" | "hover" | "text" | "hidden";

export interface CustomCursorController {
  init: () => void;
  destroy: () => void;
  setState: (state: CursorState) => void;
}

function isTextInput(el: HTMLElement | null): boolean {
  if (!el) return false;
  const target = el.closest(
    "input, textarea, [contenteditable='true'], [contenteditable='']"
  ) as HTMLElement | null;
  if (!target) return false;

  const tagName = target.tagName.toLowerCase();
  if (tagName === "textarea" || target.isContentEditable) return true;
  if (tagName === "input") {
    const type = (target as HTMLInputElement).type.toLowerCase();
    const nonTextTypes = [
      "button",
      "checkbox",
      "radio",
      "submit",
      "reset",
      "range",
      "color",
      "file",
      "image",
    ];
    return !nonTextTypes.includes(type);
  }
  return false;
}

/**
 * High-performance GSAP-driven custom cursor ring controller.
 * Hides cursor circle during typing mode / text field interactions.
 * Reduced default circle size for minimal, premium UI.
 */
export function createCustomCursor(
  cursorEl: HTMLElement,
  dotEl: HTMLElement
): CustomCursorController {
  let isInitialized = false;
  let currentState: CursorState = "default";

  const xTo = gsap.quickTo(cursorEl, "x", { duration: 0.15, ease: "power2.out" });
  const yTo = gsap.quickTo(cursorEl, "y", { duration: 0.15, ease: "power2.out" });

  const updateCursorState = (target: HTMLElement | null) => {
    if (isTextInput(target) || isTextInput(document.activeElement as HTMLElement)) {
      setState("text");
    } else {
      const interactiveTarget = target?.closest(
        "button, a, select, [role='button'], .cursor-pointer"
      ) as HTMLElement | null;
      if (interactiveTarget) {
        setState("hover");
      } else {
        setState("default");
      }
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    xTo(e.clientX);
    yTo(e.clientY);
    updateCursorState(e.target as HTMLElement);
  };

  const handleMouseOver = (e: MouseEvent) => {
    updateCursorState(e.target as HTMLElement);
  };

  const handleFocusIn = (e: FocusEvent) => {
    if (isTextInput(e.target as HTMLElement)) {
      setState("text");
    }
  };

  const handleFocusOut = () => {
    updateCursorState(document.activeElement as HTMLElement);
  };

  const setState = (state: CursorState) => {
    if (!dotEl || currentState === state) return;
    currentState = state;

    if (state === "text" || state === "hidden") {
      gsap.to(dotEl, {
        opacity: 0,
        scale: 0.3,
        duration: 0.15,
        overwrite: "auto",
      });
    } else if (state === "hover") {
      gsap.to(dotEl, {
        opacity: 1,
        scale: 1.45,
        backgroundColor: "rgba(6, 182, 212, 0.25)",
        borderColor: "rgba(100, 230, 230, 0.9)",
        duration: 0.2,
        overwrite: "auto",
      });
    } else {
      gsap.to(dotEl, {
        opacity: 1,
        scale: 1,
        backgroundColor: "rgba(6, 182, 212, 0.2)",
        borderColor: "rgba(6, 182, 212, 0.8)",
        duration: 0.2,
        overwrite: "auto",
      });
    }
  };

  return {
    init: () => {
      if (isInitialized || typeof window === "undefined") return;

      const isFinePointer = window.matchMedia("(pointer: fine)").matches;
      const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!isFinePointer || isReducedMotion) return;

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseover", handleMouseOver, { passive: true });
      document.addEventListener("focusin", handleFocusIn, { passive: true });
      document.addEventListener("focusout", handleFocusOut, { passive: true });
      isInitialized = true;
    },
    destroy: () => {
      if (!isInitialized || typeof window === "undefined") return;

      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("focusout", handleFocusOut);
      isInitialized = false;
    },
    setState,
  };
}
