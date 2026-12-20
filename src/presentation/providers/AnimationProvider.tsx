"use client";

import React, { useEffect } from "react";
import { initLenis, destroyLenis } from "../animations/lenis/lenis";
import { getGsap } from "../animations/gsap/gsap";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { cursorScrollController } from "../animations/cursorScroll/CursorScrollController";
import { useModal } from "./ModalProvider";

interface AnimationProviderProps {
  children: React.ReactNode;
}

export function AnimationProvider({ children }: AnimationProviderProps) {
  const isReducedMotion = useReducedMotion();
  const { isProjectModalOpen } = useModal();

  useEffect(() => {
    getGsap();
    initLenis(isReducedMotion);
    cursorScrollController.init(isReducedMotion);

    return () => {
      cursorScrollController.destroy();
      destroyLenis();
    };
  }, [isReducedMotion]);

  useEffect(() => {
    cursorScrollController.setModalOpen(isProjectModalOpen);
  }, [isProjectModalOpen]);

  return <>{children}</>;
}
