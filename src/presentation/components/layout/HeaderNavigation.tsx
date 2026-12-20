"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLenis } from "@/presentation/animations/lenis/lenis";
import { useWebsiteContent, useWebsiteExtras, useWebsiteTheme } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";
import { TryVoiceStudioButton } from "@/presentation/components/common/TryVoiceStudioButton";
import { useModal } from "@/presentation/providers/ModalProvider";
import { getWebsiteThemeRendererKey } from "@/infrastructure/api/website-cms.api";

export function HeaderNavigation() {
  const content = useWebsiteContent();
  const extras = useWebsiteExtras();
  const theme = useWebsiteTheme();
  const pathname = usePathname() || "/";
  const { openProjectModal } = useModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 40 && !isScrolled) {
        setIsScrolled(true);
      } else if (scrollY <= 40 && isScrolled) {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isScrolled]);

  // Handle Lenis scroll lock for mobile menu
  useEffect(() => {
    const lenis = getLenis();
    if (isMobileMenuOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    // Immediately unlock scroll and restart Lenis
    const lenis = getLenis();
    if (lenis) {
      lenis.start();
    }
    document.body.style.overflow = "";

    // Allow state & Lenis ticker to cycle before executing scroll
    setTimeout(() => {
      if (href === "/" || href === "#") {
        if (window.location.pathname === "/") {
          const currentLenis = getLenis();
          if (currentLenis) {
            currentLenis.scrollTo(0, { duration: 1.2 });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        } else {
          window.location.href = "/";
        }
        return;
      }

      if (href.startsWith("#")) {
        const targetId = href.substring(1);
        const targetEl = targetId ? document.getElementById(targetId) : null;

        if (targetEl) {
          const currentLenis = getLenis();
          if (currentLenis) {
            currentLenis.scrollTo(targetEl, { duration: 1.2 });
          } else {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        } else {
          window.location.href = `/${href}`;
        }
        return;
      }

      // Full route like /developers
      if (window.location.pathname === href) {
        const currentLenis = getLenis();
        if (currentLenis) {
          currentLenis.scrollTo(0, { duration: 1.2 });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      } else {
        window.location.href = href;
      }
    }, 100);
  };

  const handleCtaClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const lenis = getLenis();
    if (lenis) {
      lenis.start();
    }
    document.body.style.overflow = "";

    setTimeout(() => {
      openProjectModal();
    }, 50);
  };

  const getNavHref = (link: { name: string; href: string }) =>
    link.name.trim().toLowerCase() === "contact" ? "/contact" : link.href;

  if (getWebsiteThemeRendererKey(theme) === "shaivik-studio-v2") {
    const isStandaloneFeaturePage =
      pathname.startsWith("/voice-studio") || pathname.startsWith("/developers");
    if (!isStandaloneFeaturePage) {
      return null;
    }
    const primaryColor = theme.designTokens?.colors?.primary || "#0066ff";
    return (
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 text-slate-900 backdrop-blur">
        <div className="mx-auto flex w-full min-w-0 max-w-[1800px] items-center justify-between gap-2 px-3 py-3 sm:gap-5 sm:px-5 sm:py-4 md:px-10">
          <Link href="/" className="flex min-w-0 shrink items-center gap-2 sm:gap-3">
            <span className="relative h-8 w-24 shrink-0 sm:h-9 sm:w-36">
              <Image src={extras.branding?.logoUrl || "/logos/shaivik-s-logo.png"} alt={content.nav.logoLabel || "Shaivik Technologies"} fill className="object-contain object-left" priority />
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex">{content.nav.links.map((link) => <a key={link.name} href={getNavHref(link)} className="text-sm text-slate-600 transition hover:text-slate-950">{link.name}</a>)}</nav>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block"><TryVoiceStudioButton variant="compact" /></div>
            <button type="button" onClick={handleCtaClick} className="shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold text-white sm:px-4 sm:py-2.5 sm:text-sm" style={{ backgroundColor: primaryColor }}><span className="sm:hidden">Let’s talk</span><span className="hidden sm:inline">{content.nav.talkCta}</span></button>
            <details className="relative shrink-0 lg:hidden"><summary aria-label="Open navigation menu" className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-lg border border-slate-200 text-slate-900 [&::-webkit-details-marker]:hidden"><span aria-hidden="true" className="grid gap-1"><span className="h-0.5 w-5 rounded bg-current" /><span className="h-0.5 w-5 rounded bg-current" /><span className="h-0.5 w-5 rounded bg-current" /></span></summary><nav className="absolute right-0 top-12 z-50 grid min-w-48 gap-1 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">{content.nav.links.map((link) => <a key={link.name} href={getNavHref(link)} className="rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">{link.name}</a>)}</nav></details>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* Desktop Top Right: Try Voice Studio Button */}
      <div className="hidden lg:flex fixed top-5 right-6 sm:top-6 sm:right-8 lg:top-7 lg:right-12 xl:right-16 z-50 items-center">
        <TryVoiceStudioButton variant="full" />
      </div>

      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-40 lg:hidden transition-all duration-300 ${
          isScrolled
            ? "bg-[#050814]/85 backdrop-blur-md border-b border-slate-800/80 py-3 sm:py-3.5 shadow-xl shadow-black/40"
            : "bg-transparent py-4 sm:py-6"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 min-[390px]:px-4 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-1.5 sm:gap-4">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, "#")}
            className="flex items-center space-x-2 sm:space-x-3.5 group min-h-[40px] sm:min-h-[44px] py-1 min-w-0 shrink mr-1 sm:mr-3 lg:mr-14 xl:mr-20"
            data-cursor="pointer"
          >
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 lg:w-14 lg:h-14 transition-transform duration-300 group-hover:scale-105 shrink-0">
              <Image
                src={extras.branding?.logoUrl || "/logos/shaivik-s-logo.png"}
                alt={content.nav.logoLabel || "Shaivik Logo"}
                fill
                className="object-contain"
                priority
              />
            </div>
            <Text
              variant="label"
              as="span"
              className="text-xs min-[360px]:text-sm sm:text-lg lg:text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-200 tracking-tight min-[360px]:tracking-wider truncate whitespace-nowrap min-w-0"
            >
              {content.nav.logoLabel}
            </Text>
          </a>

          {/* Desktop Navigation & CTA */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <nav className="flex items-center space-x-5 xl:space-x-7">
              {content.nav.links.map((link) => (
                <a
                  key={link.name}
                  href={getNavHref(link)}
                  onClick={(e) => handleNavClick(e, getNavHref(link))}
                  className="relative group py-2"
                  data-cursor="pointer"
                >
                  <Text
                    variant="nav"
                    as="span"
                    className="text-slate-300 hover:text-cyan-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Text>
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* Desktop CTA Button */}
            <button
              type="button"
              onClick={handleCtaClick}
              className="ml-4 xl:ml-6 px-5 py-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white shadow-md shadow-blue-500/20 hover:shadow-blue-400/35 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 min-h-[36px] flex items-center cursor-pointer whitespace-nowrap"
            >
              <Text
                variant="button"
                as="span"
                className="text-xs font-semibold tracking-wider whitespace-nowrap"
              >
                {content.nav.talkCta}
              </Text>
            </button>
          </div>

          {/* Mobile Actions: Try Voice Studio + Menu Trigger */}
          <div className="lg:hidden flex items-center space-x-1.5 sm:space-x-2.5 shrink-0 z-50">
            <TryVoiceStudioButton variant="compact" />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-9 h-9 sm:w-10 sm:h-10 p-1.5 sm:p-2 flex items-center justify-center text-slate-300 hover:text-white focus:outline-none rounded-lg hover:bg-slate-900/50 active:bg-slate-800/80 transition-colors shrink-0"
              aria-label="Toggle menu"
              data-cursor="pointer"
            >
              <div className="w-5 h-4 flex flex-col justify-between items-center relative pointer-events-none">
                <span
                  className={`w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    isMobileMenuOpen ? "rotate-45 translate-y-1.5" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    isMobileMenuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded transition-all duration-300 ${
                    isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 h-[100dvh] bg-[#050814]/96 backdrop-blur-2xl z-30 lg:hidden flex flex-col justify-center px-6 sm:px-10 transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col space-y-4 sm:space-y-6 text-center max-w-sm mx-auto w-full">
          {content.nav.links.map((link, idx) => (
            <a
              key={link.name}
              href={getNavHref(link)}
              onClick={(e) => handleNavClick(e, getNavHref(link))}
              className={`min-h-[48px] py-2 flex items-center justify-center cursor-pointer touch-manipulation transition-all duration-300 ${
                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 pointer-events-none"
              }`}
              style={{ transitionDelay: isMobileMenuOpen ? `${idx * 40}ms` : "0ms" }}
              data-cursor="pointer"
            >
              <Text
                variant="h3"
                as="span"
                className="uppercase text-slate-200 hover:text-cyan-400 active:text-cyan-300 pointer-events-none"
              >
                {link.name}
              </Text>
            </a>
          ))}
          <div className="pt-4 flex flex-col space-y-3">
            <TryVoiceStudioButton
              variant="drawer"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <button
              type="button"
              onClick={handleCtaClick}
              className="w-full min-h-[48px] inline-flex items-center justify-center px-8 py-3 rounded-full bg-slate-900/80 border border-slate-700/80 hover:border-cyan-400 text-white shadow-lg active:scale-[0.98] transition-all cursor-pointer touch-manipulation"
              data-cursor="pointer"
            >
              <Text variant="button" as="span" className="pointer-events-none">
                {content.nav.talkCta}
              </Text>
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
