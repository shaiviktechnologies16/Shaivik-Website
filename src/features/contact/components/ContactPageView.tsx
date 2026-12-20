"use client";

import { useWebsiteContent, useWebsiteTheme } from "@/presentation/providers/WebsiteCmsProvider";
import { useModal } from "@/presentation/providers/ModalProvider";

export function ContactPageView() {
  const content = useWebsiteContent();
  const theme = useWebsiteTheme();
  const { openProjectModal } = useModal();
  const primaryColor = theme.designTokens?.colors?.primary || "#0066ff";
  const contact = content.footer.contactInfo;
  const phoneHref = contact.phone.replace(/[^+\d]/g, "");

  return (
    <main className="min-h-[calc(100vh-80px)] bg-white px-5 py-12 text-slate-950 sm:px-8 sm:py-16 lg:px-12">
      <section className="mx-auto grid w-full max-w-[1480px] gap-10 rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center lg:px-14 lg:py-14">
        <div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {[content.contact.titleLine1, content.contact.titleHighlight].filter(Boolean).join(" ")}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            {content.contact.description}
          </p>
          <button
            type="button"
            onClick={openProjectModal}
            className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:brightness-95"
            style={{ backgroundColor: primaryColor }}
          >
            {content.contact.primaryCta}<span aria-hidden="true">↗</span>
          </button>
        </div>

        <address className="not-italic border-t border-slate-200 pt-6 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[.16em] text-slate-500">Get in touch</p>
          <a href={`mailto:${contact.email}`} className="mt-5 block break-all text-base font-medium text-slate-950 transition hover:text-blue-700 sm:text-lg">
            {contact.email}
          </a>
          <a href={`tel:${phoneHref}`} className="mt-3 block text-base font-medium text-slate-950 transition hover:text-blue-700 sm:text-lg">
            {contact.phone}
          </a>
          <p className="mt-5 max-w-sm text-sm leading-6 text-slate-600">{contact.location}</p>
          {contact.hours && <p className="mt-3 text-sm text-slate-500">{contact.hours}</p>}
        </address>
      </section>
    </main>
  );
}
