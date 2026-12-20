"use client";

import { ApiEndpoint } from "../data/endpoints";
import { Text } from "@/presentation/components/common/Text";

interface EndpointSidebarProps {
  endpoints: ApiEndpoint[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function EndpointSidebar({ endpoints, selectedId, onSelect }: EndpointSidebarProps) {
  return (
    <aside className="w-full lg:w-72 shrink-0 space-y-3">
      <div className="px-2 pb-2">
        <Text variant="eyebrow" as="h3" className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          ENDPOINTS &amp; SERVICES
        </Text>
      </div>

      <div className="space-y-2.5">
        {endpoints.map((ep) => {
          const isActive = ep.id === selectedId;
          const methodColor =
            ep.method === "POST"
              ? "text-blue-700 bg-blue-50 border-blue-200"
              : ep.method === "GET"
              ? "text-emerald-700 bg-emerald-50 border-emerald-200"
              : "text-amber-700 bg-amber-50 border-amber-200";

          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => onSelect(ep.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer block group ${
                isActive
                  ? "bg-blue-50 border-blue-500 shadow-sm"
                  : "bg-white border-slate-200 hover:bg-slate-50 hover:border-blue-300"
              }`}
            >
              <div className="flex items-center justify-between space-x-2 mb-2">
                <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded border ${methodColor}`}>
                  {ep.method}
                </span>
                <Text variant="caption" as="span" className="text-[10px] font-semibold uppercase text-slate-500">
                  {ep.category}
                </Text>
              </div>

              <Text
                variant="h4"
                as="p"
                className={`text-sm font-semibold transition-colors duration-200 line-clamp-1 ${
                  isActive ? "text-blue-700" : "text-slate-900 group-hover:text-blue-700"
                }`}
              >
                {ep.title}
              </Text>

              <p className="mt-1 truncate font-mono text-xs text-slate-500">
                {ep.path}
              </p>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

