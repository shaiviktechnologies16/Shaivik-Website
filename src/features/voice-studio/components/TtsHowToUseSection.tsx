"use client";

interface TtsHowToUseSectionProps {
  onSelectPrompt: (text: string) => void;
}

export function TtsHowToUseSection({ onSelectPrompt }: TtsHowToUseSectionProps) {
  const steps = [
    {
      step: "01",
      title: "Enter or Choose Your Script",
      description:
        "Type or paste any English or Telugu text up to 500 characters. Use punctuation like commas and periods to naturally control pauses and speech cadence.",
      icon: (
        <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
          />
        </svg>
      ),
    },
    {
      step: "02",
      title: "Set Speed or Clone a Voice",
      description:
        "Select your preferred speaking pace (0.8x, 1.0x, or 1.2x). Optionally click Upload Voice to provide a 5–30s clear audio recording to replicate any vocal identity.",
      icon: (
        <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
          />
        </svg>
      ),
    },
    {
      step: "03",
      title: "Generate, Preview & Download",
      description:
        "Click Generate Voice to synthesize instant neural speech. Listen directly through the built-in waveform player or download the production-ready MP3 file.",
      icon: (
        <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
          />
        </svg>
      ),
    },
  ];

  const examples = [
    {
      id: "ex-saas",
      category: "Product & SaaS Explainer",
      badgeColor: "text-cyan-400 bg-cyan-950/40 border-cyan-500/30",
      title: "Modern Tech Platform Introduction",
      script:
        "Welcome to Shaivik Technologies. We architect scalable mobile apps, high-performance web applications, and autonomous AI systems built for modern enterprises.",
      tip: "Ideal for video walk-throughs, hero section voiceovers, and startup pitches.",
    },
    {
      id: "ex-ivr",
      category: "Customer Support & IVR",
      badgeColor: "text-blue-400 bg-blue-950/40 border-blue-500/30",
      title: "Enterprise Telephony & Call Center",
      script:
        "Thank you for contacting Shaivik Support. All our customer specialists are currently assisting other clients. Please hold the line or leave your project inquiry after the tone.",
      tip: "Optimized for telephone PBX systems, automated attendants, and voicemail greetings.",
    },
    {
      id: "ex-social",
      category: "Social Media Ads & Reels",
      badgeColor: "text-purple-400 bg-purple-950/40 border-purple-500/30",
      title: "Engaging Commercial Hook",
      script:
        "Ready to scale your business with intelligent technology? Build faster and smarter with cutting-edge AI. Visit shaiviktechnologies.in today and launch your next big idea!",
      tip: "High-energy cadence tailored for Instagram Reels, YouTube Shorts, and TikTok ads.",
    },
    {
      id: "ex-te-biz",
      category: "తెలుగు వ్యాపార ప్రకటన (Telugu Business)",
      badgeColor: "text-emerald-400 bg-emerald-950/40 border-emerald-500/30",
      title: "వ్యాపార వృద్ధి & డిజిటల్ సొల్యూషన్స్",
      script:
        "నమస్కారం! మీ వ్యాపారాన్ని తదుపరి స్థాయికి తీసుకెళ్లడానికి అత్యాధునిక ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ మరియు మొబైల్ యాప్స్ పరిష్కారాలను శైవిక్ టెక్నాలజీస్ అందిస్తోంది.",
      tip: "స్థానిక మార్కెటింగ్, ప్రచారాలు మరియు డిజిటల్ ఆడియో ప్రకటనలకు అనుకూలం.",
    },
  ];

  return (
    <div className="w-full flex flex-col gap-10 pt-4">
      {/* 3-Step Guide Header */}
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="flex items-center space-x-2">
          <span className="h-[2px] w-6 bg-cyan-400 rounded-full inline-block" />
          <span className="text-cyan-400 font-semibold tracking-widest uppercase text-xs">
            Simple 3-Step Workflow
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
          How to Use Shaivik AI Voice Studio
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
          Create studio-grade voiceovers in seconds with zero audio engineering expertise required.
        </p>
      </div>

      {/* Steps Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((s) => (
          <div
            key={s.step}
            className="p-5 rounded-2xl bg-[#0a1226] border border-slate-800/90 relative flex flex-col gap-3 group hover:border-cyan-500/40 transition-all shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#050814] border border-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                {s.icon}
              </div>
              <span className="text-xs font-mono font-bold text-slate-500 tracking-wider">
                STEP {s.step}
              </span>
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white pt-1">
              {s.title}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">{s.description}</p>
          </div>
        ))}
      </div>

      {/* Real-World Examples & Prompts */}
      <div className="flex flex-col gap-5 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-800/80 pb-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="h-[2px] w-4 bg-cyan-400 rounded-full inline-block" />
              <span className="text-cyan-400 font-semibold tracking-wider uppercase text-xs">
                Real-World Prompts
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white mt-1">
              Popular Examples & Use Cases
            </h3>
          </div>
          <p className="text-[11px] text-slate-400 uppercase tracking-wider">
            Click any prompt below to test immediately
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {examples.map((ex) => (
            <div
              key={ex.id}
              className="p-5 rounded-2xl bg-[#0a1226] border border-slate-800 flex flex-col justify-between gap-4 hover:border-slate-700 transition-all group"
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${ex.badgeColor}`}
                  >
                    {ex.category}
                  </span>
                  <span className="text-[11px] text-slate-500 font-sans">
                    {ex.script.length} chars
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  {ex.title}
                </h4>
                <div className="p-3 rounded-xl bg-[#050814] border border-slate-800/80 text-xs text-slate-300 leading-relaxed font-sans italic group-hover:text-white transition-colors">
                  &ldquo;{ex.script}&rdquo;
                </div>
                <p className="text-[10px] text-slate-500">{ex.tip}</p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPrompt(ex.script)}
                className="w-full py-2 px-4 rounded-xl bg-[#050814] hover:bg-slate-800/80 border border-slate-800 hover:border-cyan-400/60 text-slate-300 hover:text-cyan-300 text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer group-hover:shadow-md"
              >
                <span>Try This Example</span>
                <svg
                  className="w-3.5 h-3.5 text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Pro Tips Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/20 via-[#0a1226] to-cyan-950/20 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Pro Tip for Best Voice Cloning
            </p>
            <p className="text-[11px] text-slate-400">
              For best timbre replication, upload 10–20 seconds of clear speech with no background music and enter the reference transcript.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

