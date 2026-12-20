"use client";

import { useState, useRef, useEffect, useCallback } from 'react';

interface AudioPlayerProps {
  audioUrl: string;
  filename: string;
  sizeBytes?: number;
  voiceType?: 'cloned' | 'default';
  referenceSource?: string;
  onEnded?: () => void;
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function AudioPlayer({
  audioUrl,
  filename,
  sizeBytes,
  voiceType,
  referenceSource,
  onEnded,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setIsReady(false);
  }, [audioUrl]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        console.warn('Playback error:', err);
      });
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 0);
      setIsReady(true);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (onEnded) onEnded();
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const targetTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleRestart = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    setCurrentTime(0);
    audioRef.current.play().catch(() => {});
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;
      if (e.code === 'Space' && audioUrl) {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [audioUrl, togglePlay]);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const fileSizeKb = sizeBytes ? Math.round(sizeBytes / 1024) : null;

  return (
    <div className="w-full bg-[#0a1226] border border-slate-800 rounded-2xl p-5 shadow-2xl relative overflow-hidden group">
      {/* Background Soft Atmospheric Glow matching Shaivik Hero */}
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-tr from-blue-600/10 via-cyan-500/8 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Hidden native audio element */}
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleAudioEnded}
      />

      <div className="relative z-10 flex flex-col gap-4">
        {/* Top bar: Title & Download */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                voiceType === 'cloned'
                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
                  : 'bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]'
              } animate-pulse`}
            />
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-white">
                  Generated Audio
                </p>
                {voiceType === 'cloned' ? (
                  <span
                    title={referenceSource === 'uploaded' ? 'Cloned from uploaded reference audio' : 'Custom voice cloning'}
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300"
                  >
                    Cloned Voice
                  </span>
                ) : (
                  <span
                    title="Default Shaivik AI studio voice"
                    className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300"
                  >
                    Studio Voice
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 font-sans truncate max-w-[200px] sm:max-w-xs">
                {filename} {fileSizeKb ? `• ${fileSizeKb} KB` : ''}
              </p>
            </div>
          </div>

          {/* Download button styled like Shaivik website CTA */}
          <a
            href={audioUrl}
            download={filename}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/40 bg-cyan-950/30 hover:bg-cyan-500/20 text-cyan-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md shadow-cyan-500/10 active:scale-95 cursor-pointer"
            title="Download MP3"
          >
            <svg
              className="w-3.5 h-3.5 text-cyan-400 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            <span>Download MP3</span>
          </a>
        </div>

        {/* Middle: Controls & Waveform Scrubber */}
        <div className="flex items-center gap-3 sm:gap-4 pt-1">
          {/* Play / Pause Button with Shaivik gradient */}
          <button
            onClick={togglePlay}
            disabled={!isReady && duration === 0}
            className="w-12 h-12 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:from-[#2563eb] hover:to-[#7c3aed] text-white flex items-center justify-center shadow-lg shadow-blue-500/25 active:scale-95 hover:scale-105 transition-all flex-shrink-0 disabled:opacity-50 cursor-pointer"
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Restart Button */}
          <button
            onClick={handleRestart}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors flex-shrink-0 cursor-pointer"
            title="Replay from start"
            aria-label="Replay"
          >
            <svg
              className="w-4 h-4 text-current"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>

          {/* Scrubber & Visual Waveform Track */}
          <div className="flex-1 flex flex-col gap-1.5">
            <div className="relative flex items-center">
              <input
                type="range"
                min="0"
                max={duration || 1}
                step="0.01"
                value={currentTime}
                onChange={handleSeek}
                className="audio-scrubber w-full h-2 z-20"
                aria-label="Audio progress slider"
              />
              {/* Cyan gradient fill */}
              <div
                className="absolute left-0 top-[calc(50%-3px)] h-[6px] bg-gradient-to-r from-[#0066ff] via-cyan-400 to-[#38bdf8] rounded-l-full pointer-events-none z-10"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Time Indicators */}
            <div className="flex items-center justify-between text-[11px] font-sans text-slate-400 px-0.5">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Mute Button */}
          <button
            onClick={toggleMute}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors flex-shrink-0 cursor-pointer"
            title={isMuted ? 'Unmute' : 'Mute'}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? (
              <svg className="w-4 h-4 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-current" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
            )}
          </button>
        </div>

        {/* Animated Equalizer in Cyan */}
        <div className="flex items-center justify-center gap-1.5 h-4 pt-1">
          {[12, 20, 8, 24, 16, 28, 14, 22, 10, 18, 26, 12].map((height, idx) => (
            <span
              key={idx}
              className={`w-1 rounded-full transition-all duration-300 ${
                isPlaying
                  ? 'bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.6)] animate-pulse'
                  : 'bg-slate-800'
              }`}
              style={{
                height: isPlaying ? `${Math.max(4, height * (idx % 2 === 0 ? 0.8 : 1.1))}px` : '4px',
                animationDelay: `${idx * 0.08}s`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

