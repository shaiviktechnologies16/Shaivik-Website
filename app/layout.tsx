import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SITE_CONFIG } from "@/core/config/site.config";
import { AnimationProvider } from "@/presentation/providers/AnimationProvider";
import { ModalProvider } from "@/presentation/providers/ModalProvider";
import { WebsiteCmsProvider } from "@/presentation/providers/WebsiteCmsProvider";
import { fetchWebsitePayload } from "@/infrastructure/api/website-cms.api";
import { HeaderNavigation } from "@/presentation/components/layout/HeaderNavigation";
import { CustomCursor } from "@/presentation/components/common/CustomCursor";
import { RenderHealthPing } from "@/presentation/components/common/RenderHealthPing";
import { EvolutionApiPing } from "@/presentation/components/common/EvolutionApiPing";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const { content, extras } = await fetchWebsitePayload("en");
  const titleDefault =
    extras.seo?.metaTitle ||
    `${content.footer.brandTitle || SITE_CONFIG.name} — AI-Powered Digital Solutions`;
  const description =
    extras.seo?.metaDescription ||
    content.footer.description ||
    "Shaivik Technologies builds AI-powered mobile apps, web platforms, digital products and cloud solutions for modern businesses.";
  const favicon = extras.branding?.faviconUrl || "/logos/shaivik-s-logo.png";
  const ogImage = extras.branding?.logoUrl || "/logos/primary_logo.png";

  return {
    metadataBase: new URL(SITE_CONFIG.url),
    title: {
      default: titleDefault,
      template: `%s | ${content.footer.brandTitle || SITE_CONFIG.name}`,
    },
    description,
    ...(extras.seo?.canonicalUrl
      ? { alternates: { canonical: extras.seo.canonicalUrl } }
      : {}),
    icons: {
      icon: favicon,
      shortcut: favicon,
      apple: favicon,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_CONFIG.url,
      siteName: content.footer.brandTitle || SITE_CONFIG.name,
      title: titleDefault,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${content.footer.brandTitle || SITE_CONFIG.name} Logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titleDefault,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { content, extras, theme, composition } = await fetchWebsitePayload("en");
  const useFontStyle = process.env.USE_FONT_STYLE === "true";
  const chatWidgetUrl = process.env.NEXT_PUBLIC_AI_CHAT_WIDGET_URL || SITE_CONFIG.ai.chatWidgetUrl;
  const chatPublicKey = process.env.NEXT_PUBLIC_AI_CHAT_PUBLIC_KEY || SITE_CONFIG.ai.chatPublicKey;

  const analyticsScriptUrl =
    process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL || SITE_CONFIG.analytics.scriptUrl;
  const analyticsProjectId =
    process.env.NEXT_PUBLIC_ANALYTICS_PROJECT_ID || SITE_CONFIG.analytics.projectId;
  const analyticsApiUrl = process.env.NEXT_PUBLIC_ANALYTICS_API_URL || SITE_CONFIG.analytics.apiUrl;

  return (
    <html lang="en">
      <head>
        {/* Preconnect & DNS prefetch for external services */}
        <link rel="dns-prefetch" href="https://shaivik-ai.onrender.com" />
        <link rel="preconnect" href="https://shaivik-ai.onrender.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://admin.shaiviktechnologies.in" />
        <link rel="dns-prefetch" href="https://shaivik-ai.onrender.com" />
        <link rel="dns-prefetch" href="https://evolution-api-2lcn.onrender.com" />
        <link rel="preconnect" href="https://evolution-api-2lcn.onrender.com" crossOrigin="" />

        {/* Activate Render instance and inspect response immediately when website opens */}
        <script
          id="render-health-activation"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{fetch("/api/health",{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(d){console.log("[Render Health]",d)}).catch(function(){});}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className={`antialiased bg-[#050814] text-white${useFontStyle ? " montserrat-font" : ""}${theme.key === "shaivik-studio-v2" ? " overflow-x-clip" : ""}`}
      >
        <RenderHealthPing />
        <EvolutionApiPing />
        <AnimationProvider>
          <WebsiteCmsProvider content={content} extras={extras} theme={theme} composition={composition}>
            <ModalProvider>
              {/* <ScrollProgress /> - Temporarily hidden */}
              <CustomCursor />
              <HeaderNavigation />
              {children}
            </ModalProvider>
          </WebsiteCmsProvider>
        </AnimationProvider>

        {/* Shaivik Analytics Tracker Script */}
        {analyticsScriptUrl && analyticsProjectId && (
          <Script
            src={analyticsScriptUrl}
            data-project-id={analyticsProjectId}
            data-api-url={analyticsApiUrl}
            strategy="afterInteractive"
            defer
          />
        )}

        {/* AI Chat Widget Script */}
        {chatWidgetUrl && chatPublicKey && (
          <Script src={chatWidgetUrl} data-public-key={chatPublicKey} strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
