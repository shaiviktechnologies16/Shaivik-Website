"use client";

import { useLayoutEffect, useEffect, RefObject } from "react";
import { getGsap } from "../animations/gsap/gsap";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function useGsapContext(
  animationCallback: (ctx: gsap.Context) => void,
  scopeRef?: RefObject<Element | null>,
  deps: React.DependencyList = []
): void {
  useIsomorphicLayoutEffect(() => {
    const gsap = getGsap();
    const scope = scopeRef?.current || undefined;

    const ctx = gsap.context((context) => {
      animationCallback(context);
    }, scope);

    return () => {
      ctx.revert();
    };
  }, deps);
}
