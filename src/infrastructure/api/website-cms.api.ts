import { getContent, type SiteContent } from "@/core/utils/content";

export type CmsEntry = {
  id: string;
  name: string;
  slug: string;
  content: Record<string, unknown>;
  sortOrder?: number;
};

export type CmsExtras = {
  about: {
    companyName?: string;
    tagline?: string;
    shortDescription?: string;
    description?: string;
    mission?: string;
    vision?: string;
    establishedYear?: number | string;
    imageUrl?: string;
  } | null;
  contact: {
    phone?: string;
    alternatePhone?: string;
    email?: string;
    whatsapp?: string;
    address?: string;
    businessHours?: string;
    mapUrl?: string;
  } | null;
  branding: {
    brandName?: string;
    tagline?: string;
    primaryColor?: string;
    secondaryColor?: string;
    logoUrl?: string;
    faviconUrl?: string;
  } | null;
  team: CmsEntry[];
  testimonials: CmsEntry[];
  faq: CmsEntry[];
  documentation: CmsEntry[];
  serviceDetails: Record<string, { imageUrl?: string; icon?: string }>;
  solutionDetails: Record<string, { imageUrl?: string }>;
  projectDetails: Record<string, { projectUrl?: string }>;
  technologyDetails: Record<
    string,
    { logoUrl?: string; websiteUrl?: string; shortDescription?: string; description?: string }
  >;
  languages: Array<{ code: string; name: string; isDefault?: boolean }>;
  seo: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    canonicalUrl?: string | null;
  } | null;
};

export type WebsiteTheme = {
  key: string;
  name?: string;
  version?: string;
  rendererType?: "internal" | "external";
  rendererKey?: string | null;
  designTokens?: { colors?: Record<string, string> };
};

/** Prefer a known theme's own key over stale CMS renderer aliases. */
export function getWebsiteThemeRendererKey(theme?: WebsiteTheme | null): string {
  if (!theme) return "original-code";
  if (theme.key === "shaivik-studio-v2") return "shaivik-studio-v2";
  if (theme.key === "shaivik-original" || theme.key === "shaivik-current") return "original-code";
  return theme.rendererKey || "original-code";
}

export type WebsiteThemePreviewData = {
  website: { id?: string; name: string; slug: string; defaultLocale?: string };
  company?: {
    companyName?: string | null;
    logo?: string | null;
    coverImage?: string | null;
    tagline?: string | null;
    description?: string | null;
    email?: string | null;
    phone?: string | null;
    alternatePhone?: string | null;
    whatsapp?: string | null;
    address?: string | null;
    street?: string | null;
    area?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    postalCode?: string | null;
    primaryColor?: string | null;
    secondaryColor?: string | null;
    accentColor?: string | null;
    linkedin?: string | null;
    twitter?: string | null;
    instagram?: string | null;
    facebook?: string | null;
    youtube?: string | null;
    github?: string | null;
    socialLinks?: Record<string, string | null>;
  } | null;
  draftTheme?: WebsiteTheme | null;
  pages: Array<{
    id?: string;
    slug: string;
    title?: unknown;
    description?: unknown;
    sections?: Array<{
      id?: string;
      sectionKey?: string;
      key?: string;
      type?: string;
      content?: Record<string, unknown>;
      sortOrder?: number;
    }>;
  }>;
  modules?: Array<{ slug: string; name: string; kind?: string }>;
  navigation?: Array<{ label?: unknown; href: string; location?: string; target?: string | null }>;
  collections?: Record<
    string,
    Array<{ id?: string; name: unknown; content?: Record<string, unknown>; slug: string }>
  >;
};

export type WebsiteCmsPayload = {
  content: SiteContent;
  extras: CmsExtras;
  theme: WebsiteTheme;
  composition: WebsiteThemePreviewData;
};

function resolveBackendBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_CMS_API_URL ||
    process.env.CMS_API_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "http://localhost:3000";
  return raw
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/(api\/v1|api)$/i, "");
}

function resolveMediaUrl(url: unknown, baseUrl: string): string | undefined {
  if (typeof url !== "string" || !url.trim()) return undefined;
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("/uploads/")) return `${baseUrl}${trimmed}`;
  return trimmed;
}

