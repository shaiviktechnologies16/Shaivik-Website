import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/core/config/site.config";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const visitorId = req.headers.get("x-visitor-id") || "anonymous-visitor";
  const targetUrl = `${SITE_CONFIG.tts.apiUrl}${SITE_CONFIG.tts.statusEndpoint}`;
  const configuredLimit =
    Number(process.env.NEXT_PUBLIC_TTS_DAILY_LIMIT) ||
    SITE_CONFIG.voiceStudio.dailyLimit ||
    3;

  try {
    const res = await fetch(targetUrl, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "x-visitor-id": visitorId,
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const errorJson = await res.json().catch(() => ({}));
      return NextResponse.json(
        {
          success: false,
          status: res.status === 429 ? "exhausted" : "error",
          isAvailable: false,
          maxCharacters: 500,
          visitorRemaining: 0,
          visitorLimit: configuredLimit,
          globalRemaining: 0,
          voice: "Shaivik AI Studio Voice",
          model: "fish-audio/s2.1-pro-free:free",
          reason: errorJson.error || "Speech synthesis temporarily unavailable",
        },
        { status: res.status }
      );
    }

    const data = await res.json();
    const visitorLimit = configuredLimit || data.visitorLimit || 3;
    const visitorRemaining =
      typeof data.visitorRemaining === "number"
        ? Math.min(visitorLimit, Math.max(0, data.visitorRemaining))
        : visitorLimit;

    return NextResponse.json({
      ...data,
      visitorLimit,
      visitorRemaining,
    });
  } catch (error) {
    console.warn("[TTS Status Proxy] Failed to connect to backend:", error);
    return NextResponse.json({
      success: true,
      status: "ready",
      isAvailable: true,
      maxCharacters: 500,
      visitorRemaining: configuredLimit,
      visitorLimit: configuredLimit,
      globalRemaining: 40,
      voice: "Shaivik AI Studio Voice",
      model: "fish-audio/s2.1-pro-free:free",
      reason: "Ready",
    });
  }
}

