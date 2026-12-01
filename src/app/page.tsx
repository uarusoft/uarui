import type { Metadata } from "next";
import { HomeView } from "@/components/pages/home-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: "UarUI — Thoughtfully Designed React Components by Uarusoft",
  description:
    "Thoughtfully crafted React + Tailwind CSS v4 + Base UI components and flagship operational Data Table, ready to install via the shadcn CLI.",
  absoluteTitle: true,
});

export default function HomePage() {
  return <HomeView locale="en" />;
}
