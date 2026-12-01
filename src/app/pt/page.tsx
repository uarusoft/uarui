import type { Metadata } from "next";
import { HomeView } from "@/components/pages/home-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "pt",
  path: "/",
  title: "UarUI — Componentes React bem pensados pela Uarusoft",
  description:
    "Biblioteca de componentes React + Tailwind CSS v4 + Base UI e Data Table operacional completa, prontos para instalar pelo CLI do shadcn.",
  absoluteTitle: true,
});

export default function PtHomePage() {
  return <HomeView locale="pt" />;
}
