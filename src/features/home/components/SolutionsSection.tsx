"use client";

import { useRef } from "react";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent, useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";

export function SolutionsSection() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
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

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { opacity: 0, y: 35, scale: 0.98 },
          {
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            opacity: 1,
            y: 0,
            scale: 1,
            duration: ANIMATION_CONFIG.durations.base,
            ease: ANIMATION_CONFIG.easings.smooth,
            delay: (index % 3) * 0.1,
          }
        );
      });
    },
    sectionRef,
    [isReducedMotion]
  );

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div ref={headingRef} className="space-y-3 sm:space-y-4 max-w-3xl overflow-hidden">
          <div className="flex items-center space-x-2">
            <span className="h-[2px] w-5 sm:w-6 bg-blue-500 rounded-full inline-block" />
            <Text variant="eyebrow" as="span" className="text-blue-400 font-semibold">
              {content.solutions.eyebrow}
            </Text>
          </div>
          <h2>
            <Text variant="h1" as="span" className="text-white block">
              {content.solutions.titleLine1} <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 bg-clip-text text-transparent">
                {content.solutions.titleHighlight}
              </span>
            </Text>
          </h2>
          <Text variant="bodyLarge" as="p" className="text-[var(--brand-muted)]">
            {content.solutions.description}
          </Text>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {content.solutions.items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="group relative p-6 sm:p-8 rounded-2xl bg-slate-950/60 border border-slate-800/80 md:hover:border-cyan-500/50 md:hover:-translate-y-1.5 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-950/30 flex flex-col justify-between space-y-6 min-h-[220px]"
            >
              <div className="space-y-3">
                {extras.solutionDetails[item.id]?.imageUrl && (
                  <img
                    src={extras.solutionDetails[item.id].imageUrl}
                    alt={item.title}
                    className="h-36 w-full rounded-xl object-cover border border-slate-800/80 mb-2"
                  />
                )}
                <Text
                  variant="label"
                  as="span"
                  className="text-cyan-400 block group-hover:translate-x-1 transition-transform duration-200"
                >
                  {item.category}
                </Text>
                <Text
                  variant="h4"
                  as="h3"
                  className="text-white group-hover:text-cyan-300 transition-colors duration-200 font-semibold"
                >
                  {item.title}
                </Text>
                <Text variant="bodySmall" as="p" className="text-slate-400">
                  {item.description}
                </Text>
              </div>

              {/* Feature Tags */}
              <div className="pt-4 border-t border-slate-900 flex flex-wrap gap-2">
                {item.features.map((feat) => (
                  <span
                    key={feat}
                    className="px-2.5 py-1 rounded bg-slate-900 text-slate-400 border border-slate-800 group-hover:border-slate-700 transition-colors duration-200"
                  >
                    <Text variant="caption" as="span">
                      {feat}
                    </Text>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
