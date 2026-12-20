import type { Metadata } from "next";
import { StudioRoutePage } from "@/features/website-cms/components/StudioRoutePage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Solutions | Shaivik Technologies",
  description:
    "Purpose-built digital commerce, customer experience, and AI-powered operations solutions.",
};

export default function SolutionsPage() {
  return <StudioRoutePage route="solutions" />;
}
