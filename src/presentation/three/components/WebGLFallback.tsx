"use client";

interface WebGLFallbackProps {
  message?: string;
}

export function WebGLFallback({
  message = "Interactive 3D mode is unavailable. Standard view active.",
}: WebGLFallbackProps) {
  return (
    <div className="w-full h-full min-h-[300px] flex items-center justify-center p-6 bg-slate-950/40 rounded-lg border border-slate-800 text-center">
      <p className="text-sm text-slate-400 font-mono">{message}</p>
    </div>
  );
}
