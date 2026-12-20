"use client";

import { SDK_ITEMS } from "../data/sdks";
import { Text } from "@/presentation/components/common/Text";

export function SdkBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 pt-2">
      {SDK_ITEMS.map((sdk) => (
        <div
          key={sdk.id}
          className="flex items-center space-x-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-slate-700 shadow-sm transition-colors duration-200 hover:border-blue-300 hover:bg-blue-50 sm:px-4 sm:py-2"
        >
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          <Text variant="caption" as="span" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
            {sdk.name}
          </Text>
          <span className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">
            {sdk.version}
          </span>
        </div>
      ))}
    </div>
  );
}

