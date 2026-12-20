"use client";

import { ApiEndpoint } from "../data/endpoints";
import { CodeTabs } from "./CodeTabs";
import { CodeBlock } from "./CodeBlock";
import { ResponseBlock } from "./ResponseBlock";
import { Text } from "@/presentation/components/common/Text";

interface EndpointViewerProps {
  endpoint: ApiEndpoint;
  activeLanguage: "curl" | "python" | "node" | "dart";
  onSelectLanguage: (lang: "curl" | "python" | "node" | "dart") => void;
}

export function EndpointViewer({ endpoint, activeLanguage, onSelectLanguage }: EndpointViewerProps) {
  const methodBadge =
    endpoint.method === "POST"
      ? "bg-blue-50 text-blue-700 border-blue-200"
      : "bg-emerald-50 text-emerald-700 border-emerald-200";

  return (
    <div className="w-full min-w-0 flex-1 space-y-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:p-8">
      {/* Endpoint Header */}
      <div className="space-y-3 border-b border-slate-200 pb-6">
        <div className="flex items-center space-x-3 flex-wrap gap-2">
          <span className={`px-3 py-1 text-xs font-mono font-bold rounded-lg border ${methodBadge}`}>
            {endpoint.method}
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-semibold text-blue-700">
            {endpoint.path}
          </span>
        </div>

        <Text variant="h2" as="h2" className="font-bold text-slate-950">
          {endpoint.title}
        </Text>

        <Text variant="body" as="p" className="max-w-3xl leading-relaxed text-slate-600">
          {endpoint.description}
        </Text>
      </div>

      {/* Code Language Selector Tabs */}
      <CodeTabs activeLanguage={activeLanguage} onSelectLanguage={onSelectLanguage} />

      {/* Code Snippet Box */}
      <CodeBlock code={endpoint.examples[activeLanguage]} language={activeLanguage} />

      {/* Response Box */}
      <ResponseBlock response={endpoint.response} status={endpoint.status} />
    </div>
  );
}

