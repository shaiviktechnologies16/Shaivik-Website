import type { Metadata } from "next";
import { StudioRoutePage } from "@/features/website-cms/components/StudioRoutePage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us | Shaivik Technologies",
  description:
    "Learn about Shaivik Technologies—our founder-led engineering team, working model, and technology focus.",
};

export default function AboutPage() {
  return <StudioRoutePage route="about" />;
}
