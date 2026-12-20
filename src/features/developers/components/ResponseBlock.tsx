"use client";

import { useState } from "react";

interface ResponseBlockProps {
  response: Record<string, unknown>;
  status: string;
}

export function ResponseBlock({ response, status }: ResponseBlockProps) {
  const [copied, setCopied] = useState(false);
  const formattedJson = JSON.stringify(response, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="space-y-3 pt-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-mono font-semibold text-slate-400 uppercase tracking-wider">
            {`{ } Sample HTTP Response`}
          </span>
          <span className="px-2.5 py-0.5 text-xs font-mono font-bold rounded-md bg-emerald-950/80 text-emerald-400 border border-emerald-800/80">
            {status}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="px-3 py-1 rounded-md bg-slate-900 border border-slate-700 hover:border-cyan-400/80 text-slate-300 hover:text-white text-xs font-mono transition-all duration-200 flex items-center space-x-1.5 cursor-pointer"
        >
          {copied ? (
            <span className="text-cyan-400 font-semibold">COPIED ✓</span>
          ) : (
            <>
              <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <span>COPY</span>
            </>
          )}
        </button>
      </div>

      <div className="relative w-full rounded-2xl bg-[#050a17] border border-slate-800/80 overflow-hidden shadow-xl">
        <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-emerald-300 whitespace-pre">
          <code>{formattedJson}</code>
        </pre>
      </div>
    </div>
  );
}

