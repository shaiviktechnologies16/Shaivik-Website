import type { Metadata } from "next";
import { StudioRoutePage } from "@/features/website-cms/components/StudioRoutePage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work | Shaivik Technologies",
  description:
    "Explore mobile apps, SaaS platforms, AI products, and digital commerce systems built by Shaivik Technologies.",
};

export default function WorkPage() {
  return <StudioRoutePage route="work" />;
}
