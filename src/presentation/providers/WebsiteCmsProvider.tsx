"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getContent, type SiteContent } from "@/core/utils/content";
import type { CmsExtras, WebsiteTheme, WebsiteThemePreviewData } from "@/infrastructure/api/website-cms.api";

const EMPTY_COMPOSITION: WebsiteThemePreviewData = {
  website: { name: "Shaivik Technologies", slug: "shaivik-technologies" },
  pages: [],
  collections: {},
  navigation: [],
};

const WebsiteCmsContext = createContext<{
  content: SiteContent;
  extras: CmsExtras;
  theme: WebsiteTheme;
  composition: WebsiteThemePreviewData;
} | null>(null);

const EMPTY_EXTRAS: CmsExtras = {
  about: null,
  contact: null,
  branding: null,
  team: [],
  testimonials: [],
  faq: [],
  documentation: [],
  serviceDetails: {},
  solutionDetails: {},
  projectDetails: {},
  technologyDetails: {},
  languages: [],
  seo: null,
};

export function WebsiteCmsProvider({
  content,
  extras = EMPTY_EXTRAS,
  theme = { key: "shaivik-original", name: "Original website", rendererKey: "original-code" },
  composition = EMPTY_COMPOSITION,
  children,
}: {
  content: SiteContent;
  extras?: CmsExtras;
  theme?: WebsiteTheme;
  composition?: WebsiteThemePreviewData;
  children: ReactNode;
}) {
  return (
    <WebsiteCmsContext.Provider value={{ content, extras, theme, composition }}>{children}</WebsiteCmsContext.Provider>
  );
}

export function useWebsiteContent(): SiteContent {
  const ctx = useContext(WebsiteCmsContext);
  return ctx?.content ?? getContent();
}

export function useWebsiteExtras(): CmsExtras {
  const ctx = useContext(WebsiteCmsContext);
  return ctx?.extras ?? EMPTY_EXTRAS;
}


export function useWebsiteTheme(): WebsiteTheme {
  const ctx = useContext(WebsiteCmsContext);
  const baseTheme = ctx?.theme ?? { key: "shaivik-original", name: "Original website", rendererKey: "original-code" };
  const [overrideKey, setOverrideKey] = useState<string | null>(null);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("themeKey")?.trim();
    if (param) setOverrideKey(param);
  }, []);

  if (overrideKey) {
    return {
      ...baseTheme,
      key: overrideKey,
      rendererKey: overrideKey === "shaivik-studio-v2" ? "shaivik-studio-v2" : "original-code",
    };
  }
  return baseTheme;
}

export function useWebsiteComposition(): WebsiteThemePreviewData {
  const ctx = useContext(WebsiteCmsContext);
  return ctx?.composition ?? EMPTY_COMPOSITION;
}
