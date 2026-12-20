"use client";

import { useRef } from "react";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";
import { useModal } from "@/presentation/providers/ModalProvider";

export function HeroContent() {
  const content = useWebsiteContent();
  const { openProjectModal } = useModal();
  const containerRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const trustPillsRef = useRef<HTMLDivElement>(null);

  const isReducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      if (isReducedMotion) return;

      const tl = gsap.timeline({
        defaults: {
          ease: ANIMATION_CONFIG.easings.smooth,
          duration: ANIMATION_CONFIG.durations.base,
        },
      });

      if (eyebrowRef.current) {
        tl.to(eyebrowRef.current, { opacity: 1, y: 0 }, 0.1);
      }
      if (title1Ref.current) {
        tl.to(title1Ref.current, { opacity: 1, y: 0 }, 0.2);
      }
      if (descriptionRef.current) {
        tl.to(descriptionRef.current, { opacity: 1, y: 0 }, 0.4);
      }
      if (ctaGroupRef.current) {
        tl.to(ctaGroupRef.current, { opacity: 1, y: 0 }, 0.55);
      }
      if (trustPillsRef.current) {
        tl.to(trustPillsRef.current, { opacity: 1, y: 0 }, 0.7);
      }
    },
    containerRef,
    [isReducedMotion]
  );

  return (
    <div
      ref={containerRef}
      className="w-full flex flex-col justify-center text-left space-y-6 sm:space-y-7 max-w-2xl z-8"
    >
      {/* Eyebrow */}

      {/* Main Heading with Reference Gradient Style */}
      <div className="overflow-hidden max-w-[1000px] mb-2 sm:mb-4">
        <h1
          ref={title1Ref}
          style={{
            opacity: isReducedMotion ? 1 : 0,
            transform: isReducedMotion ? "none" : "translateY(40px)",
          }}
        >
          <Text variant="display" as="span" className="text-white block font-bold">
            {content.hero.titleLine1}{" "}
            <span className="text-slate-50">{content.hero.titleHighlight}</span>{" "}
            <span className="bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#a855f7] bg-clip-text text-transparent">
              {content.hero.titleGradientPart}
            </span>
          </Text>
        </h1>
      </div>

      {/* Hero Description */}
      <div
        ref={descriptionRef}
        style={{
          opacity: isReducedMotion ? 1 : 0,
          transform: isReducedMotion ? "none" : "translateY(25px)",
        }}
      >
        <Text variant="bodyLarge" as="p" className="text-slate-400 max-w-xl leading-relaxed">
          {content.hero.description}
        </Text>
      </div>

      {/* 3-Action CTA System matching Reference Screenshot 1 */}
      <div
        ref={ctaGroupRef}
        style={{
          opacity: isReducedMotion ? 1 : 0,
          transform: isReducedMotion ? "none" : "translateY(20px)",
        }}
        className="pt-2 flex flex-wrap items-center gap-4"
      >
        {/* Primary CTA: Get Free Quote */}
        <button
          type="button"
          onClick={openProjectModal}
          className="cta-primary px-7 py-3.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white font-semibold shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 min-h-[44px] flex items-center justify-center space-x-2 group cursor-pointer"
        >
          <Text variant="button" as="span">
            {content.hero.startProjectCta}
          </Text>
          <svg
            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </button>

        {/* Secondary CTA: WhatsApp Us */}
        <a
          href="https://wa.me/917981742294"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-secondary px-6 py-3.5 rounded-full border border-emerald-500/80 bg-[#0a1226] text-white hover:bg-emerald-950/40 hover:border-emerald-400 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 min-h-[44px] flex items-center justify-center space-x-2.5"
        >
          <svg className="w-5 h-5 text-emerald-400 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
          <Text variant="button" as="span" className="font-semibold text-white">
            {content.hero.whatsappCta}
          </Text>
        </a>

        {/* Third CTA: Request a Quote */}
        {/* <button
          type="button"
          onClick={openProjectModal}
          className="text-white hover:text-cyan-400 text-sm font-semibold flex items-center space-x-1.5 transition-colors py-2 px-3 cursor-pointer"
        >
          <Text variant="button" as="span">
            {content.hero.quoteCta}
          </Text>
          <svg
            className="w-4 h-4 text-cyan-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </button> */}
      </div>

      {/* Trust / Value Pills Section matching Reference Screenshot 1 */}
      <div
        ref={trustPillsRef}
        style={{
          opacity: isReducedMotion ? 1 : 0,
          transform: isReducedMotion ? "none" : "translateY(20px)",
        }}
        className="pt-4 flex flex-wrap gap-3 items-center"
      >
        {content.trustPills.map((pill) => (
          <div
            key={pill.id}
            className="bg-[#0b1229] border border-blue-900/60 hover:border-cyan-500/40 rounded-full px-4 py-2 text-xs text-slate-200 font-normal flex items-center space-x-2 shadow-sm transition-all duration-200 cursor-default"
          >
            {pill.icon === "timer" && (
              <svg
                className="w-3.5 h-3.5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            )}
            {pill.icon === "layers" && (
              <svg
                className="w-3.5 h-3.5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            )}
            {pill.icon === "users" && (
              <svg
                className="w-3.5 h-3.5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            )}
            {pill.icon === "check" && (
              <svg
                className="w-3.5 h-3.5 text-cyan-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            )}
            <Text variant="caption" as="span" className="text-slate-200">
              {pill.label}
            </Text>
          </div>
        ))}
      </div>
    </div>
  );
}
