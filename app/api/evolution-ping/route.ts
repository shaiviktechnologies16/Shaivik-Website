import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/core/config/site.config";

export const dynamic = "force-dynamic";

/**
 * Evolution API Availability Ping Route (/api/evolution-ping)
 *
 * Proxies an availability check request to the Evolution API hosted on Render
 * (https://evolution-api-2lcn.onrender.com/) from the server side.
 * This triggers Render's cold start if asleep and acts as a safe fallback if
 * a visitor's browser encounters strict CORS or client-side network restrictions.
 */
export async function GET() {
  const targetUrl =
    process.env.NEXT_PUBLIC_EVOLUTION_API_URL ||
    SITE_CONFIG.evolution?.apiUrl ||
    "https://evolution-api-2lcn.onrender.com/";

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 35_000); // 35 seconds to allow Render cold start

  try {
    const res = await fetch(targetUrl, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const data = await res.json().catch(() => null);

    if (res.ok && data) {
      return NextResponse.json(data, {
        status: res.status,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }

    return NextResponse.json(
      data || {
        status: res.status,
        message: res.statusText || "Service unavailable",
      },
      {
        status: res.status || 503,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error: unknown) {
    clearTimeout(timeoutId);
    const err = error as Error;
    const isTimeout = err?.name === "AbortError";

    return NextResponse.json(
      {
        status: 504,
        error: isTimeout
          ? "Evolution API cold start timed out"
          : err?.message || "Connection to Evolution API failed",
      },
      {
        status: isTimeout ? 504 : 502,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}

