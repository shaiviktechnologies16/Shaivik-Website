"use client";

import { useMemo, useState } from "react";
import { API_ENDPOINTS, ApiEndpoint } from "../data/endpoints";
import { useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";

export function useEndpointSelection() {
  const extras = useWebsiteExtras();
  const endpoints: ApiEndpoint[] = useMemo(() => {
    if (extras.documentation.length > 0) {
      return extras.documentation.map((doc) => {
        const path = `/api/v1/public/websites/shaivik-technologies/content/documentation/${doc.slug}`;
        const title = String(doc.content?.title || doc.name);
        const summary = String(doc.content?.summary || doc.content?.content || "");
        const category = String(doc.content?.category || "DOCUMENTATION").toUpperCase();
        return {
          id: doc.slug || doc.id,
          title,
          category,
          method: "GET" as const,
          path,
          description: summary,
          status: "200 OK",
          examples: {
            curl: `curl -X GET "${path}" -H "Accept: application/json"`,
            python: `import requests\nres = requests.get("${path}")\nprint(res.json())`,
            node: `const res = await fetch("${path}");\nconst data = await res.json();`,
            dart: `final res = await http.get(Uri.parse("${path}"));`,
          },
          response: {
            success: true,
            data: {
              title,
              summary,
              content: String(doc.content?.content || ""),
              version: String(doc.content?.version || "1.0"),
            },
          },
        };
      });
    }
    return API_ENDPOINTS;
  }, [extras.documentation]);

  const [selectedEndpointId, setSelectedEndpointId] = useState<string>(
    endpoints[0]?.id || API_ENDPOINTS[0].id,
  );
  const [activeLanguage, setActiveLanguage] = useState<"curl" | "python" | "node" | "dart">("curl");

  const activeEndpoint: ApiEndpoint =
    endpoints.find((e) => e.id === selectedEndpointId) || endpoints[0] || API_ENDPOINTS[0];

  return {
    endpoints,
    selectedEndpointId,
    setSelectedEndpointId,
    activeEndpoint,
    activeLanguage,
    setActiveLanguage,
  };
}
