import type { Metadata } from "next";
import { VoiceStudioView } from "@/features/voice-studio";
import { HomeFooter } from "@/features/home/components/HomeFooter";

export const metadata: Metadata = {
  title: "Shaivik AI Voice Studio — Neural Multilingual Speech Synthesis",
  description:
    "Experience high-fidelity English and Telugu text-to-speech powered by Shaivik Technologies and Fish Audio neural speech models.",
};

export default function VoiceStudioPage() {
  return (
    <main className="relative z-[1] bg-transparent text-white overflow-x-hidden min-h-screen flex flex-col justify-between">
      <div className="pt-20 xs:pt-24 sm:pt-28 lg:pt-16 pb-12 sm:pb-16">
        <VoiceStudioView />
      </div>
      <HomeFooter />
    </main>
  );
}
