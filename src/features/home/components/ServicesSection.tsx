"use client";

import { useRef } from "react";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent, useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";
import { useModal } from "@/presentation/providers/ModalProvider";

export function ServicesSection() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const { openProjectModal } = useModal();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLDivElement | null)[]>([]);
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

      rowsRef.current.forEach((row, index) => {
        if (!row) return;

        gsap.fromTo(
          row,
          { opacity: 0, y: 40 },
          {
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            opacity: 1,
            y: 0,
            duration: ANIMATION_CONFIG.durations.base,
            ease: ANIMATION_CONFIG.easings.smooth,
            delay: index * 0.08,
          }
        );
      });
    },
    sectionRef,
    [isReducedMotion]
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div ref={headingRef} className="space-y-3 sm:space-y-4 max-w-2xl overflow-hidden">
          <div className="flex items-center space-x-2">
            <span className="h-[2px] w-5 sm:w-6 bg-cyan-400 rounded-full inline-block" />
            <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold">
              {content.services.eyebrow}
            </Text>
          </div>
          <h2>
            <Text variant="h1" as="span" className="text-white block">
              {content.services.titleLine1} <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-500 bg-clip-text text-transparent">
                {content.services.titleHighlight}
              </span>
            </Text>
          </h2>
          <Text variant="bodyLarge" as="p" className="text-[var(--brand-muted)]">
            {content.services.description}
          </Text>
        </div>

        {/* Editorial Services List */}
        <div className="group/services divide-y divide-slate-800/80 border-t border-b border-slate-800/80">
          {content.services.items.map((service, index) => (
            <div
              key={service.id}
              ref={(el) => {
                rowsRef.current[index] = el;
              }}
              onClick={openProjectModal}
              className="group relative py-6 sm:py-10 lg:py-12 transition-all duration-300 hover:bg-slate-900/40 px-2 sm:px-6 rounded-xl md:group-hover/services:opacity-60 md:hover:!opacity-100 cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                {/* Number & Optional Service Image */}
                <div className="lg:col-span-2 flex items-center justify-between lg:justify-start gap-4">
                  <Text
                    variant="h2"
                    as="span"
                    className="text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all duration-300 block font-bold"
                  >
                    {service.number}
                  </Text>
                  {extras.serviceDetails[service.id]?.imageUrl && (
                    <img
                      src={extras.serviceDetails[service.id].imageUrl}
                      alt={service.title}
                      className="h-12 w-16 rounded-lg object-cover border border-slate-800 shrink-0"
                    />
                  )}
                </div>

                {/* Title & Description */}
                <div className="lg:col-span-6 space-y-2">
                  <Text
                    variant="h3"
                    as="h3"
                    className="text-white group-hover:text-cyan-300 group-hover:translate-x-1.5 transition-all duration-300 font-semibold"
                  >
                    {service.title}
                  </Text>
                  <Text variant="body" as="p" className="text-slate-400 max-w-xl">
                    {service.description}
                  </Text>
                </div>

                {/* Tags & Action */}
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 pt-2 lg:pt-0">
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800 group-hover:border-cyan-500/30 transition-colors duration-200"
                      >
                        <Text variant="caption" as="span">
                          {tag}
                        </Text>
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openProjectModal();
                    }}
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 group-hover:text-cyan-300 transition-colors duration-300 min-h-[44px] cursor-pointer group/btn"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    <Text variant="button" as="span" className="font-semibold">
                      {content.services.learnMore}
                    </Text>
                    <svg
                      className="w-4 h-4 ml-2 group-hover/btn:translate-x-2 transition-transform duration-300"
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
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
