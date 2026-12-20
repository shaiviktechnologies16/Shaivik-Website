import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/core/config/site.config";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const visitorId = req.headers.get("x-visitor-id") || "anonymous-visitor";
    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const { text, speed } = body;
    const trimmedText = typeof text === "string" ? text.trim() : "";

    if (!trimmedText) {
      return NextResponse.json(
        { success: false, error: "Text is required to generate speech." },
        { status: 400 }
      );
    }

    if (trimmedText.length > 500) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "TEXT_TOO_LONG",
            message: `Text length exceeds maximum demo limit of 500 characters (received ${trimmedText.length}).`,
          },
        },
        { status: 400 }
      );
    }

    // Pre-validate reference audio size if present
    if (
      body.referenceAudioBase64 !== undefined &&
      body.referenceAudioBase64 !== null
    ) {
      if (typeof body.referenceAudioBase64 !== "string") {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: "VALIDATION_ERROR",
              message: "Reference audio must be a valid Base64 string.",
            },
          },
          { status: 400 }
        );
      }

      let rawBase64 = body.referenceAudioBase64.trim();
      if (rawBase64.startsWith("data:")) {
        const commaIndex = rawBase64.indexOf(",");
        if (commaIndex !== -1) {
          rawBase64 = rawBase64.slice(commaIndex + 1);
        }
      }
      const estimatedBytes = Math.floor((rawBase64.length * 3) / 4);
      if (estimatedBytes > 15 * 1024 * 1024) {
        return NextResponse.json(
          {
            success: false,
            error: {
              code: "PAYLOAD_TOO_LARGE",
              message:
                "Request entity too large. The reference audio upload exceeds the maximum allowed limit of 15 MB.",
            },
          },
          { status: 413 }
        );
      }
    }

    const targetUrl = `${SITE_CONFIG.tts.apiUrl}${SITE_CONFIG.tts.generateEndpoint}`;
    const hasRefAudio = typeof body.referenceAudioBase64 === "string" && body.referenceAudioBase64.trim().length > 0;
    const hasRefText = typeof body.referenceText === "string" && body.referenceText.trim().length > 0;

    console.log("[TTS Proxy] Forwarding request to backend:", {
      targetUrl,
      visitorId,
      textLength: trimmedText.length,
      hasReferenceAudio: hasRefAudio,
      referenceAudioEstimatedBytes: hasRefAudio ? Math.floor((body.referenceAudioBase64.length * 3) / 4) : 0,
      hasReferenceText: hasRefText,
    });

    let backendRes: Response;
    try {
      backendRes = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "audio/mpeg, application/json",
          "x-visitor-id": visitorId,
        },
        body: JSON.stringify({
          text: trimmedText,
          speed: typeof speed === "number" ? speed : 1.0,
          referenceAudioBase64:
            typeof body.referenceAudioBase64 === "string"
              ? body.referenceAudioBase64
              : undefined,
          referenceText:
            typeof body.referenceText === "string"
              ? body.referenceText
              : undefined,
        }),
      });

      console.log("[TTS Proxy] Received backend response:", {
        status: backendRes.status,
        contentType: backendRes.headers.get("content-type") || "",
        voiceSource: backendRes.headers.get("x-voice-source") || "unknown",
        dailyRemaining: backendRes.headers.get("x-daily-remaining") || "unknown",
      });
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "SERVICE_UNAVAILABLE",
            message:
              "Unable to connect to Shaivik AI speech synthesis service. Please try again shortly.",
          },
        },
        { status: 503 }
      );
    }

    const contentType = backendRes.headers.get("content-type") || "";

    if (!backendRes.ok) {
      let errorData: any = { error: "Synthesis request failed" };
      try {
        if (contentType.includes("application/json")) {
          errorData = await backendRes.json();
        } else {
          const txt = await backendRes.text();
          if (txt) errorData.error = txt;
        }
      } catch {
        // fallback
      }

      let responseError: { code: string; message: string };
      if (typeof errorData?.error === "object" && errorData.error !== null) {
        responseError = {
          code:
            errorData.error.code ||
            (backendRes.status === 413
              ? "PAYLOAD_TOO_LARGE"
              : backendRes.status === 429
              ? "PROVIDER_QUOTA_EXHAUSTED"
              : "TTS_ERROR"),
          message:
            errorData.error.message ||
            errorData.message ||
            "Speech generation failed.",
        };
      } else if (typeof errorData?.error === "string") {
        responseError = {
          code:
            backendRes.status === 413
              ? "PAYLOAD_TOO_LARGE"
              : backendRes.status === 429
              ? "PROVIDER_QUOTA_EXHAUSTED"
              : "TTS_ERROR",
          message: errorData.error,
        };
      } else if (typeof errorData?.message === "string") {
        responseError = {
          code:
            backendRes.status === 413
              ? "PAYLOAD_TOO_LARGE"
              : backendRes.status === 429
              ? "PROVIDER_QUOTA_EXHAUSTED"
              : "TTS_ERROR",
          message: errorData.message,
        };
      } else {
        responseError = {
          code:
            backendRes.status === 413
              ? "PAYLOAD_TOO_LARGE"
              : backendRes.status === 429
              ? "PROVIDER_QUOTA_EXHAUSTED"
              : "TTS_ERROR",
          message:
            backendRes.status === 429
              ? "Daily demo quota has been reached for today."
              : "Speech generation failed.",
        };
      }

      return NextResponse.json(
        {
          success: false,
          error: responseError,
        },
        { status: backendRes.status }
      );
    }

    // Return binary audio stream with exact headers
    const audioBuffer = await backendRes.arrayBuffer();

    return new Response(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": audioBuffer.byteLength.toString(),
        "Content-Disposition":
          backendRes.headers.get("content-disposition") ||
          `attachment; filename="shaivik-voice-${Date.now()}.mp3"`,
        "x-voice-source": backendRes.headers.get("x-voice-source") || (body.referenceAudioBase64 ? "uploaded" : "default"),
        "x-daily-remaining": backendRes.headers.get("x-daily-remaining") || "",
        "x-global-remaining": backendRes.headers.get("x-global-remaining") || "",
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    });
  } catch (err: unknown) {
    console.error("[TTS Generate Proxy Error]:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error during speech synthesis.",
      },
      { status: 500 }
    );
  }
}

