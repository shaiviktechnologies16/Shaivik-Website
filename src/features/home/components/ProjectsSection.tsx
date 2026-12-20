"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent, useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";

export function ProjectsSection() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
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

      panelsRef.current.forEach((panel) => {
        if (!panel) return;

        gsap.fromTo(
          panel,
          { clipPath: "inset(15% 0 15% 0)", opacity: 0, y: 40 },
          {
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
              toggleActions: "play none none none",
            },
            clipPath: "inset(0% 0 0% 0)",
            opacity: 1,
            y: 0,
            duration: ANIMATION_CONFIG.durations.slow,
            ease: ANIMATION_CONFIG.easings.cinematic,
          }
        );
      });
    },
    sectionRef,
    [isReducedMotion]
  );

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-28 lg:py-32 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-20">
        {/* Section Header */}
        <div ref={headingRef} className="space-y-3 sm:space-y-4 max-w-2xl overflow-hidden">
          <div className="flex items-center space-x-2">
            <span className="h-[2px] w-5 sm:w-6 bg-cyan-400 rounded-full inline-block" />
            <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold">
              {content.projects.eyebrow}
            </Text>
          </div>
          <h2>
            <Text variant="h1" as="span" className="text-white block">
              {content.projects.titleLine1} <br />
              <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                {content.projects.titleHighlight}
              </span>
            </Text>
          </h2>
        </div>

        {/* Project Panels */}
        <div className="space-y-12 sm:space-y-20 lg:space-y-24">
          {content.projects.items.map((project, index) => {
            const isReverse = index % 2 === 1;

            return (
              <div
                key={project.id}
                ref={(el) => {
                  panelsRef.current[index] = el;
                }}
                className={`group grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center ${
                  isReverse ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual Panel */}
                <div
                  className={`lg:col-span-7 h-[220px] xs:h-[280px] sm:h-[350px] lg:h-[400px] rounded-2xl border border-slate-800/80 bg-gradient-to-br ${project.gradient} p-5 sm:p-8 flex flex-col justify-between overflow-hidden relative md:group-hover:border-cyan-500/50 transition-all duration-300 shadow-xl ${
                    isReverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Project Image */}
                  {"image" in project && project.image && (
                    <Image
                      src={project.image as string}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500 z-0"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20 z-0 pointer-events-none" />

                  <div className="flex justify-between items-center z-10">
                    <span className="bg-slate-950/80 backdrop-blur px-3 py-1 rounded-md border border-slate-800 shadow-md">
                      <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold">
                        {project.category}
                      </Text>
                    </span>
                    <Text
                      variant="h2"
                      as="span"
                      className="text-white/80 group-hover:text-cyan-400 transition-colors duration-300 font-bold"
                    >
                      {project.number}
                    </Text>
                  </div>

                  {/* Abstract Technology Visual Element with Hover Scale */}
                  <div className="space-y-2 sm:space-y-4 max-w-md z-10">
                    <Text
                      variant="h3"
                      as="h4"
                      className="text-white group-hover:translate-x-1.5 transition-transform duration-300 font-bold shadow-sm"
                    >
                      {project.title}
                    </Text>
                  </div>

                  {/* Background Hover Accent Glow */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 via-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" />
                </div>

                {/* Content Area */}
                <div
                  className={`lg:col-span-5 space-y-4 sm:space-y-6 ${
                    isReverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Text variant="eyebrow" as="span" className="text-cyan-400 block font-semibold">
                    PROJECT {project.number}
                  </Text>
                  <Text
                    variant="h2"
                    as="h3"
                    className="text-white group-hover:text-cyan-300 transition-colors duration-200 font-bold"
                  >
                    {project.title}
                  </Text>
                  <Text variant="body" as="p" className="text-slate-400">
                    {project.description}
                  </Text>

                  <div className="pt-1 sm:pt-2 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800 group-hover:border-slate-700 transition-colors duration-200"
                      >
                        <Text variant="caption" as="span">
                          {tech}
                        </Text>
                      </span>
                    ))}
                  </div>
                  {extras.projectDetails[project.id]?.projectUrl && (
                    <div className="pt-2">
                      <a
                        href={extras.projectDetails[project.id].projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                      >
                        View Live Project →
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
