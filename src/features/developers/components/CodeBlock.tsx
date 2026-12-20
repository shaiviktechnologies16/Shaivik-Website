"use client";

import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="relative w-full rounded-2xl bg-[#070d1e] border border-slate-800/80 overflow-hidden shadow-2xl group">
      {/* Top Header */}
      <div className="flex items-center justify-between px-5 py-3 bg-[#0a1228] border-b border-slate-800/80">
        <div className="flex items-center space-x-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          <span className="ml-3 text-xs font-mono text-slate-400 uppercase tracking-wider">
            {language}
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

      {/* Code Area */}
      <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed text-cyan-100 bg-[#070d1e] whitespace-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

