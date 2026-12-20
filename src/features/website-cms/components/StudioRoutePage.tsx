"use client";

import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { getWebsiteThemeRendererKey } from "@/infrastructure/api/website-cms.api";
import {
  useWebsiteComposition,
  useWebsiteTheme,
} from "@/presentation/providers/WebsiteCmsProvider";
import { ShaivikStudioV2Theme } from "./ShaivikStudioV2Theme";

export function StudioRoutePage({ route, fallback }: { route: string; fallback?: ReactNode }) {
  const theme = useWebsiteTheme();
  const composition = useWebsiteComposition();
  if (getWebsiteThemeRendererKey(theme) === "shaivik-studio-v2") {
    return <ShaivikStudioV2Theme data={composition} currentRoute={route} />;
  }
  if (fallback !== undefined) {
    return <>{fallback}</>;
  }
  notFound();
}
