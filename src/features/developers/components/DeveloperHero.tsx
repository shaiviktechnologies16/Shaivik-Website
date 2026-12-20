"use client";

import { Text } from "@/presentation/components/common/Text";
import { SdkBadges } from "./SdkBadges";

export function DeveloperHero() {
  return (
    <section className="relative w-full overflow-hidden px-5 pb-10 pt-12 text-center text-slate-950 sm:px-8 sm:pb-12 sm:pt-16 lg:px-12 lg:pb-14 lg:pt-20 xl:px-16">
      {/* Glow Background */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/70 blur-[100px] sm:h-[450px] sm:w-[450px]" />

      <div className="relative max-w-4xl mx-auto space-y-4 sm:space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-blue-700">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <Text variant="eyebrow" as="span" className="text-xs font-semibold tracking-widest text-blue-700">
            SOFTWARE &amp; API ARCHITECTURE
          </Text>
        </div>

        <h2>
          <Text variant="h1" as="span" className="block font-bold text-slate-950">
            High-Performance APIs &amp;{" "}
            <span className="bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
              Code Specs
            </span>
          </Text>
        </h2>

        <Text variant="bodyLarge" as="p" className="mx-auto max-w-2xl leading-relaxed text-slate-600">
          Explore Shaivik Technologies API gateway specifications, REST endpoints, real-time database vector search, and bi-directional webhook triggers.
        </Text>

        <SdkBadges />
      </div>
    </section>
  );
}

