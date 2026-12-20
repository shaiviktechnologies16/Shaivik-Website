"use client";

import { useRef } from "react";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent, useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";

export function TechnologySection() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);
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

      blocksRef.current.forEach((block, index) => {
        if (!block) return;

        gsap.fromTo(
          block,
          { opacity: 0, y: 30 },
          {
            scrollTrigger: {
              trigger: block,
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
      id="technology"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div ref={headingRef} className="space-y-3 sm:space-y-4 max-w-2xl overflow-hidden">
          <div className="flex items-center space-x-2">
            <span className="h-[2px] w-5 sm:w-6 bg-cyan-400 rounded-full inline-block" />
            <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold">
              {content.technology.eyebrow}
            </Text>
          </div>
          <h2>
            <Text variant="h1" as="span" className="text-white block">
              {content.technology.titleLine1} <br />
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                {content.technology.titleHighlight}
              </span>
            </Text>
          </h2>
        </div>

        {/* Technology Grid Wall */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {content.technology.categories.map((cat, index) => (
            <div
              key={cat.category}
              ref={(el) => {
                blocksRef.current[index] = el;
              }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-950/50 border border-slate-800/80 md:hover:border-cyan-500/30 transition-colors duration-300 space-y-4 sm:space-y-6"
            >
              <Text
                variant="h4"
                as="h3"
                className="text-cyan-400 uppercase border-b border-slate-800/80 pb-2.5 sm:pb-3 font-semibold"
              >
                {cat.category}
              </Text>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cat.items.map((tech) => {
                  const detail = extras.technologyDetails[tech];
                  const itemBody = (
                    <div className="flex items-start gap-3">
                      {detail?.logoUrl && (
                        <img
                          src={detail.logoUrl}
                          alt={tech}
                          className="h-8 w-8 rounded-lg bg-white/95 p-1 object-contain shrink-0 mt-0.5"
                        />
                      )}
                      <div className="min-w-0">
                        <Text variant="bodySmall" as="span" className="font-semibold text-white block">
                          {tech}
                        </Text>
                        {(detail?.shortDescription || detail?.description) && (
                          <Text variant="caption" as="span" className="text-slate-400 block mt-0.5 leading-snug">
                            {detail.shortDescription || detail.description}
                          </Text>
                        )}
                      </div>
                    </div>
                  );
                  if (detail?.websiteUrl) {
                    return (
                      <a
                        key={tech}
                        href={detail.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 md:hover:border-cyan-400/60 md:hover:bg-slate-800/80 transition-all duration-200 block"
                      >
                        {itemBody}
                      </a>
                    );
                  }
                  return (
                    <div
                      key={tech}
                      className="p-3 rounded-xl bg-slate-900/90 text-slate-200 border border-slate-800 md:hover:border-cyan-400/60 md:hover:bg-slate-800/80 transition-all duration-200"
                    >
                      {itemBody}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
