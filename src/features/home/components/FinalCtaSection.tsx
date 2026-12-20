"use client";

import { useRef } from "react";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";
import { useModal } from "@/presentation/providers/ModalProvider";

export function FinalCtaSection() {
  const content = useWebsiteContent();
  const { openProjectModal } = useModal();
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cta1Ref = useRef<HTMLButtonElement>(null);

  const isReducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      if (isReducedMotion || !containerRef.current) return;

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 40, scale: 0.97 },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 1,
          y: 0,
          scale: 1,
          duration: ANIMATION_CONFIG.durations.slow,
          ease: ANIMATION_CONFIG.easings.cinematic,
        }
      );
    },
    containerRef,
    [isReducedMotion]
  );

  return (
    <section
      id="contact"
      className="relative w-full py-20 sm:py-28 lg:py-36 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
    >
      {/* Glow Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-gradient-to-tr from-blue-600/15 via-cyan-500/10 to-transparent blur-[120px] sm:blur-[140px] pointer-events-none rounded-full" />

      <div
        ref={containerRef}
        className="relative w-full max-w-5xl mx-auto rounded-3xl bg-slate-950/70 border border-slate-800/80 p-6 sm:p-12 lg:p-16 xl:p-20 text-center space-y-6 sm:space-y-8 shadow-2xl backdrop-blur overflow-hidden"
      >
        <div ref={headingRef} className="space-y-3 sm:space-y-4 max-w-3xl mx-auto overflow-hidden">
          <Text variant="eyebrow" as="span" className="text-cyan-400 block font-semibold">
            {content.contact.eyebrow}
          </Text>
          <h2>
            <Text variant="display" as="span" className="text-white block font-bold">
              {content.contact.titleLine1} <br />
              <span className="bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#a855f7] bg-clip-text text-transparent">
                {content.contact.titleHighlight}
              </span>
            </Text>
          </h2>
          <Text variant="bodyLarge" as="p" className="text-slate-300 max-w-2xl mx-auto">
            {content.contact.description}
          </Text>
        </div>

        {/* CTAs */}
        <div className="flex flex-col xs:flex-row items-center justify-center gap-3.5 sm:gap-4 pt-2 sm:pt-4">
          <button
            ref={cta1Ref}
            type="button"
            onClick={openProjectModal}
            className="w-full xs:w-auto px-8 py-3.5 sm:px-9 sm:py-4 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white shadow-xl shadow-blue-500/25 hover:shadow-blue-400/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 uppercase tracking-wider min-h-[44px] flex items-center justify-center text-center cursor-pointer"
          >
            <Text variant="button" as="span">
              {content.contact.primaryCta}
            </Text>
          </button>
          {/* <a
            ref={cta2Ref}
            href="#services"
            className="w-full xs:w-auto px-8 py-3.5 sm:px-9 sm:py-4 rounded-full border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-slate-500 hover:bg-slate-800 hover:text-white transition-all duration-200 uppercase tracking-wider min-h-[44px] flex items-center justify-center text-center"
          >
            <Text variant="button" as="span">
              {content.contact.secondaryCta}
            </Text>
          </a> */}
        </div>
      </div>
    </section>
  );
}
