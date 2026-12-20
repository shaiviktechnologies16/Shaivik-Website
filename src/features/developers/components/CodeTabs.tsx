"use client";

import { Text } from "@/presentation/components/common/Text";

interface CodeTabsProps {
  activeLanguage: "curl" | "python" | "node" | "dart";
  onSelectLanguage: (lang: "curl" | "python" | "node" | "dart") => void;
}

const TABS = [
  { id: "curl", label: "cURL" },
  { id: "python", label: "Python" },
  { id: "node", label: "Node.js" },
  { id: "dart", label: "Dart / Flutter" },
] as const;

export function CodeTabs({ activeLanguage, onSelectLanguage }: CodeTabsProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 pb-3">
      {TABS.map((tab) => {
        const isActive = activeLanguage === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectLanguage(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${
              isActive
                ? "border border-blue-700 bg-blue-700 text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
            }`}
          >
            <Text variant="button" as="span">
              {tab.label}
            </Text>
          </button>
        );
      })}
    </div>
  );
}

