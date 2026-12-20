"use client";

import { useEffect, useRef } from "react";
import { SITE_CONFIG } from "@/core/config/site.config";

const PING_INTERVAL_MS = 10 * 60 * 1000; // 10 minutes heartbeat while website is open

/**
 * RenderHealthPing
 *
 * Calls the Render health API (https://shaivik-ai.onrender.com/health)
 * when the website opens to activate/warm up the Render instance.
 * Completely independent of the AI chat widget script.
 */
export function RenderHealthPing() {
  const lastPingRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const healthUrl =
      process.env.NEXT_PUBLIC_RENDER_HEALTH_URL ||
      SITE_CONFIG.render.healthUrl ||
      "https://shaivik-ai.onrender.com/health";

    if (!healthUrl) return;

    const triggerHealthCheck = () => {
      const now = Date.now();
      if (now - lastPingRef.current < PING_INTERVAL_MS) return;
      lastPingRef.current = now;

      // Call same-origin /api/health to activate Render without browser CORS blocking
      fetch("/api/health", {
        method: "GET",
        cache: "no-store",
      })
        .then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const data = await res.json();
          console.log("[Render Health]", data);
          return data;
        })
        .catch((err) => {
          console.warn("[Render Health Failed]", err);
        });
    };

    // Call health check when website is opened
    triggerHealthCheck();

    // Re-ping if visitor switches back to the tab after it was in background
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        triggerHealthCheck();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Keep Render instance awake while the website remains open
    const intervalId = setInterval(triggerHealthCheck, PING_INTERVAL_MS);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearInterval(intervalId);
    };
  }, []);

  return null;
}

