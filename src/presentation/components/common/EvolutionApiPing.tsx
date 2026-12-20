"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/core/config/site.config";

/**
 * Configuration Constants
 */
const MAX_RETRIES = 2; // Initial attempt + 2 retries = 3 attempts maximum
const REQUEST_TIMEOUT_MS = 30_000; // 30 seconds sensible timeout per attempt for Render cold start
const RETRY_DELAY_MS = 3_000; // 3 seconds delay between retry attempts

/**
 * In-memory module-level state:
 * - Shared across any concurrent mounts within the same page load.
 * - Naturally resets on every full browser refresh / reload.
 * - Does NOT use localStorage, sessionStorage, cookies, or persistent cache.
 */
let inFlightPromise: Promise<boolean> | null = null;
let hasCompletedThisPageLoad = false;

interface EvolutionApiResponse {
  status?: number;
  message?: string;
  version?: string;
  clientName?: string;
  manager?: string;
  documentation?: string;
  whatsappWebVersion?: string;
}

/**
 * Validates that the response is successful and contains the expected Evolution API payload.
 */
function isValidEvolutionResponse(data: unknown): data is EvolutionApiResponse {
  if (!data || typeof data !== "object") return false;
  const payload = data as Record<string, unknown>;

  const hasStatus200 = payload.status === 200;
  const hasEvolutionMessage =
    typeof payload.message === "string" &&
    payload.message.toLowerCase().includes("evolution api");

  return Boolean(hasStatus200 || hasEvolutionMessage);
}

/**
 * Performs a single fetch request with an AbortController timeout.
 */
async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeoutMs);

  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
    });
    return res;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Runs the Evolution API availability check.
 * Handles Render cold starts, limited retries (max 2 retries), and graceful error reporting.
 */
export async function checkEvolutionApiAvailability(
  targetUrl: string = SITE_CONFIG.evolution.apiUrl
): Promise<boolean> {
  // If already verified on this page load, do not send repeated requests
  if (hasCompletedThisPageLoad && !inFlightPromise) {
    return true;
  }

  // If a check is already in-flight during this page load, share the same promise
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    console.log("Evolution API: checking availability");

    let attempt = 0;
    const maxAttempts = MAX_RETRIES + 1; // 3 attempts total

    while (attempt < maxAttempts) {
      attempt++;

      if (attempt > 1) {
        console.log(`Evolution API: retrying (attempt ${attempt} of ${maxAttempts})...`);
      }

      let response: Response | null = null;

      // 1. Send GET request to target URL
      try {
        response = await fetchWithTimeout(targetUrl, REQUEST_TIMEOUT_MS);
      } catch (err: unknown) {
        const error = err as Error;
        const isTimeout = error.name === "AbortError";
        const isNetworkOrCors =
          error instanceof TypeError ||
          error.message?.toLowerCase().includes("failed to fetch") ||
          error.message?.toLowerCase().includes("networkerror");

        if (isTimeout) {
          console.warn(
            `Evolution API: request timed out after ${REQUEST_TIMEOUT_MS / 1000}s (cold start in progress)`
          );
        } else if (isNetworkOrCors) {
          console.warn(
            "Evolution API: direct request encountered a network or CORS issue:",
            error.message
          );
          // Try same-origin proxy fallback if direct browser fetch is blocked by local network/CORS
          try {
            response = await fetchWithTimeout("/api/evolution-ping", REQUEST_TIMEOUT_MS);
          } catch (fallbackErr) {
            console.warn("Evolution API: fallback check also failed:", fallbackErr);
          }
        } else {
          console.warn("Evolution API: connection attempt failed:", error.message || error);
        }
      }

      // 2. Validate response if received
      if (response) {
        if (response.status === 200) {
          let data: unknown = null;
          try {
            data = await response.json();
          } catch {
            console.warn("Evolution API: response body was not valid JSON");
          }

          if (isValidEvolutionResponse(data)) {
            console.log("Evolution API: ready", data);
            hasCompletedThisPageLoad = true;
            return true;
          } else {
            console.warn("Evolution API: response body did not match expected Evolution API payload", data);
          }
        } else {
          console.warn(`Evolution API: received HTTP ${response.status} ${response.statusText}`);
        }
      }

      // If attempts remain, wait before next retry attempt
      if (attempt < maxAttempts) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS));
      }
    }

    console.warn("Evolution API: unavailable after retries");
    hasCompletedThisPageLoad = true;
    return false;
  })().finally(() => {
    inFlightPromise = null;
  });

  return inFlightPromise;
}

/**
 * EvolutionApiPing Component
 *
 * Integrates into the shared root layout.
 * Runs once on initial website load and subsequent browser refreshes.
 * Completely non-blocking with zero UI footprint.
 */
export function EvolutionApiPing() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const apiUrl =
      process.env.NEXT_PUBLIC_EVOLUTION_API_URL ||
      SITE_CONFIG.evolution?.apiUrl ||
      "https://evolution-api-2lcn.onrender.com/";

    checkEvolutionApiAvailability(apiUrl).catch(() => {
      // Fail safely to never disrupt visitors
    });
  }, []);

  return null;
}

