import type { Metadata } from "next";
import { StudioRoutePage } from "@/features/website-cms/components/StudioRoutePage";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services | Shaivik Technologies",
  description:
    "Product engineering, UI/UX design, mobile & web development, AI automation, and cloud DevOps services.",
};

export default function ServicesPage() {
  return <StudioRoutePage route="services" />;
}
