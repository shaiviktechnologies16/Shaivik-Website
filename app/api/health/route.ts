import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/core/config/site.config";

export const dynamic = "force-dynamic";

/**
 * Health API Proxy Route (/api/health)
 *
 * Proxies the health check request to the Render backend service
 * (https://shaivik-ai.onrender.com/health) from the server side.
 * This activates the Render instance and returns {"success": true, "status": "healthy"}
 * cleanly without browser CORS restrictions or opaque response masking.
 */
export async function GET() {
  const targetUrl =
    process.env.NEXT_PUBLIC_RENDER_HEALTH_URL ||
    SITE_CONFIG.render.healthUrl ||
    "https://shaivik-ai.onrender.com/health";

  try {
    const res = await fetch(targetUrl, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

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
      {
        success: false,
        status: "unhealthy",
        statusCode: res.status,
      },
      {
        status: res.status || 500,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        status: "unhealthy",
        error: error instanceof Error ? error.message : "Connection failed",
      },
      {
        status: 502,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}

