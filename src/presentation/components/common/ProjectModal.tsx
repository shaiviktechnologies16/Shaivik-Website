"use client";

import React, { useEffect, useState } from "react";
import { getLenis } from "@/presentation/animations/lenis/lenis";
import { useWebsiteContent, useWebsiteTheme } from "@/presentation/providers/WebsiteCmsProvider";
import { getWebsiteThemeRendererKey } from "@/infrastructure/api/website-cms.api";
import { Text } from "./Text";

const projectTypeOptions = [
  "Mobile App",
  "Web Platform",
  "AI & Automation",
  "E-commerce",
  "Cloud & DevOps",
  "UI/UX Design",
];

export interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const content = useWebsiteContent();
  const theme = useWebsiteTheme();
  const isStudioTheme = getWebsiteThemeRendererKey(theme) === "shaivik-studio-v2";
  const primaryColor = theme.designTokens?.colors?.primary || "#0066ff";
  const surfaceClass = isStudioTheme
    ? "bg-white border-slate-200 shadow-slate-900/10"
    : "bg-[#070c1e] border-blue-600/50 shadow-blue-600/20";
  const dividerClass = isStudioTheme ? "border-slate-200" : "border-slate-800/80";
  const headingClass = isStudioTheme ? "text-slate-950" : "text-white";
  const secondaryTextClass = isStudioTheme ? "text-slate-600" : "text-slate-400";
  const labelClass = isStudioTheme ? "text-slate-700" : "text-slate-200";
  const inputClass = isStudioTheme
    ? "bg-white border-slate-300 text-slate-950 placeholder:text-slate-400 focus:border-blue-600 focus:ring-blue-600"
    : "bg-[#0d142d] border-slate-800 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-blue-500";
  const selectMenuClass = isStudioTheme
    ? "border-slate-200 bg-white shadow-slate-900/10"
    : "border-slate-700 bg-[#0d142d] shadow-black/30";
  const submitClass = isStudioTheme
    ? "bg-blue-700 hover:bg-blue-800 shadow-blue-700/20 hover:shadow-blue-700/30"
    : "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] shadow-blue-500/25 hover:shadow-blue-500/40";
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    company: "",
    projectType: "",
    requirements: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isProjectTypeOpen, setIsProjectTypeOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Handle Lenis pause and body scroll lock
  useEffect(() => {
    const lenis = getLenis();
    if (isOpen) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      setFormData({
        fullName: "",
        mobile: "",
        email: "",
        company: "",
        projectType: "",
        requirements: "",
      });
      setIsSubmitted(false);
      setIsSubmitting(false);
      setIsProjectTypeOpen(false);
      setErrorMessage(null);
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Handle Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErrorMessage(null);

    const trimmedName = formData.fullName.trim();
    const trimmedMobile = formData.mobile.trim();
    const trimmedRequirements = formData.requirements.trim();

    if (!trimmedName) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    if (!trimmedMobile) {
      setErrorMessage("Please enter your mobile number.");
      return;
    }

    if (!trimmedRequirements) {
      setErrorMessage("Please describe your project requirements.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName: trimmedName,
        mobile: trimmedMobile,
        email: formData.email.trim() || undefined,
        company: formData.company.trim() || undefined,
        projectType: formData.projectType.trim() || undefined,
        requirements: trimmedRequirements,
      };

      const res = await fetch("/api/project-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setIsSubmitted(true);
        setFormData({
          fullName: "",
          mobile: "",
          email: "",
          company: "",
          projectType: "",
          requirements: "",
        });
        setTimeout(() => {
          onClose();
        }, 2500);
      } else {
        setErrorMessage(
          data?.error ||
            data?.message ||
            "Unable to submit project request at this time. Please try again."
        );
      }
    } catch (err) {
      console.error("[PROJECT_SUBMIT_ERROR]", err);
      setErrorMessage("A network error occurred. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selectedProjectTypes = formData.projectType ? formData.projectType.split(", ") : [];

  const toggleProjectType = (projectType: string) => {
    const nextSelection = selectedProjectTypes.includes(projectType)
      ? selectedProjectTypes.filter((type) => type !== projectType)
      : [...selectedProjectTypes, projectType];

    setFormData((prev) => ({ ...prev, projectType: nextSelection.join(", ") }));
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md transition-opacity duration-300 animate-in fade-in sm:p-6 lg:p-8 ${isStudioTheme ? "bg-slate-950/45" : "bg-black/80"}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      data-lenis-prevent
    >
      <div
        data-lenis-prevent
        data-lenis-prevent-touch
        data-lenis-prevent-wheel
        className={`relative z-50 w-[calc(100%-24px)] max-w-[900px] max-h-[90dvh] overflow-y-auto overscroll-contain touch-pan-y rounded-3xl border p-4 shadow-2xl animate-in zoom-in-95 duration-200 sm:max-h-[86vh] sm:w-[88vw] sm:p-6 lg:max-h-[82vh] lg:w-full lg:p-7 ${surfaceClass}`}
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={`flex items-start justify-between border-b pb-4 sm:pb-5 ${dividerClass}`}>
          <div className="min-w-0">
            <div>
              <Text
                variant="h4"
                as="h2"
                className={`${headingClass} text-xl font-bold uppercase tracking-wide sm:text-2xl`}
              >
                {content.modal.title}
              </Text>
              <Text
                variant="bodySmall"
                as="p"
                className={`${secondaryTextClass} mt-1 text-xs leading-snug sm:text-sm`}
              >
                {content.modal.subtitle}
              </Text>
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className={`flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl p-2 transition-colors sm:h-10 sm:w-10 ${isStudioTheme ? "text-slate-500 hover:bg-slate-100 hover:text-slate-950" : "text-slate-400 hover:bg-slate-800/60 hover:text-white"}`}
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        {isSubmitted ? (
          <div className="py-10 sm:py-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <Text variant="h3" as="h3" className={`${headingClass} text-xl font-semibold sm:text-2xl`}>
              Inquiry Sent
            </Text>
            <Text
              variant="body"
              as="p"
              className={`${isStudioTheme ? "text-slate-600" : "text-slate-300"} mx-auto max-w-md text-sm sm:text-base`}
            >
              {content.modal.fields.successMessage}
            </Text>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-4 sm:pt-5 space-y-4 sm:space-y-5">
            {/* Error Message */}
            {errorMessage && (
              <div className="p-3.5 sm:p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center space-x-3 text-rose-300 text-xs sm:text-sm animate-in fade-in duration-200">
                <svg
                  className="w-5 h-5 shrink-0 text-rose-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span className="flex-1">{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {/* Full Name */}
              <div>
                <Text
                  variant="label"
                  as="label"
                  className={`${labelClass} mb-1.5 block text-xs font-semibold uppercase tracking-wider sm:text-sm`}
                >
                  {content.modal.fields.fullNameLabel}
                </Text>
                <input
                  type="text"
                  name="fullName"
                  required
                  disabled={isSubmitting}
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder={content.modal.fields.fullNamePlaceholder}
                  className={`h-12 w-full rounded-xl border px-4 text-sm font-normal outline-none transition-all focus:ring-1 disabled:opacity-60 sm:h-[52px] ${inputClass}`}
                />
              </div>

              {/* Mobile Number */}
              <div>
                <Text
                  variant="label"
                  as="label"
                  className={`${labelClass} mb-1.5 block text-xs font-semibold uppercase tracking-wider sm:text-sm`}
                >
                  {content.modal.fields.mobileLabel}
                </Text>
                <input
                  type="tel"
                  name="mobile"
                  required
                  disabled={isSubmitting}
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder={content.modal.fields.mobilePlaceholder}
                  className={`h-12 w-full rounded-xl border px-4 text-sm font-normal outline-none transition-all focus:ring-1 disabled:opacity-60 sm:h-[52px] ${inputClass}`}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <Text
                variant="label"
                as="label"
                className={`${labelClass} mb-1.5 block text-xs font-semibold uppercase tracking-wider sm:text-sm`}
              >
                {content.modal.fields.emailLabel}
              </Text>
              <input
                type="email"
                name="email"
                disabled={isSubmitting}
                value={formData.email}
                onChange={handleChange}
                placeholder={content.modal.fields.emailPlaceholder}
                className={`h-12 w-full rounded-xl border px-4 text-sm font-normal outline-none transition-all focus:ring-1 disabled:opacity-60 sm:h-[52px] ${inputClass}`}
              />
            </div>

            {/* Company & Project Type Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <Text
                  variant="label"
                  as="label"
                  className={`${labelClass} mb-1.5 block text-xs font-semibold uppercase tracking-wider sm:text-sm`}
                >
                  {content.modal.fields.companyLabel}
                </Text>
                <input
                  type="text"
                  name="company"
                  disabled={isSubmitting}
                  value={formData.company}
                  onChange={handleChange}
                  placeholder={content.modal.fields.companyPlaceholder}
                  className={`h-12 w-full rounded-xl border px-4 text-sm font-normal outline-none transition-all focus:ring-1 disabled:opacity-60 sm:h-[52px] ${inputClass}`}
                />
              </div>

              <div>
                <Text
                  variant="label"
                  as="label"
                  className={`${labelClass} mb-1.5 block text-xs font-semibold uppercase tracking-wider sm:text-sm`}
                >
                  {content.modal.fields.projectTypeLabel}
                </Text>
                <div className="relative">
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => setIsProjectTypeOpen((open) => !open)}
                    aria-expanded={isProjectTypeOpen}
                    className={`flex h-12 w-full items-center justify-between gap-3 rounded-xl border px-4 text-left text-sm font-normal outline-none transition-all focus:ring-1 disabled:opacity-60 sm:h-[52px] ${inputClass} ${isStudioTheme ? "hover:border-blue-400" : "hover:border-blue-500"}`}
                  >
                    <span className={selectedProjectTypes.length ? (isStudioTheme ? "text-slate-950" : "text-white") : "text-slate-500"}>
                      {selectedProjectTypes.length
                        ? selectedProjectTypes.join(", ")
                        : content.modal.fields.projectTypePlaceholder}
                    </span>
                    <svg
                      className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${isProjectTypeOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="m6 9 6 6 6-6"
                      />
                    </svg>
                  </button>

                  {isProjectTypeOpen && (
                    <div className={`absolute left-0 right-0 top-full z-20 mt-2 rounded-xl border p-2 shadow-xl ${selectMenuClass}`}>
                      {projectTypeOptions.map((projectType) => {
                        const isSelected = selectedProjectTypes.includes(projectType);

                        return (
                          <label
                            key={projectType}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${isStudioTheme ? "text-slate-700 hover:bg-slate-100" : "text-slate-200 hover:bg-slate-800/70"}`}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleProjectType(projectType)}
                              className="h-4 w-4 accent-blue-500"
                            />
                            {projectType}
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div>
              <Text
                variant="label"
                as="label"
                className={`${labelClass} mb-1.5 block text-xs font-semibold uppercase tracking-wider sm:text-sm`}
              >
                {content.modal.fields.requirementsLabel}
              </Text>
              <textarea
                name="requirements"
                required
                disabled={isSubmitting}
                rows={3}
                value={formData.requirements}
                onChange={handleChange}
                placeholder={content.modal.fields.requirementsPlaceholder}
                className={`h-24 w-full resize-none rounded-xl border p-3.5 text-sm font-normal outline-none transition-all focus:ring-1 disabled:opacity-60 sm:h-28 ${inputClass}`}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-1 sm:pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`flex h-12 min-h-12 w-full cursor-pointer items-center justify-center space-x-2 rounded-full px-8 py-3 text-white shadow-lg transition-all active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 disabled:active:scale-100 ${submitClass}`}
                style={isStudioTheme ? { backgroundColor: primaryColor } : undefined}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <Text
                      variant="button"
                      as="span"
                      className="text-sm sm:text-base font-semibold tracking-wider uppercase"
                    >
                      Submitting...
                    </Text>
                  </>
                ) : (
                  <>
                    <Text
                      variant="button"
                      as="span"
                      className="text-sm sm:text-base font-semibold tracking-wider uppercase"
                    >
                      {content.modal.fields.submitButton}
                    </Text>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
