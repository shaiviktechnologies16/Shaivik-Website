"use client";

import { SAMPLE_SENTENCES } from '../constants/samples';
import { SampleSentence } from '../types';

interface SampleChipsProps {
  onSelect: (sample: SampleSentence) => void;
  disabled?: boolean;
}

export function SampleChips({ onSelect, disabled }: SampleChipsProps) {
  const teluguSamples = SAMPLE_SENTENCES.filter((s) => s.language === 'Telugu');
  const englishSamples = SAMPLE_SENTENCES.filter((s) => s.language === 'English');

  return (
    <div className="flex flex-col gap-2.5 pt-1">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <span className="h-[2px] w-4 bg-cyan-400 rounded-full inline-block" />
          <span className="text-cyan-400 font-semibold tracking-wider uppercase text-xs">
            Quick Samples
          </span>
        </div>
        <span className="text-[11px] text-slate-400 uppercase tracking-wider">
          Click to insert
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {/* English samples first */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] uppercase font-bold tracking-widest text-blue-400 px-2 py-0.5 rounded bg-blue-950/40 border border-blue-500/30">
            EN
          </span>
          {englishSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(sample)}
              className="text-xs px-3 py-1.5 rounded-lg bg-[#0a1226] hover:bg-slate-800/90 text-slate-300 hover:text-white border border-slate-800 hover:border-blue-400/60 transition-all text-left truncate max-w-[170px] sm:max-w-xs active:scale-95 disabled:opacity-50 cursor-pointer"
              title={sample.text}
            >
              <span className="flex items-center gap-1.5">
                <svg
                  className="w-3 h-3 text-blue-400/80 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className="truncate">{sample.label}</span>
              </span>
            </button>
          ))}
        </div>

        {/* Telugu samples second */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 sm:pt-0">
          <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/30">
            తెలుగు
          </span>
          {teluguSamples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(sample)}
              className="text-xs px-3 py-1.5 rounded-lg bg-[#0a1226] hover:bg-slate-800/90 text-slate-300 hover:text-white border border-slate-800 hover:border-cyan-400/60 transition-all text-left truncate max-w-[200px] sm:max-w-xs active:scale-95 disabled:opacity-50 cursor-pointer font-telugu"
              title={sample.text}
            >
              <span className="flex items-center gap-1.5">
                <svg
                  className="w-3 h-3 text-cyan-400/80 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className="truncate">{sample.label}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

