import type { Metadata } from "next";
import { DocsIntroView } from "@/components/pages/docs-intro-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/docs/",
  title: "Installation",
  description:
    "Configure the @uarui shadcn/ui registry in components.json and install Base UI components directly into your project.",
});

export default function DocsPage() {
  return <DocsIntroView locale="en" />;
}
