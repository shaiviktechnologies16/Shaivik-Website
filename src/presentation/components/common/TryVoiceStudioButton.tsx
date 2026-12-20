"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface TryVoiceStudioButtonProps {
  variant?: "full" | "compact" | "drawer";
  className?: string;
  onClick?: () => void;
}

export function TryVoiceStudioButton({
  variant = "full",
  className = "",
  onClick,
}: TryVoiceStudioButtonProps) {
  // Check if Voice Studio button is enabled via environment variable (true = show, false = hide)
  const isEnabled =
    process.env.NEXT_PUBLIC_ENABLE_VOICE_STUDIO === "true" ||
    process.env.NEXT_PUBLIC_SHOW_VOICE_STUDIO === "true" ||
    process.env.NEXT_PUBLIC_VOICE_STUDIO_ENABLED === "true";

  // If disabled in .env, do not render the button anywhere
  if (!isEnabled) {
    return null;
  }

  const pathname = usePathname();
  const isStudioPage = pathname === "/voice-studio";

  const targetHref = isStudioPage ? "/" : "/voice-studio";

  if (variant === "drawer") {
    return (
      <Link
        href={targetHref}
        onClick={onClick}
        className={`w-full min-h-[48px] px-6 py-3 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white shadow-lg shadow-blue-500/25 active:scale-[0.98] transition-all flex items-center justify-center space-x-2.5 group cursor-pointer touch-manipulation ${className}`}
        data-cursor="pointer"
      >
        {isStudioPage ? (
          <>
            <svg
              className="w-4 h-4 text-cyan-200 group-hover:-translate-x-0.5 transition-transform shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase whitespace-nowrap">
              Back to Home
            </span>
          </>
        ) : (
          <>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <svg
              className="w-4 h-4 text-cyan-200 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase whitespace-nowrap">
              Try Voice Studio
            </span>
            <svg
              className="w-3.5 h-3.5 text-cyan-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </>
        )}
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={targetHref}
        onClick={onClick}
        className={`px-2 py-1 min-[360px]:px-2.5 min-[360px]:py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white shadow-md shadow-blue-500/20 hover:shadow-blue-400/35 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 min-h-[28px] min-[360px]:min-h-[32px] sm:min-h-[36px] flex items-center space-x-1 min-[360px]:space-x-1.5 cursor-pointer whitespace-nowrap shrink-0 group ${className}`}
        data-cursor="pointer"
        title={isStudioPage ? "Back to Home" : "Open Shaivik AI Voice Studio"}
      >
        {isStudioPage ? (
          <>
            <svg
              className="w-3 h-3 text-cyan-200 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              Home
            </span>
          </>
        ) : (
          <>
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-400" />
            </span>
            <svg
              className="w-3 h-3 min-[360px]:w-3.5 min-[360px]:h-3.5 text-cyan-200 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
            <span className="text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
              <span className="hidden min-[380px]:inline">Voice </span>Studio
            </span>
          </>
        )}
      </Link>
    );
  }

  return (
    <Link
      href={targetHref}
      onClick={onClick}
      className={`px-5 py-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-400/40 hover:scale-[1.04] active:scale-[0.97] transition-all duration-200 min-h-[40px] flex items-center space-x-2 group cursor-pointer whitespace-nowrap border border-cyan-400/30 backdrop-blur-sm ${className}`}
      data-cursor="pointer"
      title={isStudioPage ? "Back to Home" : "Open Shaivik AI Voice Studio"}
    >
      {isStudioPage ? (
        <>
          <svg
            className="w-4 h-4 text-cyan-200 group-hover:-translate-x-0.5 transition-transform shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">
            Back to Home
          </span>
        </>
      ) : (
        <>
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
          </span>
          <svg
            className="w-4 h-4 text-cyan-200 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
            />
          </svg>
          <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">
            Try Voice Studio
          </span>
          <svg
            className="w-3.5 h-3.5 text-cyan-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </>
      )}
    </Link>
  );
}
