import type { Metadata } from "next";
import { serializeJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    default: "UarUI — Componentes React bem pensados pela Uarusoft",
    template: "%s | UarUI",
  },
  description:
    "Biblioteca de componentes React + Tailwind CSS v4 + Base UI bem pensados e desenhados, prontos para instalar pelo CLI do shadcn.",
};

const PT_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "UarUI",
  alternateName: "@uarui",
  inLanguage: "pt-BR",
  description:
    "Biblioteca open-source de componentes React + Tailwind CSS v4 + Base UI e registry oficial do shadcn/ui com Data Table operacional completa.",
  url: `${SITE_URL}/pt/`,
  codeRepository: "https://github.com/uarusoft/uarui",
  programmingLanguage: ["TypeScript", "TSX", "CSS"],
  runtimePlatform: "React 19",
  license: "https://opensource.org/licenses/MIT",
  author: {
    "@type": "Organization",
    name: "Uarusoft",
    url: "https://uarusoft.com.br",
  },
};

export default function PtLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(PT_JSON_LD) }}
      />
      {children}
    </>
  );
}
