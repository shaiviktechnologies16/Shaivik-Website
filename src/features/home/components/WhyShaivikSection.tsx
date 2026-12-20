"use client";

import { useRef } from "react";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent, useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";

export function WhyShaivikSection() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isReducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      if (isReducedMotion) return;

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 30 },
          {
            scrollTrigger: {
              trigger: headingRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            opacity: 1,
            y: 0,
            duration: ANIMATION_CONFIG.durations.base,
            ease: ANIMATION_CONFIG.easings.smooth,
          }
        );
      }

      itemsRef.current.forEach((item, index) => {
        if (!item) return;

        gsap.fromTo(
          item,
          { opacity: 0, y: 35 },
          {
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            opacity: 1,
            y: 0,
            duration: ANIMATION_CONFIG.durations.base,
            ease: ANIMATION_CONFIG.easings.smooth,
            delay: index * 0.1,
          }
        );
      });
    },
    sectionRef,
    [isReducedMotion]
  );

  return (
    <section
      id="why-shaivik"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-20">
        {/* Section Header */}
        <div ref={headingRef} className="space-y-4 sm:space-y-6 max-w-3xl overflow-hidden">
          <div className="flex items-center space-x-2">
            <span className="h-[2px] w-5 sm:w-6 bg-blue-500 rounded-full inline-block" />
            <Text variant="eyebrow" as="span" className="text-blue-400 font-semibold">
              {content.whyShaivik.eyebrow}
            </Text>
          </div>
          <h2>
            <Text variant="h1" as="span" className="text-white block">
              {content.whyShaivik.titleLine1} <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                {content.whyShaivik.titleHighlight}
              </span>
            </Text>
          </h2>
          <Text variant="bodyLarge" as="p" className="text-[var(--brand-muted)]">
            {content.whyShaivik.description}
          </Text>
        </div>

        {/* 4 Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {content.whyShaivik.principles.map((principle, index) => (
            <div
              key={principle.number}
              ref={(el) => {
                itemsRef.current[index] = el;
              }}
              className="p-6 sm:p-8 lg:p-10 rounded-2xl bg-slate-950/40 border border-slate-800/80 md:hover:border-cyan-500/40 md:hover:-translate-y-1 transition-all duration-300 space-y-3 sm:space-y-4 group"
            >
              <Text
                variant="h2"
                as="span"
                className="text-cyan-400 group-hover:scale-105 group-hover:translate-x-1 transition-transform duration-200 block origin-left font-bold"
              >
                {principle.number}
              </Text>
              <Text
                variant="h3"
                as="h3"
                className="text-white group-hover:text-cyan-300 transition-colors duration-200 font-semibold"
              >
                {principle.title}
              </Text>
              <Text variant="body" as="p" className="text-slate-400">
                {principle.description}
              </Text>
            </div>
          ))}
        </div>

        {(extras.about?.mission || extras.about?.vision || extras.about?.establishedYear) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {extras.about?.mission && (
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/50 border border-slate-800/80 space-y-2">
                <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold block">
                  OUR MISSION
                </Text>
                <Text variant="body" as="p" className="text-slate-300">
                  {extras.about.mission}
                </Text>
              </div>
            )}
            {extras.about?.vision && (
              <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/50 border border-slate-800/80 space-y-2">
                <Text variant="eyebrow" as="span" className="text-blue-400 font-semibold block">
                  OUR VISION
                  {extras.about?.establishedYear ? ` · EST. ${extras.about.establishedYear}` : ""}
                </Text>
                <Text variant="body" as="p" className="text-slate-300">
                  {extras.about.vision}
                </Text>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
