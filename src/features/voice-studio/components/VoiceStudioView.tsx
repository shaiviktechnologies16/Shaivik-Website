"use client";

import { useState, useEffect, useRef } from "react";
import { StudioStatus, SampleSentence, PlaybackSpeed, GenerateSpeechResult } from "../types";
import { DEFAULT_EXAMPLE_TEXT } from "../constants/samples";
import { fetchStudioStatus, generateSpeech, revokeAudioUrl } from "../services/ttsApi";
import { SampleChips } from "./SampleChips";
import { AudioPlayer } from "./AudioPlayer";
import { TtsHowToUseSection } from "./TtsHowToUseSection";

const MAX_CHARACTERS = 500;

export function VoiceStudioView() {
  const [text, setText] = useState<string>(DEFAULT_EXAMPLE_TEXT);
  const [speed, setSpeed] = useState<PlaybackSpeed>(1.0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [currentAudio, setCurrentAudio] = useState<GenerateSpeechResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<StudioStatus | null>(null);

  // Custom Voice Cloner State
  const [customAudioFile, setCustomAudioFile] = useState<File | null>(null);
  const [customAudioDuration, setCustomAudioDuration] = useState<number | null>(null);
  const [customAudioBase64, setCustomAudioBase64] = useState<string | null>(null);
  const [customAudioPreviewUrl, setCustomAudioPreviewUrl] = useState<string | null>(null);
  const [customAudioTranscript, setCustomAudioTranscript] = useState<string>("");
  const [isClonerOpen, setIsClonerOpen] = useState<boolean>(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const generationInFlightRef = useRef(false);
  const lastAudioUrlRef = useRef<string | null>(null);

  const loadStatus = async () => {
    try {
      const studioStatus = await fetchStudioStatus();
      setStatus(studioStatus);
    } catch {
      // Handled in ttsApi
    }
  };

  useEffect(() => {
    loadStatus();

    return () => {
      if (lastAudioUrlRef.current) {
        revokeAudioUrl(lastAudioUrlRef.current);
      }
      if (customAudioPreviewUrl) {
        URL.revokeObjectURL(customAudioPreviewUrl);
      }
    };
  }, [customAudioPreviewUrl]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (val.length <= MAX_CHARACTERS) {
      setText(val);
      if (error) setError(null);
    }
  };

  const handleSampleSelect = (sample: SampleSentence) => {
    setText(sample.text);
    if (error) setError(null);
  };

  const handleSelectExamplePrompt = (promptText: string) => {
    setText(promptText);
    if (error) setError(null);
    if (textareaRef.current) {
      textareaRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      textareaRef.current.focus();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);

    // Max 10MB
    if (file.size > 10 * 1024 * 1024) {
      setUploadError("Audio file exceeds maximum size limit of 10 MB.");
      return;
    }

    if (!file.name.match(/\.(mp3|wav|m4a|ogg|webm|flac)$/i)) {
      setUploadError("Please upload a valid audio file (.mp3, .wav, .m4a, or .ogg).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setCustomAudioFile(file);
      setCustomAudioBase64(base64);
      if (customAudioPreviewUrl) URL.revokeObjectURL(customAudioPreviewUrl);
      const url = URL.createObjectURL(file);
      setCustomAudioPreviewUrl(url);

      // Probe audio duration
      try {
        const audioProbe = new Audio();
        audioProbe.src = url;
        audioProbe.onloadedmetadata = () => {
          if (!isNaN(audioProbe.duration) && audioProbe.duration > 0) {
            setCustomAudioDuration(audioProbe.duration);
          }
        };
      } catch {
        // Ignore duration probe failure
      }
    };
    reader.onerror = () => {
      setUploadError("Failed to read the audio file.");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveCustomAudio = () => {
    if (customAudioPreviewUrl) {
      URL.revokeObjectURL(customAudioPreviewUrl);
    }
    setCustomAudioFile(null);
    setCustomAudioDuration(null);
    setCustomAudioBase64(null);
    setCustomAudioPreviewUrl(null);
    setCustomAudioTranscript("");
    setUploadError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleGenerate = async () => {
    if (generationInFlightRef.current || isQuotaExhausted) return;

    const trimmed = text.trim();
    if (!trimmed) {
      setError("Please enter some text before generating audio.");
      return;
    }

    if (trimmed.length > MAX_CHARACTERS) {
      setError(`Text length exceeds the ${MAX_CHARACTERS} character limit.`);
      return;
    }

    setError(null);
    generationInFlightRef.current = true;
    setIsGenerating(true);

    try {
      const result = await generateSpeech(trimmed, speed, {
        referenceAudioBase64: customAudioBase64 || undefined,
        referenceText: customAudioTranscript.trim() || undefined,
      });

      if (lastAudioUrlRef.current) {
        revokeAudioUrl(lastAudioUrlRef.current);
      }

      lastAudioUrlRef.current = result.audioUrl;
      setCurrentAudio(result);

      if (customAudioFile && result.voiceType === "default") {
        setError(
          "Notice: Speech was synthesized using the default studio voice because custom voice conditioning was not applied. Ensure your audio is a clear voice recording (WAV or MP3) with matching transcript."
        );
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Speech generation failed.";
      setError(message);
    } finally {
      await loadStatus();
      generationInFlightRef.current = false;
      setIsGenerating(false);
    }
  };

  const configuredLimit = Number(process.env.NEXT_PUBLIC_TTS_DAILY_LIMIT || 3);
  const visitorLimit = status?.visitorLimit ?? configuredLimit;
  const visitorRemaining = status?.visitorRemaining ?? visitorLimit;

  const visitorUsed = Math.max(0, Math.min(visitorLimit, visitorLimit - visitorRemaining));
  const remainingChars = MAX_CHARACTERS - text.length;
  const isOverLimit = remainingChars < 0;
  const isQuotaExhausted = Boolean(
    status?.status === "exhausted" || (status && visitorRemaining <= 0)
  );
  const isGenerateDisabled = isGenerating || !text.trim() || isOverLimit || isQuotaExhausted;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-8 px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Exact Shaivik Technologies Eyebrow & Hero Heading */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="flex items-center space-x-2">
          <span className="h-[2px] w-6 bg-cyan-400 rounded-full inline-block" />
          <span className="text-cyan-400 font-semibold tracking-widest uppercase text-xs sm:text-sm">
            Neural Voice Engine
          </span>
        </div>

        <h1 className="text-2xl sm:text-5xl lg:text-4xl font-bold uppercase tracking-tight leading-[1.08] text-white">
          Give your words a{" "}
          <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-500 bg-clip-text text-transparent">
            voice.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          High-fidelity English & Telugu speech synthesis with custom voice cloning support.
        </p>
      </div>

      {/* Main Studio Card */}
      <div className="w-full bg-[#0a1226] border border-slate-800 rounded-3xl p-5 sm:p-8 shadow-2xl relative">
        {/* Soft atmospheric glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-gradient-to-tr from-blue-600/10 via-cyan-500/8 to-transparent blur-[120px] pointer-events-none rounded-full" />

        <div className="relative z-10 flex flex-col gap-6">
          {/* Top Bar: Model Label & Speed Options */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800/80">
            {/* Authentic Voice Label / Active Clone Badge */}
            <div className="flex items-center gap-2.5">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  customAudioFile
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                    : "bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"
                }`}
              />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">
                {customAudioFile ? "Custom Cloned Voice Active" : "Shaivik AI Studio Voice"}
              </span>
              <span className="text-[11px] text-slate-400 hidden sm:inline uppercase tracking-wider">
                {customAudioFile ? `(${customAudioFile.name})` : "(Multilingual English / Telugu)"}
              </span>
            </div>

            {/* Right Controls: Quota Badge & Speed Options */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Daily Quota Counter (e.g. 3/3) */}
              <div
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold uppercase tracking-wider transition-all ${
                  isQuotaExhausted || visitorRemaining === 0
                    ? "bg-rose-950/40 border-rose-500/30 text-rose-300"
                    : "bg-cyan-950/40 border-cyan-500/30 text-cyan-300"
                }`}
                title={`${visitorUsed} of ${visitorLimit} speech generations used today`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isQuotaExhausted || visitorRemaining === 0
                      ? "bg-rose-400"
                      : "bg-cyan-400 animate-pulse"
                  }`}
                />
                <span>
                  Daily Quota: {visitorUsed}/{visitorLimit} used
                </span>
              </div>

              {/* Speed Options */}
              <div className="flex items-center gap-2">
                <svg
                  className="w-3.5 h-3.5 text-slate-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                  Speed:
                </span>
                {([0.8, 1.0, 1.2] as PlaybackSpeed[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    disabled={isGenerating}
                    className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      speed === s
                        ? "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] text-white shadow-md shadow-blue-500/20"
                        : "bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800"
                    }`}
                  >
                    {s.toFixed(1)}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Voice Cloner Upload Section */}
          <div className="border border-slate-800 rounded-2xl bg-[#050814]/70 p-4 transition-all">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center shrink-0">
                  <svg
                    className="w-3.5 h-3.5 text-cyan-400"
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
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Voice Cloner
                    </span>
                    {customAudioFile ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                        Custom Voice Loaded
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-wider text-slate-400">
                        (Upload MP3 / WAV to clone any voice)
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsClonerOpen(!isClonerOpen)}
                className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full border border-slate-700/80 bg-[#0a1226] hover:border-cyan-400 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                {isClonerOpen ? "Close" : customAudioFile ? "Change Audio" : "Upload Voice"}
              </button>
            </div>

            {/* Expandable Cloner Dropzone */}
            {isClonerOpen && (
              <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/mp3,audio/wav,audio/m4a,audio/ogg,.mp3,.wav,.m4a,.ogg"
                  onChange={handleFileChange}
                  className="hidden"
                  id="voice-clone-input"
                />

                {!customAudioFile ? (
                  <label
                    htmlFor="voice-clone-input"
                    className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-700/80 hover:border-cyan-400/60 rounded-xl bg-[#0a1226]/50 hover:bg-[#0a1226] transition-all cursor-pointer text-center group"
                  >
                    <svg
                      className="w-8 h-8 text-cyan-400 mb-2 group-hover:scale-110 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Click to upload reference voice audio
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Supports MP3 or WAV (5–30 seconds of clear speech recommended, max 10MB)
                    </p>
                  </label>
                ) : (
                  <div className="flex flex-col gap-3 p-4 rounded-xl bg-[#0a1226] border border-slate-800">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 truncate">
                        <svg
                          className="w-4 h-4 text-emerald-400 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-xs font-semibold text-white truncate">
                          {customAudioFile.name}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          ({(customAudioFile.size / 1024).toFixed(0)} KB
                          {customAudioDuration ? ` • ${customAudioDuration.toFixed(1)}s` : ""})
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleRemoveCustomAudio}
                        className="text-xs font-semibold text-rose-400 hover:text-rose-300 uppercase tracking-wider cursor-pointer"
                      >
                        Remove Voice
                      </button>
                    </div>

                    {customAudioPreviewUrl && (
                      <audio controls src={customAudioPreviewUrl} className="w-full h-8 mt-1" />
                    )}

                    {/* Reference Transcript for Higher Voice Match */}
                    <div className="pt-2 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-slate-300 uppercase tracking-wider">
                          Reference Audio Transcript (Recommended for accurate timbre)
                        </span>
                        <span className="text-slate-500 font-mono text-[10px]">
                          Phoneme alignment
                        </span>
                      </div>
                      <input
                        type="text"
                        value={customAudioTranscript}
                        onChange={(e) => setCustomAudioTranscript(e.target.value)}
                        placeholder="What is spoken in your audio? (e.g. 'Hello, my name is Alex...')"
                        className="w-full bg-[#050814] border border-slate-800 focus:border-cyan-400 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none transition-all"
                      />
                      <p className="text-[10px] text-slate-400 leading-normal">
                        Providing the exact spoken words enables neural phoneme-to-acoustic
                        alignment, ensuring the synthesized voice matches the uploaded
                        speaker&apos;s natural timbre.
                      </p>
                    </div>
                  </div>
                )}

                {uploadError && <p className="text-xs text-rose-400 font-medium">{uploadError}</p>}
              </div>
            )}
          </div>

          {/* Text Input Area */}
          <div className="flex flex-col gap-3">
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={text}
                onChange={handleTextChange}
                disabled={isGenerating}
                placeholder="Enter English or Telugu text to generate natural speech..."
                rows={4}
                className="w-full bg-[#050814] border border-slate-800 focus:border-cyan-400 rounded-2xl p-4 sm:p-5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 transition-all text-sm sm:text-base resize-none leading-relaxed font-sans"
              />

              {/* Character Counter */}
              <div className="absolute right-3.5 bottom-3.5 flex items-center gap-2">
                <span
                  className={`text-xs font-sans px-2.5 py-1 rounded-md border ${
                    isOverLimit
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                      : remainingChars <= 50
                        ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                        : "bg-[#0a1226] text-slate-400 border-slate-800"
                  }`}
                >
                  {text.length} / {MAX_CHARACTERS}
                </span>
              </div>
            </div>

            {/* Quick Sample Chips */}
            <SampleChips onSelect={handleSampleSelect} disabled={isGenerating} />
          </div>

          {/* Action Row: Note & Primary CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-400 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <div className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-cyan-400 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Public demo capped at 500 characters.</span>
              </div>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="text-cyan-300/90 font-medium">
                Daily Limit: {visitorUsed}/{visitorLimit} used today
              </span>
            </div>

            {/* Exact Shaivik Primary CTA Button Style */}
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className={`px-7 py-3 rounded-full font-semibold uppercase tracking-wider text-xs sm:text-sm min-h-[44px] flex items-center justify-center space-x-2 transition-all duration-200 cursor-pointer ${
                isGenerateDisabled
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800"
                  : "bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98]"
              }`}
            >
              {isGenerating ? (
                <>
                  <svg className="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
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
                  <span>Synthesizing Voice...</span>
                </>
              ) : (
                <>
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
                  <span>{customAudioFile ? "Generate Cloned Voice" : "Generate Voice"}</span>
                </>
              )}
            </button>
          </div>

          {/* Loading Indicator Wave */}
          {isGenerating && (
            <div className="p-4 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-center gap-3 animate-pulse">
              <div className="flex items-center gap-1.5 h-6">
                {[4, 12, 20, 28, 16, 8, 22, 14, 26, 10, 18, 6].map((h, i) => (
                  <span
                    key={i}
                    className="w-1 bg-cyan-400 rounded-full animate-soundwave shadow-[0_0_6px_rgba(6,182,212,0.8)]"
                    style={{
                      height: `${h}px`,
                      animationDelay: `${(i * 0.1).toFixed(2)}s`,
                    }}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {customAudioFile
                  ? "Cloning your custom voice and generating speech audio..."
                  : "Neural voice model is generating your audio waveform..."}
              </span>
            </div>
          )}

          {/* Quota Exhausted Alert */}
          {isQuotaExhausted && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-300">
              <svg
                className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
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
              <div className="flex-1 space-y-1">
                <p className="font-bold uppercase tracking-wider text-amber-200">
                  Daily Demo Quota Reached
                </p>
                <p className="leading-relaxed">
                  {status?.reason ||
                    "The public demo quota has been reached for today. Please try again tomorrow or contact Shaivik Technologies for high-volume enterprise access."}
                </p>
              </div>
            </div>
          )}

          {/* Error Message Alert */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-xs text-rose-300">
              <svg
                className="w-4 h-4 text-rose-400 shrink-0 mt-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <div className="flex-1 space-y-1">
                <p className="font-bold uppercase tracking-wider text-rose-200">Synthesis Failed</p>
                <p className="leading-relaxed">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="text-rose-400 hover:text-rose-200 p-1 rounded cursor-pointer"
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          )}

          {/* Success Audio Player */}
          {currentAudio && (
            <div className="pt-2">
              <AudioPlayer
                audioUrl={currentAudio.audioUrl}
                filename={currentAudio.filename}
                sizeBytes={currentAudio.sizeBytes}
                voiceType={currentAudio.voiceType}
                referenceSource={currentAudio.referenceSource}
              />
            </div>
          )}
        </div>
      </div>

      {/* Interactive 3-Step Guide & Real-World Use Case Examples */}
      <TtsHowToUseSection onSelectPrompt={handleSelectExamplePrompt} />

      {/* Feature Highlights matching Shaivik Technologies card layout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-[#0a1226] border border-slate-800 flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center shrink-0">
            <svg
              className="w-4 h-4 text-cyan-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
              />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Instant Voice Cloning
            </p>
            <p className="text-[11px] text-slate-400">Upload 5s MP3/WAV reference</p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#0a1226] border border-slate-800 flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-blue-950/40 border border-blue-500/20 flex items-center justify-center shrink-0">
            <svg
              className="w-4 h-4 text-blue-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Telugu & English
            </p>
            <p className="text-[11px] text-slate-400">Native accent conditioning</p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-[#0a1226] border border-slate-800 flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-cyan-950/40 border border-cyan-500/20 flex items-center justify-center shrink-0">
            <svg
              className="w-4 h-4 text-cyan-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Zero Latency Buffer
            </p>
            <p className="text-[11px] text-slate-400">Direct streaming byte pipeline</p>
          </div>
        </div>
      </div>
    </div>
  );
}
