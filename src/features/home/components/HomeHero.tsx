"use client";

import { HeroContent } from "./HeroContent";
import { ThreeCanvas } from "@/presentation/three/components/ThreeCanvas";
import { HeroScene } from "@/presentation/three/scenes/HeroScene";

export function HomeHero() {
  return (
    <section className="relative w-full flex items-center justify-center overflow-hidden bg-transparent px-5 sm:px-8 lg:px-12 xl:px-16 pt-20 xs:pt-24 sm:pt-28 lg:pt-8 pb-12 sm:pb-16 lg:pb-20">
      {/* Background Soft Atmospheric Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[550px] lg:w-[700px] h-[350px] sm:h-[550px] lg:h-[700px] bg-gradient-to-tr from-blue-600/12 via-cyan-500/8 to-transparent blur-[120px] sm:blur-[160px] pointer-events-none rounded-full" />

      {/* Main Responsive Grid Container */}
      <div className="relative w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Hero Content (Text & CTAs) */}
        <div className="lg:col-span-7 flex justify-center lg:justify-start">
          <HeroContent />
        </div>

        {/* 3D WebGL Canvas Container — Only visible on Desktop view */}
        <div className="hidden lg:flex lg:col-span-5 w-full lg:h-[480px] xl:h-[560px] relative items-center justify-center overflow-visible">
          <ThreeCanvas
            className="w-full h-full"
            fallbackMessage="Interactive 3D mode is unavailable. Standard view active."
          >
            <HeroScene />
          </ThreeCanvas>
        </div>
      </div>
    </section>
  );
}
