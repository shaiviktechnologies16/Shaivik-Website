import type { Metadata } from "next";
import { DeveloperPortalView } from "@/features/developers/components/DeveloperPortalView";

export const metadata: Metadata = {
  title: "Shaivik Technologies API Documentation & Developer Portal",
  description:
    "Explore Shaivik Technologies APIs, SDKs, REST endpoints, vector search query specifications, and code integration examples.",
};

export default function DevelopersPage() {
  return (
    <main className="relative z-[1] min-h-screen overflow-x-clip bg-white text-slate-950">
      <div className="pt-20 xs:pt-24 sm:pt-28 lg:pt-8">
        <DeveloperPortalView />
      </div>
      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-3 px-5 py-7 text-sm text-slate-600 sm:px-8 lg:px-12">
          <span className="font-semibold text-slate-900">Shaivik Technologies</span>
          <span>© {new Date().getFullYear()} Shaivik Technologies Pvt Ltd</span>
        </div>
      </footer>
    </main>
  );
}
