import type { Metadata } from "next";
import { ContactPageView } from "@/features/contact/components/ContactPageView";
import { StudioRoutePage } from "@/features/website-cms/components/StudioRoutePage";

export const metadata: Metadata = {
  title: "Contact Shaivik Technologies",
  description: "Get in touch with Shaivik Technologies to discuss your project.",
};

export default function ContactPage() {
  return <StudioRoutePage route="contact" fallback={<ContactPageView />} />;
}
