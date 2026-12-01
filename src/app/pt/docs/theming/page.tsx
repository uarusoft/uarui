import type { Metadata } from "next";
import { ThemingView } from "@/components/pages/theming-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "pt",
  path: "/docs/theming/",
  title: "Tokens & Tema",
  description:
    "Explore a paleta de cores, tipografia, raios e tokens de animação do UarUI para Tailwind CSS v4.",
});

export default function PtThemingPage() {
  return <ThemingView locale="pt" />;
}
