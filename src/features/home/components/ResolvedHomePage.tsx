"use client";

import type { CSSProperties, ReactNode } from "react";
import { useWebsiteComposition, useWebsiteTheme } from "@/presentation/providers/WebsiteCmsProvider";
import { HomeHero } from "./HomeHero";
import { ServicesSection } from "./ServicesSection";
import { SolutionsSection } from "./SolutionsSection";
import { ProjectsSection } from "./ProjectsSection";
import { DeveloperPortalView } from "@/features/developers/components/DeveloperPortalView";
import { WhyShaivikSection } from "./WhyShaivikSection";
import { TechnologySection } from "./TechnologySection";
import { DynamicCmsSections } from "./DynamicCmsSections";
import { FinalCtaSection } from "./FinalCtaSection";
import { HomeFooter } from "./HomeFooter";
import { getWebsiteThemeRendererKey } from "@/infrastructure/api/website-cms.api";
import { ShaivikStudioV2Theme } from "@/features/website-cms/components/ShaivikStudioV2Theme";

type RendererProps = { primaryColor?: string };
function ClassicWebsite() {
  return <>
    <HomeHero />
    <ServicesSection />
    <SolutionsSection />
    <ProjectsSection />
    <DeveloperPortalView />
    <WhyShaivikSection />
    <TechnologySection />
    <DynamicCmsSections />
    <FinalCtaSection />
    <HomeFooter />
  </>;
}

function StudioWebsite() {
  const composition = useWebsiteComposition();
  return <ShaivikStudioV2Theme data={composition} currentRoute="home" />;
}

const themeRegistry: Record<string, (props: RendererProps) => ReactNode> = {
  "original-code": ClassicWebsite,
  "shaivik-studio-v2": StudioWebsite,
};

export function ResolvedHomePage() {
  const theme = useWebsiteTheme();
  const Theme = themeRegistry[getWebsiteThemeRendererKey(theme)] || themeRegistry["original-code"];
  const primaryColor = theme.designTokens?.colors?.primary || "#0066ff";
  const style = { "--site-theme-primary": primaryColor } as CSSProperties;
  return <main data-site-theme={theme.key} className="relative z-10 overflow-x-hidden bg-transparent text-white" style={style}>
    <Theme primaryColor={primaryColor} />
  </main>;
}
