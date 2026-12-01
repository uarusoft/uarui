import type { Metadata } from "next";
import { DocsIntroView } from "@/components/pages/docs-intro-view";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  locale: "pt",
  path: "/docs/",
  title: "Instalação",
  description:
    "Configure o registry @uarui do shadcn/ui no components.json e instale componentes Base UI direto no seu projeto.",
});

export default function PtDocsPage() {
  return <DocsIntroView locale="pt" />;
}
