"use client";

import React, { ElementType, ComponentPropsWithoutRef } from "react";

export type TextVariant =
  | "display"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "body"
  | "bodyLarge"
  | "bodySmall"
  | "label"
  | "eyebrow"
  | "caption"
  | "button"
  | "nav";

const defaultElementMap: Record<TextVariant, ElementType> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  body: "p",
  bodyLarge: "p",
  bodySmall: "p",
  label: "label",
  eyebrow: "span",
  caption: "span",
  button: "span",
  nav: "span",
};

const variantClasses: Record<TextVariant, string> = {
  display: "hero-heading-display font-bold uppercase tracking-[-0.02em] leading-[1.02]",
  h1: "text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-[1.1]",
  h2: "text-xl xs:text-2xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight leading-tight",
  h3: "text-lg sm:text-2xl lg:text-3xl font-semibold tracking-tight leading-snug",
  h4: "text-base sm:text-lg lg:text-xl font-semibold tracking-tight leading-snug",
  body: "text-sm sm:text-base font-normal leading-relaxed",
  bodyLarge: "text-base sm:text-lg lg:text-xl font-normal leading-relaxed",
  bodySmall: "text-xs sm:text-sm font-normal leading-normal",
  label: "text-xs sm:text-sm font-semibold tracking-wider uppercase",
  eyebrow: "text-xs sm:text-sm font-semibold tracking-widest uppercase",
  caption: "text-xs font-normal tracking-wide",
  button: "text-xs sm:text-sm font-semibold tracking-wider uppercase",
  nav: "text-xs sm:text-sm font-semibold tracking-widest uppercase",
};

export type TextProps<C extends ElementType = "p"> = {
  variant?: TextVariant;
  as?: C;
  className?: string;
  children?: React.ReactNode;
} & Omit<ComponentPropsWithoutRef<C>, "variant" | "as" | "className" | "children">;

export function Text<C extends ElementType = "p">({
  variant = "body",
  as,
  className = "",
  children,
  ...props
}: TextProps<C>) {
  const Component = as || defaultElementMap[variant] || "p";
  const combinedClasses = `${variantClasses[variant]} ${className}`.trim();

  return React.createElement(Component, { className: combinedClasses, ...props }, children);
}
