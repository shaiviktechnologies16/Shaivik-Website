import { getLenis } from "../lenis/lenis";
import { getGsap } from "../gsap/gsap";
import { getScrollTrigger } from "../gsap/scroll-trigger";

class CursorScrollController {
  private static instance: CursorScrollController | null = null;

  private isInitialized = false;
  private isFinePointer = false;
  private isReducedMotion = false;
  private isModalOpen = false;
  private isHoveringInteractive = false;
  private isUserScrolling = false;
  private isCursorMoving = false;

  private mouseY = 0;
  private targetVelocity = 0;
  private currentVelocity = 0;
  private userScrollTimeout: ReturnType<typeof setTimeout> | null = null;
  private pointerIdleTimeout: ReturnType<typeof setTimeout> | null = null;

  private gsapTickerCallback: ((time: number, deltaTime: number) => void) | null = null;
  private pointerMoveHandler: ((e: PointerEvent) => void) | null = null;
  private pointerLeaveHandler: (() => void) | null = null;
  private userScrollHandler: (() => void) | null = null;

  public static getInstance(): CursorScrollController {
    if (!CursorScrollController.instance) {
      CursorScrollController.instance = new CursorScrollController();
    }
    return CursorScrollController.instance;
  }

  public init(isReducedMotion: boolean = false): void {
    if (typeof window === "undefined" || this.isInitialized) return;

    this.isReducedMotion = isReducedMotion;

    // Check fine pointer (mouse / trackpad vs touch screen)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    this.isFinePointer = mediaQuery.matches;

    if (!this.isFinePointer || this.isReducedMotion) {
      return;
    }

    this.isInitialized = true;
    this.mouseY = window.innerHeight / 2;

    // Track user manual scrolling (wheel, trackpad, touch, keyboard) to prioritize native input
    this.userScrollHandler = () => {
      this.isUserScrolling = true;
      this.targetVelocity = 0;
      this.currentVelocity = 0;

      if (this.userScrollTimeout) {
        clearTimeout(this.userScrollTimeout);
      }

      // Resume cursor auto-scroll 220ms after user manual scrolling stops
      this.userScrollTimeout = setTimeout(() => {
        this.isUserScrolling = false;
      }, 220);
    };

    window.addEventListener("wheel", this.userScrollHandler, { passive: true });
    window.addEventListener("touchmove", this.userScrollHandler, { passive: true });
    window.addEventListener("keydown", this.userScrollHandler, { passive: true });

    // Pointer move listener (passive, zero React re-renders)
    this.pointerMoveHandler = (e: PointerEvent) => {
      this.mouseY = e.clientY;
      this.isCursorMoving = true;

      if (this.pointerIdleTimeout) {
        clearTimeout(this.pointerIdleTimeout);
      }

      // Stop auto-scrolling 180ms after cursor stops moving
      this.pointerIdleTimeout = setTimeout(() => {
        this.isCursorMoving = false;
        this.targetVelocity = 0;
      }, 180);

      const target = e.target as HTMLElement | null;
      if (!target) {
        this.isHoveringInteractive = false;
        return;
      }

      // Interactive control selector and explicit opt-out attributes
      const selector =
        "input, textarea, select, button, a, label, pre, code, [data-cursor-scroll-disabled], [role='button'], [role='link']";

      if (target.closest(selector)) {
        this.isHoveringInteractive = true;
      } else {
        this.isHoveringInteractive = false;
      }
    };

    this.pointerLeaveHandler = () => {
      this.isCursorMoving = false;
      this.targetVelocity = 0;
      if (this.pointerIdleTimeout) {
        clearTimeout(this.pointerIdleTimeout);
      }
    };

    window.addEventListener("pointermove", this.pointerMoveHandler, { passive: true });
    window.addEventListener("pointerleave", this.pointerLeaveHandler, { passive: true });

    // Single unified animation loop using GSAP Ticker
    const gsap = getGsap();
    const ScrollTrigger = getScrollTrigger();

    this.gsapTickerCallback = (_time: number, deltaTime: number) => {
      this.update(deltaTime, ScrollTrigger);
    };

    gsap.ticker.add(this.gsapTickerCallback);
  }

