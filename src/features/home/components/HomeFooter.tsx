"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGsapContext } from "@/presentation/hooks/useGsapContext";
import { useReducedMotion } from "@/presentation/hooks/useReducedMotion";
import { ANIMATION_CONFIG } from "@/presentation/animations/config/animation-config";
import { gsap } from "@/presentation/animations/gsap";
import { useWebsiteContent, useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";

export function HomeFooter() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const footerRef = useRef<HTMLElement>(null);
  const brandColRef = useRef<HTMLDivElement>(null);
  const companyColRef = useRef<HTMLDivElement>(null);
  const servicesColRef = useRef<HTMLDivElement>(null);
  const contactColRef = useRef<HTMLDivElement>(null);
  const isReducedMotion = useReducedMotion();

  useGsapContext(
    () => {
      if (isReducedMotion || !footerRef.current) return;

      const cols = [
        brandColRef.current,
        companyColRef.current,
        servicesColRef.current,
        contactColRef.current,
      ].filter(Boolean);

      gsap.fromTo(
        cols,
        { opacity: 0, y: 30 },
        {
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          opacity: 1,
          y: 0,
          duration: ANIMATION_CONFIG.durations.base,
          stagger: 0.1,
          ease: ANIMATION_CONFIG.easings.smooth,
        }
      );
    },
    footerRef,
    [isReducedMotion]
  );

  return (
    <footer
      ref={footerRef}
      className="w-full bg-[#050814]/40 backdrop-blur-sm border-t border-slate-800/80 py-16 sm:py-20 lg:py-24 px-5 sm:px-8 lg:px-12 xl:px-16 text-slate-300 relative z-[1]"
    >
      <div className="w-full max-w-7xl mx-auto space-y-12 sm:space-y-16">
        {/* Four Column Main Grid with Explicit Column Spans */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 xl:gap-14 items-start">
          {/* Column 1: Brand & Socials (4/12 cols) */}
          <div ref={brandColRef} className="sm:col-span-2 lg:col-span-4 space-y-5 sm:space-y-6">
            <div className="relative w-72 h-[84px] sm:w-96 sm:h-[112px] lg:w-[460px] lg:h-[135px] xl:w-[500px] xl:h-[146px] shrink-0">
              <Image
                src={extras.branding?.logoUrl || "/logos/logo_bg.png"}
                alt={content.footer.brandTitle || "Shaivik Technologies Logo"}
                fill
                className="object-contain object-left"
              />
            </div>
            <Text
              variant="bodySmall"
              as="p"
              className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm"
            >
              {content.footer.description}
            </Text>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              {content.footer.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-11 h-11 rounded-full bg-[#0a1226] border border-blue-900/60 hover:border-cyan-400 hover:bg-cyan-950/40 text-slate-300 hover:text-white transition-all duration-200 flex items-center justify-center min-w-[44px] min-h-[44px] shadow-sm group shrink-0"
                >
                  {social.icon === "facebook" && (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  )}
                  {social.icon === "instagram" && (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  )}
                  {social.icon === "youtube" && (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  )}
                  {social.icon === "x" && (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  )}
                  {social.icon === "github" && (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company (2/12 cols) */}
          <div ref={companyColRef} className="sm:col-span-1 lg:col-span-2 space-y-4">
            <Text
              variant="label"
              as="h4"
              className="text-white font-bold tracking-widest uppercase text-sm block whitespace-nowrap"
            >
              {content.footer.companyTitle}
            </Text>
            <nav aria-label="Company Links">
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {content.footer.companyLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-slate-400 hover:text-white md:hover:text-cyan-400 transition-colors py-1 flex items-center whitespace-nowrap"
                    >
                      <Text variant="bodySmall" as="span">
                        {link.name}
                      </Text>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Services (3/12 cols) */}
          <div ref={servicesColRef} className="sm:col-span-1 lg:col-span-3 space-y-4">
            <Text
              variant="label"
              as="h4"
              className="text-white font-bold tracking-widest uppercase text-sm block whitespace-nowrap"
            >
              {content.footer.servicesTitle}
            </Text>
            <nav aria-label="Services Links">
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {content.footer.servicesList.map((service) => (
                  <li key={service.name}>
                    <a
                      href={service.href}
                      className="text-slate-400 hover:text-white md:hover:text-cyan-400 transition-colors py-1 flex items-center whitespace-nowrap"
                    >
                      <Text variant="bodySmall" as="span">
                        {service.name}
                      </Text>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 4: Contact Us (3/12 cols) */}
          <div ref={contactColRef} className="sm:col-span-2 lg:col-span-3 space-y-4">
            <Text
              variant="label"
              as="h4"
              className="text-white font-bold tracking-widest uppercase text-sm sm:text-base block whitespace-nowrap"
            >
              {content.footer.contactTitle}
            </Text>
            <div className="space-y-4 text-sm sm:text-base text-slate-300">
              {/* Location */}
              <div className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {extras.contact?.mapUrl ? (
                  <a
                    href={extras.contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-cyan-400 transition-colors leading-relaxed"
                  >
                    <Text variant="body" as="span">
                      {content.footer.contactInfo.location}
                    </Text>
                  </a>
                ) : (
                  <Text variant="body" as="span" className="text-slate-300 leading-relaxed">
                    {content.footer.contactInfo.location}
                  </Text>
                )}
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3">
                <svg
                  className="w-5 h-5 text-cyan-400 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href={`mailto:${content.footer.contactInfo.email}`}
                  className="text-slate-300 hover:text-cyan-400 transition-colors break-all"
                >
                  <Text variant="body" as="span">
                    {content.footer.contactInfo.email}
                  </Text>
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-3">
                <svg
                  className="w-5 h-5 text-cyan-400 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`tel:${content.footer.contactInfo.phone.replace(/\s+/g, "")}`}
                    className="text-slate-300 hover:text-cyan-400 transition-colors whitespace-nowrap"
                  >
                    <Text variant="body" as="span">
                      {content.footer.contactInfo.phone}
                    </Text>
                  </a>
                  {extras.contact?.alternatePhone && (
                    <a
                      href={`tel:${extras.contact.alternatePhone.replace(/\s+/g, "")}`}
                      className="text-slate-400 hover:text-cyan-400 transition-colors whitespace-nowrap text-xs"
                    >
                      {extras.contact.alternatePhone}
                    </a>
                  )}
                  {extras.contact?.whatsapp && (
                    <a
                      href={`https://wa.me/${extras.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap text-xs font-semibold"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-center space-x-3">
                <svg
                  className="w-5 h-5 text-cyan-400 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <Text variant="body" as="span" className="text-slate-300">
                  {content.footer.contactInfo.hours}
                </Text>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Text variant="caption" as="p" className="text-slate-400 text-sm sm:text-lg">
            {content.footer.copyright}
          </Text>
        </div>
      </div>
    </footer>
  );
}
