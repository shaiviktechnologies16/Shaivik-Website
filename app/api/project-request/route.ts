import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/core/config/site.config";

export const dynamic = "force-dynamic";

/**
 * Project Request API Route (/api/project-request)
 *
 * Receives project request submissions from the website form, validates fields,
 * and proxies to the Shaivik AI backend (/api/v1/public/project-requests).
 *
 * The backend saves the request to the database, makes it appear in the Workspace
 * Projects section, and dispatches a WhatsApp notification via Evolution API.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request payload.",
        },
        { status: 400 }
      );
    }

    const { fullName, mobile, email, company, projectType, requirements } =
      body;

    const trimmedName = typeof fullName === "string" ? fullName.trim() : "";
    const trimmedMobile = typeof mobile === "string" ? mobile.trim() : "";
    const trimmedRequirements =
      typeof requirements === "string" ? requirements.trim() : "";

    if (!trimmedName) {
      return NextResponse.json(
        {
          success: false,
          error: "Full name is required.",
        },
        { status: 400 }
      );
    }

    if (!trimmedMobile) {
      return NextResponse.json(
        {
          success: false,
          error: "Mobile number is required.",
        },
        { status: 400 }
      );
    }

    if (!trimmedRequirements) {
      return NextResponse.json(
        {
          success: false,
          error: "Project requirements are required.",
        },
        { status: 400 }
      );
    }

    const rawBackendUrl =
      process.env.CMS_API_URL ||
      process.env.NEXT_PUBLIC_CMS_API_URL ||
      process.env.NEXT_PUBLIC_BACKEND_URL ||
      SITE_CONFIG.backend?.apiUrl ||
      "https://shaivik-ai.onrender.com";
    const backendBaseUrl = rawBackendUrl
      .trim()
      .replace(/\/+$/, "")
      .replace(/\/(api\/v1|api)$/i, "");

    const targetUrl = `${backendBaseUrl}/api/v1/public/project-requests`;

    const payload = {
      fullName: trimmedName,
      mobile: trimmedMobile,
      email: typeof email === "string" && email.trim() ? email.trim() : null,
      company:
        typeof company === "string" && company.trim() ? company.trim() : null,
      projectType:
        typeof projectType === "string" && projectType.trim()
          ? projectType.trim()
          : null,
      requirements: trimmedRequirements,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout for cold start if needed

    try {
      const response = await fetch(targetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
        cache: "no-store",
      });

      clearTimeout(timeoutId);

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        return NextResponse.json(
          {
            success: true,
            message: data.message || "Project request submitted successfully.",
            data: data.data,
          },
          { status: 201 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          error:
            data?.message ||
            data?.error ||
            "Failed to submit project request to backend.",
        },
        { status: response.status || 500 }
      );
    } catch (fetchError: unknown) {
      clearTimeout(timeoutId);
      const isAbort =
        fetchError instanceof Error && fetchError.name === "AbortError";
      console.error("[PROJECT_REQUEST_PROXY_ERROR]", fetchError);

      return NextResponse.json(
        {
          success: false,
          error: isAbort
            ? "Submission timed out. Please try again or reach out directly."
            : "Network error communicating with backend server.",
        },
        { status: 504 }
      );
    }
  } catch (err: unknown) {
    console.error("[PROJECT_REQUEST_HANDLER_ERROR]", err);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your request.",
      },
      { status: 500 }
    );
  }
}

