import type { Metadata } from "next";
import { ThemingView } from "@/components/pages/theming-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/docs/theming/",
  title: "Tokens & Theming",
  description:
    "Explore the UarUI color palette, typography, radii, and motion tokens for Tailwind CSS v4.",
});

export default function ThemingPage() {
  return <ThemingView locale="en" />;
}
