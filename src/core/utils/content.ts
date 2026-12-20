import contentEn from "@/content/en.json";

export type SiteContent = typeof contentEn;

export function getContent(): SiteContent {
  return contentEn;
}