function asString(val: unknown, fallback = ""): string {
  return typeof val === "string" && val.trim() ? val.trim() : fallback;
}

function splitTags(val: unknown): string[] {
  if (Array.isArray(val)) return val.map((v) => String(v).trim()).filter(Boolean);
  if (typeof val === "string") {
    return val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    const json = (await res.json()) as { success?: boolean; data?: T };
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function fetchWebsitePayload(locale = "en"): Promise<WebsiteCmsPayload> {
  const fallback = getContent();
  const baseUrl = resolveBackendBaseUrl();
  const websiteSlug =
    process.env.NEXT_PUBLIC_CMS_WEBSITE_SLUG ||
    process.env.CMS_WEBSITE_SLUG ||
    "shaivik-technologies";
  const prefix = `${baseUrl}/api/v1/public/websites/${websiteSlug}`;
  const locQuery = `locale=${encodeURIComponent(locale)}`;

  const [
    siteComposition,
    bootstrap,
    homePageData,
    languagesData,
    seoData,
    aboutRes,
    brandingRes,
    contactRes,
    servicesRes,
    solutionsRes,
    portfolioRes,
    technologiesRes,
    documentationRes,
    teamRes,
    testimonialsRes,
    faqRes,
  ] = await Promise.all([
    fetchJson<
      Partial<WebsiteThemePreviewData> & {
        theme?: WebsiteTheme;
        site?: { name?: string; slug?: string; defaultLocale?: string };
      }
    >(`${baseUrl}/api/v1/public/sites/${encodeURIComponent(websiteSlug)}`),
    fetchJson<{
      company?: {
        companyName?: string;
        logo?: string | null;
        description?: string | null;
        email?: string | null;
        phone?: string | null;
        socialLinks?: Record<string, string | null>;
      } | null;
      navigation?: Array<{
        location: string;
        label: string;
        href: string;
      }>;
    }>(`${prefix}/bootstrap?${locQuery}`),
    fetchJson<{ page?: { title?: string; description?: string } }>(
      `${prefix}/pages/home?${locQuery}`
    ),
    fetchJson<{ languages?: Array<{ code: string; name: string; isDefault?: boolean }> }>(
      `${prefix}/languages`
    ),
    fetchJson<{
      seo?: {
        metaTitle?: string | null;
        metaDescription?: string | null;
        canonicalUrl?: string | null;
      } | null;
    }>(`${prefix}/seo?${locQuery}`),
    fetchJson<{ item?: CmsEntry | null }>(`${prefix}/content/about?${locQuery}`),
    fetchJson<{ item?: CmsEntry | null }>(`${prefix}/content/branding?${locQuery}`),
    fetchJson<{ item?: CmsEntry | null }>(`${prefix}/content/contact?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/services?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/solutions?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/portfolio?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/technologies?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/documentation?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/team?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/testimonials?${locQuery}`),
    fetchJson<{ items?: CmsEntry[] }>(`${prefix}/content/faq?${locQuery}`),
  ]);

  const about = aboutRes?.item ?? null;
  const branding = brandingRes?.item ?? null;
  const contact = contactRes?.item ?? null;
  const services = servicesRes?.items || [];
  const solutions = solutionsRes?.items || [];
  const portfolio = portfolioRes?.items || [];
  const technologies = technologiesRes?.items || [];
  const documentation = documentationRes?.items || [];
  const team = teamRes?.items || [];
  const testimonials = testimonialsRes?.items || [];
  const faq = faqRes?.items || [];

  const gradients = [
    "from-blue-600/30 via-cyan-500/20 to-slate-900",
    "from-cyan-600/30 via-blue-500/20 to-slate-900",
    "from-indigo-600/30 via-cyan-500/20 to-slate-900",
  ];

  const serviceDetails: Record<string, { imageUrl?: string; icon?: string }> = {};
  const mappedServices = services.length
    ? services.map((entry, idx) => {
        const id = entry.slug || entry.id;
        const imageUrl = resolveMediaUrl(entry.content?.imageUrl, baseUrl);
        const icon = asString(entry.content?.icon);
        if (imageUrl || icon) {
          serviceDetails[id] = { imageUrl, icon: icon || undefined };
        }
        return {
          id,
          number: String(idx + 1).padStart(2, "0"),
          title: entry.name,
          description: asString(entry.content?.shortDescription || entry.content?.description),
          tags: splitTags(entry.content?.tags),
        };
      })
    : fallback.services.items;

  const solutionDetails: Record<string, { imageUrl?: string }> = {};
  const mappedSolutions = solutions.length
    ? solutions.map((entry, idx) => {
        const id = entry.slug || entry.id;
        const imageUrl = resolveMediaUrl(entry.content?.imageUrl, baseUrl);
        if (imageUrl) {
          solutionDetails[id] = { imageUrl };
        }
        return {
          id,
          category: asString(entry.content?.industry, "SOLUTION").toUpperCase(),
          title: entry.name,
          description: asString(entry.content?.shortDescription || entry.content?.description),
          features: splitTags(entry.content?.features).length
            ? splitTags(entry.content?.features)
            : fallback.solutions.items[idx]?.features || [],
        };
      })
    : fallback.solutions.items;

  const projectDetails: Record<string, { projectUrl?: string }> = {};
  const mappedProjects = portfolio.length
    ? portfolio.map((entry, idx) => {
        const id = entry.slug || entry.id;
        const projectUrl = asString(entry.content?.projectUrl);
        if (projectUrl) {
          projectDetails[id] = { projectUrl };
        }
        return {
          id,
          number: String(idx + 1).padStart(2, "0"),
          title: entry.name,
          category: asString(entry.content?.client, "PROJECT").toUpperCase(),
          description: asString(entry.content?.description || entry.content?.shortDescription),
          techStack: splitTags(entry.content?.technologies),
          gradient: gradients[idx % gradients.length],
          image:
            resolveMediaUrl(entry.content?.imageUrl, baseUrl) ||
            fallback.projects.items[idx]?.image ||
            "/logos/project-shaivik-ai.png",
        };
      })
    : fallback.projects.items;

  const groupedTechMap = new Map<string, string[]>();
  const technologyDetails: Record<
    string,
    { logoUrl?: string; websiteUrl?: string; shortDescription?: string; description?: string }
  > = {};
  for (const entry of technologies) {
    const cat = asString(entry.content?.category, "Other");
    const list = groupedTechMap.get(cat) || [];
    list.push(entry.name);
    groupedTechMap.set(cat, list);
    const logoUrl = resolveMediaUrl(entry.content?.logoUrl || entry.content?.imageUrl, baseUrl);
    const websiteUrl = asString(entry.content?.websiteUrl);
    const shortDescription = asString(entry.content?.shortDescription);
    const description = asString(entry.content?.description);
    if (logoUrl || websiteUrl || shortDescription || description) {
      technologyDetails[entry.name] = {
        logoUrl,
        websiteUrl: websiteUrl || undefined,
        shortDescription: shortDescription || undefined,
        description: description || undefined,
      };
    }
  }
  const mappedCategories = groupedTechMap.size
    ? Array.from(groupedTechMap.entries()).map(([category, items]) => ({
        category,
        items,
      }))
    : fallback.technology.categories;

  const aboutContent = about?.content || {};
  const contactContent = contact?.content || {};
  const brandingContent = branding?.content || {};
  const company = bootstrap?.company;

  const navLinks = (bootstrap?.navigation || [])
    .filter((item) => item.location === "HEADER" && item.label && item.href)
    .map((item) => ({ name: item.label, href: item.href }));

  const brandTagline = asString(brandingContent.tagline);
  let heroTitleLine1 = fallback.hero.titleLine1;
  let heroTitleHighlight = fallback.hero.titleHighlight;
  let heroTitleGradientPart = fallback.hero.titleGradientPart;
  if (brandTagline) {
    const words = brandTagline.toUpperCase().split(/\s+/).filter(Boolean);
    if (words.length >= 3) {
      const splitIdx = Math.ceil(words.length / 2);
      heroTitleLine1 = words.slice(0, splitIdx).join(" ");
      heroTitleHighlight = words.slice(splitIdx, words.length - 1).join(" ");
      heroTitleGradientPart = words[words.length - 1];
    } else {
      heroTitleLine1 = brandTagline.toUpperCase();
      heroTitleHighlight = "";
      heroTitleGradientPart = "";
    }
  }

  const content: SiteContent = {
    ...fallback,
    nav: {
      ...fallback.nav,
      logoLabel: asString(
        brandingContent.brandName || aboutContent.companyName,
        fallback.nav.logoLabel
      ),
      links: navLinks.length ? navLinks : fallback.nav.links,
    },
    hero: {
      ...fallback.hero,
      titleLine1: heroTitleLine1,
      titleHighlight: heroTitleHighlight,
      titleGradientPart: heroTitleGradientPart,
      description: asString(
        aboutContent.shortDescription || aboutContent.tagline || homePageData?.page?.description,
        fallback.hero.description
      ),
    },
    services: {
      ...fallback.services,
      items: mappedServices,
    },
    solutions: {
      ...fallback.solutions,
      items: mappedSolutions,
    },
    projects: {
      ...fallback.projects,
      items: mappedProjects,
    },
    whyShaivik: {
      ...fallback.whyShaivik,
      description: asString(
        aboutContent.description || aboutContent.shortDescription,
        fallback.whyShaivik.description
      ),
    },
    technology: {
      ...fallback.technology,
      categories: mappedCategories,
    },
    footer: {
      ...fallback.footer,
      brandTitle: asString(
        brandingContent.brandName || aboutContent.companyName || company?.companyName,
        fallback.footer.brandTitle
      ),
      description: asString(
        aboutContent.shortDescription || company?.description,
        fallback.footer.description
      ),
      contactInfo: {
        ...fallback.footer.contactInfo,
        location: asString(contactContent.address, fallback.footer.contactInfo.location),
        email: asString(contactContent.email || company?.email, fallback.footer.contactInfo.email),
        phone: asString(contactContent.phone || company?.phone, fallback.footer.contactInfo.phone),
        hours: asString(contactContent.businessHours, fallback.footer.contactInfo.hours),
      },
      socialLinks: fallback.footer.socialLinks.map((item) => {
        const overrideUrl = asString(
          contactContent[item.icon] || company?.socialLinks?.[item.icon]
        );
        return overrideUrl ? { ...item, url: overrideUrl } : item;
      }),
    },
  };

  const extras: CmsExtras = {
    about: about
      ? {
          companyName: asString(aboutContent.companyName),
          tagline: asString(aboutContent.tagline),
          shortDescription: asString(aboutContent.shortDescription),
          description: asString(aboutContent.description),
          mission: asString(aboutContent.mission),
          vision: asString(aboutContent.vision),
          establishedYear: aboutContent.establishedYear as number | string | undefined,
          imageUrl: resolveMediaUrl(aboutContent.imageUrl, baseUrl),
        }
      : null,
    contact: contact
      ? {
          phone: asString(contactContent.phone),
          alternatePhone: asString(contactContent.alternatePhone),
          email: asString(contactContent.email),
          whatsapp: asString(contactContent.whatsapp),
          address: asString(contactContent.address),
          businessHours: asString(contactContent.businessHours),
          mapUrl: asString(contactContent.mapUrl),
        }
      : null,
    branding: branding
      ? {
          brandName: asString(brandingContent.brandName),
          tagline: asString(brandingContent.tagline),
          primaryColor: asString(brandingContent.primaryColor),
          secondaryColor: asString(brandingContent.secondaryColor),
          logoUrl: resolveMediaUrl(brandingContent.logoUrl, baseUrl),
          faviconUrl: resolveMediaUrl(brandingContent.faviconUrl, baseUrl),
        }
      : null,
    team,
    testimonials,
    faq,
    documentation,
    serviceDetails,
    solutionDetails,
    projectDetails,
    technologyDetails,
    languages: languagesData?.languages || [],
    seo: seoData?.seo || null,
  };

  const resolveTreeMedia = (node: unknown): unknown => {
    if (typeof node === "string") {
      return node.startsWith("/uploads/") ? `${baseUrl}${node}` : node;
    }
    if (Array.isArray(node)) return node.map(resolveTreeMedia);
    if (node && typeof node === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(node as Record<string, unknown>)) {
        out[k] = resolveTreeMedia(v);
      }
      return out;
    }
    return node;
  };

  const baseTheme: WebsiteTheme = siteComposition?.theme?.key
    ? siteComposition.theme
    : {
        key: "shaivik-original",
        name: "Original website",
        rendererType: "internal",
        rendererKey: "original-code",
      };
  const brandingPrimary = asString(brandingContent.primaryColor);
  const brandingSecondary = asString(brandingContent.secondaryColor);
  const theme: WebsiteTheme = {
    ...baseTheme,
    designTokens: {
      ...(baseTheme.designTokens || {}),
      colors: {
        ...(baseTheme.designTokens?.colors || {}),
        ...(brandingPrimary ? { primary: brandingPrimary } : {}),
        ...(brandingSecondary ? { secondary: brandingSecondary } : {}),
      },
    },
  };

  const siteCompany = resolveTreeMedia(
    siteComposition?.company ?? null
  ) as WebsiteThemePreviewData["company"];
  const contactSocialLinks =
    contactContent.socialLinks &&
    typeof contactContent.socialLinks === "object" &&
    !Array.isArray(contactContent.socialLinks)
      ? (contactContent.socialLinks as Record<string, string | null>)
      : {};

  const composition: WebsiteThemePreviewData = {
    website: {
      name: siteComposition?.website?.name || siteComposition?.site?.name || "Shaivik Technologies",
      slug: siteComposition?.website?.slug || siteComposition?.site?.slug || websiteSlug,
      defaultLocale:
        siteComposition?.website?.defaultLocale || siteComposition?.site?.defaultLocale || locale,
    },
    company: {
      ...(siteCompany || {}),
      companyName:
        siteCompany?.companyName ||
        about?.name ||
        asString(aboutContent.companyName) ||
        "Shaivik Technologies",
      description:
        siteCompany?.description ||
        asString(aboutContent.description) ||
        fallback.footer.description,
      email: asString(contactContent.email) || siteCompany?.email,
      phone: asString(contactContent.phone) || siteCompany?.phone,
      alternatePhone: asString(contactContent.alternatePhone) || siteCompany?.alternatePhone,
      whatsapp:
        asString(contactContent.whatsapp) ||
        asString(contactContent.whatsappNumber) ||
        siteCompany?.whatsapp,
      address: asString(contactContent.address) || siteCompany?.address,
      street: asString(contactContent.street) || siteCompany?.street,
      area: asString(contactContent.area) || siteCompany?.area,
      city: asString(contactContent.city) || siteCompany?.city,
      state: asString(contactContent.state) || siteCompany?.state,
      country: asString(contactContent.country) || siteCompany?.country,
      postalCode: asString(contactContent.postalCode) || siteCompany?.postalCode,
      socialLinks: { ...(siteCompany?.socialLinks || {}), ...contactSocialLinks },
    },
    draftTheme: theme,
    pages:
      (resolveTreeMedia(siteComposition?.pages ?? []) as WebsiteThemePreviewData["pages"]) || [],
    modules: siteComposition?.modules || [],
    navigation: siteComposition?.navigation || [],
    collections:
      (resolveTreeMedia(
        siteComposition?.collections ?? {}
      ) as WebsiteThemePreviewData["collections"]) || {},
  };

  return { content, extras, theme, composition };
}

export async function fetchWebsiteContent(locale = "en"): Promise<SiteContent> {
  const { content } = await fetchWebsitePayload(locale);
  return content;
}

export async function fetchWebsiteContentEntry(
  moduleSlug: string,
  entrySlug: string,
  locale = "en"
): Promise<CmsEntry | null> {
  const baseUrl = resolveBackendBaseUrl();
  const websiteSlug =
    process.env.NEXT_PUBLIC_CMS_WEBSITE_SLUG ||
    process.env.CMS_WEBSITE_SLUG ||
    "shaivik-technologies";
  const res = await fetchJson<{ item?: CmsEntry | null }>(
    `${baseUrl}/api/v1/public/websites/${websiteSlug}/content/${encodeURIComponent(moduleSlug)}/${encodeURIComponent(entrySlug)}?locale=${encodeURIComponent(locale)}`
  );
  return res?.item ?? null;
}
