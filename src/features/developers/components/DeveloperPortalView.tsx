"use client";

import { useEndpointSelection } from "../hooks/useEndpointSelection";
import { DeveloperHero } from "./DeveloperHero";
import { EndpointSidebar } from "./EndpointSidebar";
import { EndpointViewer } from "./EndpointViewer";

export function DeveloperPortalView() {
  const {
    endpoints,
    selectedEndpointId,
    setSelectedEndpointId,
    activeEndpoint,
    activeLanguage,
    setActiveLanguage,
  } = useEndpointSelection();

  return (
    <div id="developers" className="w-full border-t border-slate-200 bg-white">
      <DeveloperHero />

      <section className="mx-auto w-full max-w-[1800px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 xl:px-16">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:gap-8">
          <EndpointSidebar
            endpoints={endpoints}
            selectedId={selectedEndpointId}
            onSelect={setSelectedEndpointId}
          />
          <EndpointViewer
            endpoint={activeEndpoint}
            activeLanguage={activeLanguage}
            onSelectLanguage={setActiveLanguage}
          />
        </div>
      </section>
    </div>
  );
}

