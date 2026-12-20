import type { Metadata } from "next";
import { StudioRoutePage } from "@/features/website-cms/components/StudioRoutePage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio | Shaivik Technologies",
  description:
    "Selected case studies and digital products engineered by Shaivik Technologies.",
};

export default function PortfolioPage() {
  return <StudioRoutePage route="portfolio" />;
}
