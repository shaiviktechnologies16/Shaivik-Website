export const SITE_CONFIG = {
  name: "Shaivik Technologies",
  domain: "shaiviktechnologies.in",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://shaiviktechnologies.in",
  description: "Shaivik Technologies official company website.",
  brand: {
    navy: "#050814",
    primaryBlue: "#0066ff",
    secondaryCyan: "#06b6d4",
    foreground: "#ffffff",
    muted: "#94a3b8",
  },
  ai: {
    chatWidgetUrl:
      process.env.NEXT_PUBLIC_AI_CHAT_WIDGET_URL ||
      "https://admin.shaiviktechnologies.in/ai-chat-widget.js?v=6",
    chatPublicKey:
      process.env.NEXT_PUBLIC_AI_CHAT_PUBLIC_KEY ||
      "agt_pk_a0f0cf7994af3999fc4f0a9a0bc8e4dd55cf5a13d8d3481f",
  },
  render: {
    healthUrl:
      process.env.NEXT_PUBLIC_RENDER_HEALTH_URL || "https://shaivik-ai.onrender.com/health",
  },
  evolution: {
    apiUrl:
      process.env.NEXT_PUBLIC_EVOLUTION_API_URL ||
      "https://evolution-api-2lcn.onrender.com/",
  },
  analytics: {
    scriptUrl:
      process.env.NEXT_PUBLIC_ANALYTICS_SCRIPT_URL ||
      "https://admin.shaiviktechnologies.in/analytics.js",
    projectId: process.env.NEXT_PUBLIC_ANALYTICS_PROJECT_ID || "shv_trk_f9dd72484d5628a271c4f306",
    apiUrl: process.env.NEXT_PUBLIC_ANALYTICS_API_URL || "https://shaivik-ai.onrender.com",
  },
  backend: {
    apiUrl:
      process.env.NEXT_PUBLIC_BACKEND_URL ||
      process.env.NEXT_PUBLIC_ANALYTICS_API_URL ||
      "https://shaivik-ai.onrender.com",
    projectRequestEndpoint: "/api/v1/public/project-requests",
  },
  tts: {
    apiUrl:
      process.env.TTS_BACKEND_URL ||
      process.env.NEXT_PUBLIC_TTS_BACKEND_URL ||
      process.env.NEXT_PUBLIC_BACKEND_URL ||
      "https://shaivik-ai.onrender.com",
    statusEndpoint: "/api/v1/public/tts/status",
    generateEndpoint: "/api/v1/public/tts/generate",
  },
  voiceStudio: {
    enabled: process.env.NEXT_PUBLIC_ENABLE_VOICE_STUDIO === "true",
    dailyLimit: Number(process.env.NEXT_PUBLIC_TTS_DAILY_LIMIT || 3),
  },
} as const;

export type SiteConfig = typeof SITE_CONFIG;