  public setModalOpen(isOpen: boolean): void {
    this.isModalOpen = isOpen;
    if (isOpen) {
      this.targetVelocity = 0;
      this.currentVelocity = 0;
    }
  }

  private update(deltaTime: number, scrollTrigger: { update?: () => void } | null): void {
    // Priority 1 & 2: Modal, active wheel/trackpad scroll, OR stationary cursor ALWAYS stops auto-scroll!
    if (
      !this.isInitialized ||
      !this.isFinePointer ||
      this.isReducedMotion ||
      this.isModalOpen ||
      this.isUserScrolling ||
      !this.isCursorMoving
    ) {
      this.targetVelocity = 0;
      this.currentVelocity += (0 - this.currentVelocity) * 0.2;
      if (Math.abs(this.currentVelocity) < 0.05) {
        this.currentVelocity = 0;
      }
      return;
    }

    if (this.isHoveringInteractive) {
      this.targetVelocity = 0;
    } else {
      const centerY = window.innerHeight / 2;
      const normY = (this.mouseY - centerY) / centerY; // -1 (top), 0 (center), +1 (bottom)

      // Deadzone around vertical center
      if (Math.abs(normY) <= 0.12) {
        this.targetVelocity = 0;
      } else {
        const intensity = Math.min(((Math.abs(normY) - 0.12) / 0.88) * 1.3, 1.0);
        // Non-linear curve: 25% -> ~80px/s, 50% -> ~180px/s, 75% -> ~300px/s, max ~450px/s
        const speed = Math.sign(normY) * Math.pow(intensity, 1.4) * 450;
        this.targetVelocity = speed;
      }
    }

    // Faster response damping (0.14 lerp factor)
    this.currentVelocity += (this.targetVelocity - this.currentVelocity) * 0.14;

    if (Math.abs(this.currentVelocity) < 0.05) {
      this.currentVelocity = 0;
      return;
    }

    const lenis = getLenis();
    if (!lenis) return;

    const dt = Math.min(deltaTime / 1000, 0.1);
    const deltaScroll = this.currentVelocity * dt;

    const currentScroll = lenis.scroll;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

    // Edge boundary protection
    if (deltaScroll < 0 && currentScroll <= 0) return;
    if (deltaScroll > 0 && currentScroll >= maxScroll - 1) return;

    const targetScroll = Math.max(0, Math.min(maxScroll, currentScroll + deltaScroll));

    lenis.scrollTo(targetScroll, { immediate: true });
    scrollTrigger?.update?.();
  }

  public destroy(): void {
    if (typeof window !== "undefined") {
      if (this.pointerMoveHandler) {
        window.removeEventListener("pointermove", this.pointerMoveHandler);
        this.pointerMoveHandler = null;
      }
      if (this.pointerLeaveHandler) {
        window.removeEventListener("pointerleave", this.pointerLeaveHandler);
        this.pointerLeaveHandler = null;
      }
      if (this.userScrollHandler) {
        window.removeEventListener("wheel", this.userScrollHandler);
        window.removeEventListener("touchmove", this.userScrollHandler);
        window.removeEventListener("keydown", this.userScrollHandler);
        this.userScrollHandler = null;
      }
      if (this.userScrollTimeout) {
        clearTimeout(this.userScrollTimeout);
        this.userScrollTimeout = null;
      }
      if (this.pointerIdleTimeout) {
        clearTimeout(this.pointerIdleTimeout);
        this.pointerIdleTimeout = null;
      }
    }

    if (this.gsapTickerCallback) {
      const gsap = getGsap();
      gsap.ticker.remove(this.gsapTickerCallback);
      this.gsapTickerCallback = null;
    }

    this.isInitialized = false;
    this.isUserScrolling = false;
    this.isCursorMoving = false;
    this.targetVelocity = 0;
    this.currentVelocity = 0;
  }
}

export const cursorScrollController = CursorScrollController.getInstance();
